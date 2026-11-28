export type RunnerEvent =
  | { type: 'ready' }
  | { type: 'stdout'; text: string }
  | { type: 'stderr'; text: string }
  | { type: 'stdin_request'; prompt: string }
  | { type: 'done'; timedOut: boolean; stopped: boolean }
  | { type: 'error'; message: string }
  | { type: 'status'; status: 'loading' | 'running' | 'idle' }

type Listener = (event: RunnerEvent) => void

const DEFAULT_TIMEOUT_MS = 8_000
const DEFAULT_MAX_OUTPUT = 50_000

export class PythonRunner {
  private worker: Worker | null = null
  private listeners = new Set<Listener>()
  private ready = false
  private readyPromise: Promise<void> | null = null

  subscribe(listener: Listener): () => void {
    this.listeners.add(listener)
    return () => this.listeners.delete(listener)
  }

  private emit(event: RunnerEvent) {
    for (const listener of this.listeners) listener(event)
  }

  private ensureWorker() {
    if (this.worker) return
    this.worker = new Worker(new URL('../workers/pyodide.worker.ts', import.meta.url), {
      type: 'module',
    })
    this.worker.onmessage = (event: MessageEvent<RunnerEvent>) => {
      const data = event.data
      if (data.type === 'ready') this.ready = true
      this.emit(data)
    }
    this.worker.onerror = (err) => {
      this.emit({ type: 'error', message: err.message || 'Worker failed' })
    }
  }

  async init(): Promise<void> {
    this.ensureWorker()
    if (this.ready) {
      this.emit({ type: 'ready' })
      return
    }
    if (!this.readyPromise) {
      this.emit({ type: 'status', status: 'loading' })
      this.readyPromise = new Promise<void>((resolve, reject) => {
        const unsub = this.subscribe((event) => {
          if (event.type === 'ready') {
            unsub()
            resolve()
          }
          if (event.type === 'error') {
            unsub()
            reject(new Error(event.message))
          }
        })
        this.worker!.postMessage({ type: 'init' })
      })
    }
    await this.readyPromise
  }

  async run(
    code: string,
    options?: { timeoutMs?: number; maxOutputChars?: number },
  ): Promise<void> {
    await this.init()
    this.emit({ type: 'status', status: 'running' })
    this.worker!.postMessage({
      type: 'run',
      code,
      timeoutMs: options?.timeoutMs ?? DEFAULT_TIMEOUT_MS,
      maxOutputChars: options?.maxOutputChars ?? DEFAULT_MAX_OUTPUT,
    })
  }

  provideInput(value: string) {
    this.worker?.postMessage({ type: 'stdin', value })
  }

  stop() {
    this.worker?.postMessage({ type: 'stop' })
  }

  terminate() {
    this.worker?.terminate()
    this.worker = null
    this.ready = false
    this.readyPromise = null
    this.emit({ type: 'status', status: 'idle' })
  }
}

let singleton: PythonRunner | null = null

export function getPythonRunner(): PythonRunner {
  if (!singleton) singleton = new PythonRunner()
  return singleton
}
