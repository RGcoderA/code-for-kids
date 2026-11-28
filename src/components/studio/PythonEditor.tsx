import Editor, { type OnMount } from '@monaco-editor/react'
import { Copy, Check, HelpCircle } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Button } from '@/components/ui/Button'

interface Props {
  code: string
  onExplain?: (selected: string) => void
}

export function PythonEditor({ code, onExplain }: Props) {
  const [copied, setCopied] = useState(false)
  const [selection, setSelection] = useState('')
  const editorRef = useRef<{ layout: () => void } | null>(null)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = containerRef.current
    if (!el) return
    const ro = new ResizeObserver(() => {
      editorRef.current?.layout()
    })
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code)
      setCopied(true)
      setTimeout(() => setCopied(false), 1500)
    } catch {
      /* clipboard may be blocked */
    }
  }

  const onMount: OnMount = (editor) => {
    editorRef.current = editor
    editor.layout()
    editor.onDidChangeCursorSelection(() => {
      const model = editor.getModel()
      const sel = editor.getSelection()
      if (!model || !sel) return
      setSelection(model.getValueInRange(sel))
    })
  }

  return (
    <div className="flex h-full min-h-0 flex-col overflow-hidden rounded-3xl border-2 border-teal/25 bg-white">
      <div className="flex shrink-0 items-center justify-between border-b-2 border-teal/15 bg-sky-50/80 px-3 sm:px-4 py-2 gap-2">
        <h3 className="font-display text-navy text-sm sm:text-base">Python code</h3>
        <div className="flex gap-2">
          <Button
            size="sm"
            variant="secondary"
            onClick={() => onExplain?.(selection || code)}
            title="Explain code"
          >
            <HelpCircle className="h-4 w-4" />
            <span className="hidden sm:inline">Explain</span>
          </Button>
          <Button size="sm" variant="mint" onClick={() => void copy()}>
            {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
            <span className="hidden sm:inline">{copied ? 'Copied' : 'Copy'}</span>
          </Button>
        </div>
      </div>
      <div ref={containerRef} className="relative min-h-[180px] flex-1">
        <Editor
          height="100%"
          defaultLanguage="python"
          value={code || '# Snap blocks under “when program starts”…'}
          theme="vs"
          options={{
            readOnly: true,
            automaticLayout: true,
            minimap: { enabled: false },
            fontSize: 13,
            lineNumbers: 'on',
            scrollBeyondLastLine: false,
            wordWrap: 'on',
            padding: { top: 12 },
            fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace',
            overviewRulerLanes: 0,
            renderLineHighlight: 'none',
          }}
          onMount={onMount}
        />
      </div>
    </div>
  )
}
