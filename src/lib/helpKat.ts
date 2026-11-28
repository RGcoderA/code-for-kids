export type HelpKatMessage = {
  id: string
  role: 'user' | 'assistant'
  content: string
}

export type HelpKatResponse = {
  reply: string
  provider: 'gemini' | 'grok' | 'demo'
  demo?: boolean
  warning?: string
}

export async function askHelpKat(input: {
  message: string
  history: HelpKatMessage[]
  context?: string
}): Promise<HelpKatResponse> {
  const res = await fetch('/api/help-kat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      message: input.message,
      context: input.context,
      history: input.history.map(({ role, content }) => ({ role, content })),
    }),
  })

  if (!res.ok) {
    const err = await res.json().catch(() => ({}))
    throw new Error((err as { error?: string }).error || 'Help Kat could not answer right now.')
  }

  return (await res.json()) as HelpKatResponse
}
