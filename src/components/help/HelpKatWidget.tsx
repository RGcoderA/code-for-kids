import { useEffect, useRef, useState, type FormEvent } from 'react'
import { MessageCircle, X, Send, Volume2, Loader2 } from 'lucide-react'
import { useLocation } from 'react-router-dom'
import { Button } from '@/components/ui/Button'
import { askHelpKat, type HelpKatMessage } from '@/lib/helpKat'
import { createId } from '@/lib/id'
import { speakText, stopSpeaking } from '@/lib/speech'
import { getLesson } from '@/data/curriculum'

export function HelpKatWidget() {
  const [open, setOpen] = useState(false)
  const [input, setInput] = useState('')
  const [busy, setBusy] = useState(false)
  const [demoNote, setDemoNote] = useState(false)
  const [messages, setMessages] = useState<HelpKatMessage[]>([
    {
      id: 'welcome',
      role: 'assistant',
      content:
        'Hi! I’m Help Kat 🐱 Snap blocks under “when program starts”, then ask me about print, variables, if, loops, lists, or anything confusing!',
    },
  ])
  const bottomRef = useRef<HTMLDivElement>(null)
  const location = useLocation()

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, open])

  useEffect(() => () => stopSpeaking(), [])

  const lessonContext = (() => {
    const match = location.pathname.match(/^\/lessons\/([^/]+)/)
    if (!match?.[1]) return undefined
    const lesson = getLesson(match[1])
    if (!lesson) return undefined
    return `Title: ${lesson.title}\nSummary: ${lesson.summary}\nContent: ${lesson.content}`
  })()

  const send = async (e?: FormEvent) => {
    e?.preventDefault()
    const text = input.trim()
    if (!text || busy) return

    const userMsg: HelpKatMessage = { id: createId('hk'), role: 'user', content: text }
    const nextHistory = [...messages, userMsg]
    setMessages(nextHistory)
    setInput('')
    setBusy(true)

    try {
      const result = await askHelpKat({
        message: text,
        history: nextHistory.filter((m) => m.id !== 'welcome'),
        context: lessonContext,
      })
      setDemoNote(Boolean(result.demo))
      setMessages((prev) => [
        ...prev,
        { id: createId('hk'), role: 'assistant', content: result.reply },
      ])
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          id: createId('hk'),
          role: 'assistant',
          content:
            err instanceof Error
              ? `Oops — ${err.message}`
              : 'Oops — I had trouble answering. Try again in a moment!',
        },
      ])
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col items-end gap-3 pb-[env(safe-area-inset-bottom)] pr-[env(safe-area-inset-right)]">
      {open && (
        <div className="w-[min(100vw-1.5rem,380px)] max-h-[min(70dvh,560px)] flex flex-col overflow-hidden rounded-3xl border-2 border-teal/40 bg-white shadow-2xl animate-pop">
          <header className="flex items-center gap-3 bg-gradient-to-r from-navy to-midnight px-4 py-3 text-white">
            <img
              src="/illustrations/help-kat.png"
              alt="Help Kat"
              className="h-12 w-12 rounded-2xl object-contain bg-midnight/40"
            />
            <div className="min-w-0 flex-1">
              <p className="font-display text-lg leading-tight">Help Kat</p>
              <p className="text-xs font-semibold text-aqua">
                Your coding buddy · Gemini / Grok when connected
              </p>
            </div>
            <button
              type="button"
              className="rounded-xl p-1.5 hover:bg-white/10"
              aria-label="Close Help Kat"
              onClick={() => setOpen(false)}
            >
              <X className="h-5 w-5" />
            </button>
          </header>

          <div className="min-h-0 flex-1 max-h-[min(42dvh,320px)] space-y-3 overflow-y-auto overscroll-contain bg-sky-50/60 p-3">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-3 py-2 text-sm font-semibold ${
                    m.role === 'user'
                      ? 'bg-teal text-navy'
                      : 'bg-white border border-teal/20 text-navy'
                  }`}
                >
                  <p className="whitespace-pre-wrap">{m.content}</p>
                  {m.role === 'assistant' && (
                    <button
                      type="button"
                      className="mt-2 inline-flex items-center gap-1 text-xs font-bold text-teal"
                      onClick={() => {
                        void speakText(m.content)
                      }}
                    >
                      <Volume2 className="h-3.5 w-3.5" /> Hear this
                    </button>
                  )}
                </div>
              </div>
            ))}
            {busy && (
              <div className="flex items-center gap-2 text-sm font-bold text-steel">
                <Loader2 className="h-4 w-4 animate-spin" /> Help Kat is thinking…
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {demoNote && (
            <p className="bg-amber-50 px-3 py-1.5 text-[11px] font-semibold text-amber-900 border-t border-amber-100">
              Demo mode: add GEMINI_API_KEY or XAI_API_KEY in app secrets for live AI answers.
            </p>
          )}

          <form onSubmit={(e) => void send(e)} className="flex gap-2 border-t border-teal/15 p-3">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask Help Kat…"
              className="min-w-0 flex-1 rounded-2xl border-2 border-teal/25 px-3 py-2 text-sm font-semibold outline-none focus:border-teal"
            />
            <Button type="submit" size="sm" disabled={busy || !input.trim()} aria-label="Send">
              <Send className="h-4 w-4" />
            </Button>
          </form>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="group relative flex items-center gap-2 rounded-full border-2 border-teal/40 bg-navy pl-2 pr-4 py-2 text-aqua shadow-xl transition hover:scale-[1.02]"
        aria-label={open ? 'Close Help Kat' : 'Open Help Kat'}
      >
        <img
          src="/illustrations/help-kat.png"
          alt=""
          className="h-14 w-14 rounded-full object-contain bg-midnight"
        />
        <span className="font-display text-sm hidden sm:inline">
          {open ? 'Hide Kat' : 'Help Kat'}
        </span>
        {!open && (
          <span className="absolute -top-1 -right-1 flex h-6 w-6 items-center justify-center rounded-full bg-aqua text-navy">
            <MessageCircle className="h-3.5 w-3.5" />
          </span>
        )}
      </button>
    </div>
  )
}
