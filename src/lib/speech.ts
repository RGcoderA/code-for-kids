/** Browser text-to-speech helpers for the course Read Aloud bot. */

export type SpeechStatus = 'idle' | 'speaking' | 'paused' | 'unsupported'

export class SpeechError extends Error {
  constructor(message: string) {
    super(message)
    this.name = 'SpeechError'
  }
}

function getVoices(): SpeechSynthesisVoice[] {
  if (typeof window === 'undefined' || !window.speechSynthesis) return []
  return window.speechSynthesis.getVoices()
}

function waitForVoices(timeoutMs = 1500): Promise<SpeechSynthesisVoice[]> {
  const existing = getVoices()
  if (existing.length) return Promise.resolve(existing)

  return new Promise((resolve) => {
    const done = () => {
      window.speechSynthesis.removeEventListener('voiceschanged', done)
      resolve(getVoices())
    }
    window.speechSynthesis.addEventListener('voiceschanged', done)
    // Some browsers never fire voiceschanged
    setTimeout(done, timeoutMs)
  })
}

function pickKidFriendlyVoice(voices: SpeechSynthesisVoice[]): SpeechSynthesisVoice | null {
  if (!voices.length) return null
  return (
    voices.find((v) => /samantha|google us english|karen|moira|female/i.test(v.name)) ||
    voices.find((v) => v.lang.toLowerCase().startsWith('en')) ||
    voices[0] ||
    null
  )
}

export function isSpeechSupported(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window
}

export function stopSpeaking() {
  if (!isSpeechSupported()) return
  window.speechSynthesis.cancel()
}

export async function speakText(
  text: string,
  options?: {
    rate?: number
    onStart?: () => void
    onEnd?: () => void
    onError?: (message: string) => void
  },
): Promise<void> {
  if (!isSpeechSupported()) {
    options?.onError?.('Read aloud needs a browser with speech support (Chrome or Safari).')
    return
  }

  const cleaned = text.replace(/\s+/g, ' ').trim()
  if (!cleaned) {
    options?.onError?.('Nothing to read yet.')
    return
  }

  stopSpeaking()

  const voices = await waitForVoices()
  if (!voices.length) {
    options?.onError?.(
      'No voices are installed on this device. Try Chrome on a desktop/laptop, or check system speech settings.',
    )
    return
  }

  const utterance = new SpeechSynthesisUtterance(cleaned)
  utterance.rate = options?.rate ?? 0.95
  utterance.pitch = 1.05
  const voice = pickKidFriendlyVoice(voices)
  if (voice) {
    utterance.voice = voice
    utterance.lang = voice.lang || 'en-US'
  } else {
    utterance.lang = 'en-US'
  }

  utterance.onstart = () => options?.onStart?.()
  utterance.onend = () => options?.onEnd?.()
  utterance.onerror = (event) => {
    const reason = event.error || 'synthesis-failed'
    if (reason === 'canceled' || reason === 'interrupted') {
      options?.onEnd?.()
      return
    }
    options?.onError?.(`Couldn’t read aloud (${reason}). Try again, or use Chrome.`)
  }

  // Chrome quirk: resume/pause kickstarts the engine after cancel
  window.speechSynthesis.resume()
  window.speechSynthesis.speak(utterance)
}

export function buildLessonNarration(parts: {
  title: string
  summary?: string
  content?: string
  activity?: string
}): string {
  return [
    `Lesson: ${parts.title}.`,
    parts.summary,
    parts.content,
    parts.activity ? `Your activity: ${parts.activity}` : '',
  ]
    .filter(Boolean)
    .join(' ')
}
