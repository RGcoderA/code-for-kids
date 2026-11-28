import { Play, Square, Trash2, Loader2, AlertTriangle, Eye } from 'lucide-react'
import { useState } from 'react'
import { Button } from '@/components/ui/Button'
import { translatePythonError } from '@/lib/errors'
import type { ConsoleLine, ExecutionStatus } from '@/types'

interface Props {
  lines: ConsoleLine[]
  status: ExecutionStatus
  onRun: () => void
  onStop: () => void
  onClear: () => void
  runDisabled?: boolean
}

export function ExecutionConsole({
  lines,
  status,
  onRun,
  onStop,
  onClear,
  runDisabled,
}: Props) {
  const [showOriginal, setShowOriginal] = useState(false)
  const stderr = lines.filter((l) => l.type === 'stderr').map((l) => l.text).join('')
  const friendly = stderr ? translatePythonError(stderr) : null

  return (
    <div className="flex h-full min-h-0 flex-col overflow-hidden rounded-3xl border-2 border-steel/40 bg-navy text-slate-100">
      <div className="flex flex-wrap items-center gap-2 border-b border-steel/50 bg-midnight px-4 py-2">
        <h3 className="font-display text-aqua mr-auto">Console</h3>
        <span className="text-xs font-bold uppercase tracking-wide text-teal">
          {status === 'loading' && 'Loading Python…'}
          {status === 'running' && 'Running…'}
          {status === 'done' && 'Done'}
          {status === 'error' && 'Error'}
          {status === 'stopped' && 'Stopped'}
          {status === 'idle' && 'Ready'}
        </span>
        <Button size="sm" variant="mint" onClick={onRun} disabled={runDisabled || status === 'running' || status === 'loading'}>
          {status === 'loading' || status === 'running' ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Play className="h-4 w-4" />
          )}
          Run
        </Button>
        <Button size="sm" variant="danger" onClick={onStop} disabled={status !== 'running'}>
          <Square className="h-4 w-4" />
          Stop
        </Button>
        <Button size="sm" variant="secondary" onClick={onClear}>
          <Trash2 className="h-4 w-4" />
          Clear
        </Button>
      </div>

      <div className="min-h-0 flex-1 overflow-auto p-4 font-mono text-sm space-y-1">
        {lines.length === 0 && (
          <p className="text-slate-500">Output will show up here when you press Run.</p>
        )}
        {lines.map((line) => (
          <div
            key={line.id}
            className={
              line.type === 'stderr'
                ? 'text-rose-300 whitespace-pre-wrap'
                : line.type === 'system'
                  ? 'text-aqua whitespace-pre-wrap'
                  : line.type === 'input'
                    ? 'text-teal whitespace-pre-wrap'
                    : 'text-aqua whitespace-pre-wrap'
            }
          >
            {line.type !== 'stderr' || showOriginal ? line.text : null}
          </div>
        ))}

        {friendly && !showOriginal && (
          <div className="mt-3 rounded-2xl border border-rose-400/40 bg-rose-950/50 p-3 text-rose-100">
            <div className="flex items-start gap-2">
              <AlertTriangle className="h-5 w-5 shrink-0 text-rose-300" />
              <div>
                <p className="font-display text-base">{friendly.title}</p>
                <p className="mt-1">{friendly.message}</p>
                <p className="mt-2 text-rose-200/90">Tip: {friendly.tip}</p>
                <button
                  type="button"
                  className="mt-3 inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wide text-rose-200 hover:text-white"
                  onClick={() => setShowOriginal(true)}
                >
                  <Eye className="h-3.5 w-3.5" /> Show original error
                </button>
              </div>
            </div>
          </div>
        )}
        {friendly && showOriginal && (
          <button
            type="button"
            className="mt-2 text-xs font-bold text-slate-400 hover:text-white"
            onClick={() => setShowOriginal(false)}
          >
            Hide original / show friendly explanation
          </button>
        )}
      </div>
    </div>
  )
}
