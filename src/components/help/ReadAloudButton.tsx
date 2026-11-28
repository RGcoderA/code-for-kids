import { useEffect, useState } from 'react'
import { Volume2, Square, AlertCircle } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { isSpeechSupported, speakText, stopSpeaking } from '@/lib/speech'

interface Props {
  text: string
  label?: string
}

export function ReadAloudButton({ text, label = 'Read aloud' }: Props) {
  const [speaking, setSpeaking] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const supported = typeof window !== 'undefined' ? isSpeechSupported() : true

  useEffect(() => () => stopSpeaking(), [])

  if (!supported) {
    return (
      <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-steel">
        <AlertCircle className="h-3.5 w-3.5" />
        Read aloud needs Chrome or Safari with speech support.
      </p>
    )
  }

  return (
    <div className="flex flex-col items-start gap-1.5">
      <Button
        size="sm"
        variant={speaking ? 'danger' : 'secondary'}
        type="button"
        onClick={() => {
          setError(null)
          if (speaking) {
            stopSpeaking()
            setSpeaking(false)
            return
          }
          void speakText(text, {
            onStart: () => setSpeaking(true),
            onEnd: () => setSpeaking(false),
            onError: (message) => {
              setSpeaking(false)
              setError(message)
            },
          })
        }}
      >
        {speaking ? <Square className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
        {speaking ? 'Stop reading' : label}
      </Button>
      {error && (
        <p className="max-w-md text-xs font-semibold text-rose-700 flex items-start gap-1">
          <AlertCircle className="h-3.5 w-3.5 shrink-0 mt-0.5" />
          {error}
        </p>
      )}
    </div>
  )
}
