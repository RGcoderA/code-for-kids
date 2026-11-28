/// <reference lib="webworker" />

import { loadPyodide, type PyodideInterface } from 'pyodide'

type InMessage =
  | { type: 'init' }
  | { type: 'run'; code: string; timeoutMs: number; maxOutputChars: number }
  | { type: 'stdin'; value: string }
  | { type: 'stop' }

type OutMessage =
  | { type: 'ready' }
  | { type: 'stdout'; text: string }
  | { type: 'stderr'; text: string }
  | { type: 'stdin_request'; prompt: string }
  | { type: 'done'; timedOut: boolean; stopped: boolean }
  | { type: 'error'; message: string }

declare const self: DedicatedWorkerGlobalScope

let pyodide: PyodideInterface | null = null
let stopRequested = false
let stdinResolver: ((value: string) => void) | null = null
let outputChars = 0
let maxOutput = 50_000

function post(msg: OutMessage) {
  self.postMessage(msg)
}

function appendOut(kind: 'stdout' | 'stderr', text: string) {
  if (!text) return
  if (outputChars >= maxOutput) return
  const remaining = maxOutput - outputChars
  const chunk =
    text.length > remaining ? `${text.slice(0, remaining)}\n… (output truncated)\n` : text
  outputChars += chunk.length
  post({ type: kind, text: chunk })
}

/** Transform Blockly-generated input() calls into awaitable helpers. Safe for generated code. */
function prepareStudentCode(code: string): string {
  const transformed = code.replace(/\binput\s*\(/g, 'await __cfk_ainput(')
  const indented = transformed
    .split('\n')
    .map((line) => `    ${line}`)
    .join('\n')

  return `
import builtins

async def __cfk_ainput(prompt=""):
    value = await __cfk_input(str(prompt))
    return value

async def __cfk_main():
${indented || '    pass'}

await __cfk_main()
`
}

async function ensurePyodide() {
  if (pyodide) return pyodide
  pyodide = await loadPyodide({
    indexURL: 'https://cdn.jsdelivr.net/npm/pyodide@314.0.8/',
  })

  pyodide.setStdout({
    batched: (text) => appendOut('stdout', text.endsWith('\n') ? text : `${text}\n`),
  })
  pyodide.setStderr({
    batched: (text) => appendOut('stderr', text.endsWith('\n') ? text : `${text}\n`),
  })

  return pyodide
}

async function waitForStdin(prompt: string): Promise<string> {
  post({ type: 'stdin_request', prompt })
  return new Promise<string>((resolve) => {
    stdinResolver = resolve
  })
}

async function runCode(code: string, timeoutMs: number, maxOutputChars: number) {
  stopRequested = false
  outputChars = 0
  maxOutput = maxOutputChars

  const py = await ensurePyodide()

  const inputFn = async (prompt = '') => {
    if (stopRequested) throw new Error('Execution stopped by user')
    const value = await waitForStdin(String(prompt))
    appendOut('stdout', `${prompt}${value}\n`)
    return value
  }

  py.globals.set('__cfk_input', inputFn)

  let timedOut = false
  let stopped = false
  const timer = setTimeout(() => {
    timedOut = true
    stopRequested = true
    try {
      // Best-effort interrupt; API differs across Pyodide versions
      const maybe = py as unknown as { interruptExecution?: () => void }
      maybe.interruptExecution?.()
    } catch {
      /* ignore */
    }
  }, timeoutMs)

  try {
    await py.runPythonAsync(prepareStudentCode(code))
  } catch (err) {
    if (stopRequested && !timedOut) {
      stopped = true
      appendOut('stderr', 'Stopped.\n')
    } else if (timedOut) {
      appendOut('stderr', 'TimeoutError: Your program took too long and was stopped.\n')
    } else {
      const message = err instanceof Error ? err.message : String(err)
      appendOut('stderr', `${message}\n`)
    }
  } finally {
    clearTimeout(timer)
    stdinResolver = null
  }

  post({ type: 'done', timedOut, stopped })
}

self.onmessage = async (event: MessageEvent<InMessage>) => {
  const data = event.data
  try {
    if (data.type === 'init') {
      await ensurePyodide()
      post({ type: 'ready' })
      return
    }
    if (data.type === 'stdin') {
      stdinResolver?.(data.value)
      stdinResolver = null
      return
    }
    if (data.type === 'stop') {
      stopRequested = true
      stdinResolver?.('')
      stdinResolver = null
      if (pyodide) {
        try {
          const maybe = pyodide as unknown as { interruptExecution?: () => void }
          maybe.interruptExecution?.()
        } catch {
          /* ignore */
        }
      }
      return
    }
    if (data.type === 'run') {
      await runCode(data.code, data.timeoutMs, data.maxOutputChars)
    }
  } catch (err) {
    post({ type: 'error', message: err instanceof Error ? err.message : String(err) })
    post({ type: 'done', timedOut: false, stopped: false })
  }
}
