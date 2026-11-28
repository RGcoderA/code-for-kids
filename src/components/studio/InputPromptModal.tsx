import { useEffect, useRef, useState } from 'react'
import { Button } from '@/components/ui/Button'

interface Props {
  open: boolean
  prompt: string
  onSubmit: (value: string) => void
  onCancel: () => void
}

export function InputPromptModal({ open, prompt, onSubmit, onCancel }: Props) {
  const [value, setValue] = useState('')
  const ref = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (open) {
      setValue('')
      setTimeout(() => ref.current?.focus(), 50)
    }
  }, [open, prompt])

  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4">
      <div className="w-full max-w-md animate-pop rounded-3xl bg-white p-6 shadow-2xl border-4 border-teal/40">
        <p className="font-display text-xl text-navy mb-1">Python is asking…</p>
        <p className="text-steel font-semibold mb-4 whitespace-pre-wrap">
          {prompt || 'Type your answer:'}
        </p>
        <form
          onSubmit={(e) => {
            e.preventDefault()
            onSubmit(value)
          }}
        >
          <input
            ref={ref}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            className="w-full rounded-2xl border-2 border-teal/40 px-4 py-3 text-lg font-semibold outline-none focus:border-teal"
            placeholder="Your answer"
          />
          <div className="mt-4 flex gap-2 justify-end">
            <Button type="button" variant="secondary" onClick={onCancel}>
              Cancel
            </Button>
            <Button type="submit" variant="accent">
              Send answer
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}
