import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import {
  RotateCcw,
  Save,
  Undo2,
  Redo2,
  ZoomIn,
  ZoomOut,
  Sparkles,
} from 'lucide-react'
import { BlocklyWorkspace, type BlocklyWorkspaceHandle } from './BlocklyWorkspace'
import { PythonEditor } from './PythonEditor'
import { ExecutionConsole } from './ExecutionConsole'
import { InputPromptModal } from './InputPromptModal'
import { Button } from '@/components/ui/Button'
import { getPythonRunner } from '@/lib/pythonRunner'
import { createId } from '@/lib/id'
import { evaluateChallenge } from '@/lib/evaluate'
import { awardAchievement, getProfile } from '@/lib/storage'
import type { Challenge, ConsoleLine, ExecutionStatus, RunResult } from '@/types'

interface Props {
  title?: string
  initialWorkspace?: object | null
  initialCode?: string
  challenge?: Challenge | null
  onSave?: (payload: { title: string; workspace_json: object; python_code: string }) => void
  onChallengePass?: (result: RunResult) => void
  projectTitle?: string
}

export function CodingStudio({
  title = 'Coding Studio',
  initialWorkspace = null,
  challenge = null,
  onSave,
  onChallengePass,
  projectTitle,
}: Props) {
  const handleRef = useRef<BlocklyWorkspaceHandle | null>(null)
  const [python, setPython] = useState('')
  const [workspaceJson, setWorkspaceJson] = useState<object>({
    blocks: { languageVersion: 0, blocks: [] },
  })
  const [lines, setLines] = useState<ConsoleLine[]>([])
  const [status, setStatus] = useState<ExecutionStatus>('idle')
  const [stdinOpen, setStdinOpen] = useState(false)
  const [stdinPrompt, setStdinPrompt] = useState('')
  const [explain, setExplain] = useState<string | null>(null)
  const [evalMessage, setEvalMessage] = useState<string | null>(null)
  const [evalPassed, setEvalPassed] = useState<boolean | null>(null)
  const [name, setName] = useState(projectTitle || title)
  const stdoutRef = useRef('')
  const stderrRef = useRef('')

  const runner = useMemo(() => getPythonRunner(), [])

  // Re-measure Blockly whenever banners change height
  useEffect(() => {
    const t1 = window.setTimeout(() => handleRef.current?.resize(), 30)
    const t2 = window.setTimeout(() => handleRef.current?.resize(), 200)
    return () => {
      window.clearTimeout(t1)
      window.clearTimeout(t2)
    }
  }, [challenge, evalMessage, explain, stdinOpen])

  useEffect(() => {
    const unsub = runner.subscribe((event) => {
      if (event.type === 'status') {
        if (event.status === 'loading') setStatus('loading')
        if (event.status === 'running') setStatus('running')
        if (event.status === 'idle') setStatus('idle')
      }
      if (event.type === 'ready') setStatus((s) => (s === 'loading' ? 'idle' : s))
      if (event.type === 'stdout') {
        stdoutRef.current += event.text
        setLines((prev) => [...prev, { id: createId('out'), type: 'stdout', text: event.text }])
      }
      if (event.type === 'stderr') {
        stderrRef.current += event.text
        setLines((prev) => [...prev, { id: createId('err'), type: 'stderr', text: event.text }])
      }
      if (event.type === 'stdin_request') {
        setStdinPrompt(event.prompt)
        setStdinOpen(true)
      }
      if (event.type === 'error') {
        setStatus('error')
        setLines((prev) => [
          ...prev,
          { id: createId('err'), type: 'stderr', text: event.message + '\n' },
        ])
      }
      if (event.type === 'done') {
        const result: RunResult = {
          stdout: stdoutRef.current,
          stderr: stderrRef.current,
          timedOut: event.timedOut,
          stopped: event.stopped,
        }
        setStatus(event.stopped ? 'stopped' : event.timedOut ? 'error' : 'done')
        if (!event.stopped && !event.timedOut && !result.stderr.trim()) {
          const profile = getProfile()
          if (profile) awardAchievement(profile.id, 'hello_runner')
        }
        if (challenge) {
          const evaluation = evaluateChallenge(challenge.evaluation, result)
          setEvalMessage(evaluation.message)
          setEvalPassed(evaluation.passed)
          if (evaluation.passed) onChallengePass?.(result)
        }
      }
    })
    void runner.init().catch((err: Error) => {
      setLines((prev) => [
        ...prev,
        {
          id: createId('err'),
          type: 'stderr',
          text: `Could not load Python engine: ${err.message}\n`,
        },
      ])
      setStatus('error')
    })
    return unsub
  }, [runner, challenge, onChallengePass])

  const onWorkspaceChange = useCallback((code: string, json: object) => {
    setPython(code)
    setWorkspaceJson(json)
  }, [])

  const run = async () => {
    setEvalMessage(null)
    setEvalPassed(null)
    stdoutRef.current = ''
    stderrRef.current = ''
    setLines((prev) => [
      ...prev,
      { id: createId('sys'), type: 'system', text: '▶ Running…\n' },
    ])
    setStatus('running')
    const code = handleRef.current?.getPython() || python
    await runner.run(code || 'print("")')
  }

  const stop = () => runner.stop()

  const clear = () => {
    setLines([])
    setEvalMessage(null)
    setEvalPassed(null)
    stdoutRef.current = ''
    stderrRef.current = ''
    setStatus('idle')
  }

  const explainCode = (selected: string) => {
    const snippet = selected.trim()
    if (!snippet) {
      setExplain('Select some Python code in the editor, then click Explain.')
      return
    }
    let text = 'This code tells the computer what to do step by step.'
    if (snippet.includes('print(')) text = 'print(...) shows a message in the console.'
    else if (snippet.includes('input('))
      text = 'input(...) asks you a question and waits for your answer.'
    else if (snippet.includes('if '))
      text = 'if checks a condition and only runs the indented lines when it is true.'
    else if (snippet.includes('for ') || snippet.includes('while '))
      text = 'This loop repeats the indented lines more than once.'
    else if (snippet.includes('='))
      text = 'This line stores a value in a variable (a labelled box).'
    else if (snippet.includes('def '))
      text = 'def creates a reusable function you can call later.'
    setExplain(text)
  }

  return (
    <div className="studio-shell flex min-h-0 flex-1 flex-col gap-2 p-2 sm:p-3 md:p-4">
      <div className="flex shrink-0 flex-wrap items-center gap-2">
        <h1 className="font-display text-xl sm:text-2xl text-navy mr-auto truncate max-w-full">
          {name}
        </h1>
        {onSave && (
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="rounded-xl border-2 border-sky-100 px-3 py-1.5 text-sm font-bold max-w-[160px] sm:max-w-[200px]"
            aria-label="Project name"
          />
        )}
        <Button size="sm" variant="secondary" onClick={() => handleRef.current?.undo()}>
          <Undo2 className="h-4 w-4" /> <span className="hidden sm:inline">Undo</span>
        </Button>
        <Button size="sm" variant="secondary" onClick={() => handleRef.current?.redo()}>
          <Redo2 className="h-4 w-4" /> <span className="hidden sm:inline">Redo</span>
        </Button>
        <Button size="sm" variant="secondary" onClick={() => handleRef.current?.zoomIn()}>
          <ZoomIn className="h-4 w-4" />
        </Button>
        <Button size="sm" variant="secondary" onClick={() => handleRef.current?.zoomOut()}>
          <ZoomOut className="h-4 w-4" />
        </Button>
        <Button size="sm" variant="ghost" onClick={() => handleRef.current?.reset()}>
          <RotateCcw className="h-4 w-4" /> <span className="hidden sm:inline">Reset</span>
        </Button>
        {onSave && (
          <Button
            size="sm"
            variant="accent"
            onClick={() =>
              onSave({
                title: name,
                workspace_json: handleRef.current?.getWorkspaceJson() || workspaceJson,
                python_code: handleRef.current?.getPython() || python,
              })
            }
          >
            <Save className="h-4 w-4" /> Save
          </Button>
        )}
      </div>

      {challenge && (
        <div className="shrink-0 rounded-2xl border-2 border-teal/30 bg-sky-50 px-3 sm:px-4 py-2.5 sm:py-3">
          <p className="font-display text-navy">{challenge.title}</p>
          <p className="text-sm text-steel mt-1">{challenge.instructions}</p>
          <p className="text-xs font-bold text-teal mt-2">
            Goal: {challenge.learningObjective} · {challenge.difficulty} · snap blocks under
            “when program starts”
          </p>
          {evalMessage && (
            <div
              className={`mt-2 rounded-xl border-2 px-3 py-2 text-sm font-bold whitespace-pre-wrap ${
                evalPassed
                  ? 'border-emerald-400 bg-emerald-50 text-emerald-900'
                  : 'border-rose-300 bg-rose-50 text-rose-900'
              }`}
            >
              {evalPassed === false && (
                <p className="mb-1 uppercase tracking-wide text-xs">Incorrect · 0 XP</p>
              )}
              {evalPassed === true && (
                <p className="mb-1 uppercase tracking-wide text-xs">Passed</p>
              )}
              {evalMessage}
            </div>
          )}
        </div>
      )}

      {explain && (
        <div className="shrink-0 flex items-start gap-2 rounded-2xl border-2 border-teal/30 bg-sky-50 px-4 py-3">
          <Sparkles className="h-5 w-5 text-teal shrink-0 mt-0.5" />
          <p className="text-sm font-semibold text-navy min-w-0">{explain}</p>
          <button className="ml-auto text-teal font-bold text-sm shrink-0" onClick={() => setExplain(null)}>
            Close
          </button>
        </div>
      )}

      <div className="studio-grid min-h-0 flex-1">
        <div className="studio-panel blockly-panel rounded-3xl border-2 border-teal/25 bg-white overflow-hidden shadow-sm flex flex-col min-h-0">
          <div className="border-b-2 border-teal/15 bg-sky-50/80 px-4 py-2 shrink-0">
            <h3 className="font-display text-navy text-sm sm:text-base">Blocks workspace</h3>
          </div>
          <div className="relative min-h-0 flex-1">
            <BlocklyWorkspace
              initialWorkspace={challenge?.startingWorkspace || initialWorkspace}
              onChange={onWorkspaceChange}
              onReady={(h) => {
                handleRef.current = h
                h.resize()
              }}
            />
          </div>
        </div>

        <PythonEditor code={python} onExplain={explainCode} />
        <ExecutionConsole
          lines={lines}
          status={status}
          onRun={() => void run()}
          onStop={stop}
          onClear={clear}
        />
      </div>

      <InputPromptModal
        open={stdinOpen}
        prompt={stdinPrompt}
        onSubmit={(value) => {
          setStdinOpen(false)
          setLines((prev) => [
            ...prev,
            { id: createId('in'), type: 'input', text: `❯ ${value}\n` },
          ])
          runner.provideInput(value)
        }}
        onCancel={() => {
          setStdinOpen(false)
          runner.provideInput('')
          runner.stop()
        }}
      />
    </div>
  )
}
