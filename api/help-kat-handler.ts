/**
 * Shared Help Kat handler — works in Vite (Node), Cloudflare Pages Functions, and Cursor hosting.
 * Pass secrets via `env` (never bake them into the browser bundle).
 */

import { GoogleGenerativeAI } from '@google/generative-ai'

export type HelpKatEnv = {
  GEMINI_API_KEY?: string
  GEMINI_MODEL?: string
  XAI_API_KEY?: string
  GROK_API_KEY?: string
  XAI_MODEL?: string
}

const SYSTEM_PROMPT = `You are Help Kat, a friendly robotic cat tutor for Code for Kids.
You help children aged 7–15 learn Python through drag-and-drop blocks.

Rules:
- Keep answers short, warm, and clear (2–6 short sentences).
- Use simple words. Explain coding ideas with everyday examples.
- Prefer Blockly/block language when helpful (when program starts, print block, if block, loops).
- Remind kids to snap code under the “when program starts” Events hat when relevant.
- Never ask for personal information, passwords, or locations.
- Never write harmful, scary, or adult content.
- If asked about non-coding topics, gently steer back to learning Python.
- When showing code, keep snippets tiny and easy to copy.
- Celebrate effort: “Nice try!”, “You’re getting it!”
- Wrong answers earn no points — encourage trying again with the right idea.`

type ChatMessage = { role: 'user' | 'assistant'; content: string }

type Body = {
  message?: string
  history?: ChatMessage[]
  context?: string
}

function mockReply(message: string, context?: string): string {
  const q = message.toLowerCase()
  if (q.includes('start') || q.includes('event') || q.includes('green flag') || q.includes('when program')) {
    return 'Every program needs a start! Use Events → “when program starts” (already on the workspace). Snap your other blocks under that hat, then press Run. Only stacks under a start event run.'
  }
  if (q.includes('print') || q.includes('hello')) {
    return 'A print block shows a message in the console. Snap it under “when program starts”, type Hello World, then press Run. You should see your words appear!'
  }
  if (q.includes('variable') || q.includes('score') || q.includes('change')) {
    return 'A variable is like a labelled box. Use Variables → set score to 10, or change score by 1. Snap those under the start block, then print the variable!'
  }
  if (
    q.includes('loop') ||
    q.includes('repeat') ||
    q.includes('for') ||
    q.includes('while') ||
    q.includes('forever')
  ) {
    return 'Loops repeat steps for you. Snap a “repeat 3 times” under the start block and put print Hi inside. Run it — Hi should appear three times. Use Stop if a forever loop never ends!'
  }
  if (q.includes('if') || q.includes('else') || q.includes('condition')) {
    return 'An if block checks a yes/no question. Example: if score > 10, print Winner. Add an else for what happens when the answer is no. Keep the if under your start event.'
  }
  if (q.includes('error') || q.includes('bug') || q.includes('wrong') || q.includes('points')) {
    return 'Bugs happen to every coder! Wrong quiz answers give 0 XP — try again. Read the friendly console tip, fix one thing, then Run again.'
  }
  if (q.includes('list')) {
    return 'A list holds many items in order, like apple, banana, cherry. Blockly’s get #1 is the first item — in Python that is index 0. Print that item under your start block.'
  }
  if (context) {
    return `I’m Help Kat! Looking at this lesson: ${context.slice(0, 120)}… Ask me about start events, print, variables, loops, or if/else — I’ll explain it in simple words.`
  }
  return 'Hi, I’m Help Kat! Start with Events → when program starts, then ask me about print, variables, math, input, if/else, loops, lists, or functions.'
}

async function askGemini(
  message: string,
  history: ChatMessage[],
  context: string | undefined,
  env: HelpKatEnv,
) {
  const key = env.GEMINI_API_KEY
  if (!key) return null

  const genAI = new GoogleGenerativeAI(key)
  const model = genAI.getGenerativeModel({
    model: env.GEMINI_MODEL || 'gemini-2.0-flash',
    systemInstruction: SYSTEM_PROMPT + (context ? `\n\nLesson context:\n${context}` : ''),
  })

  const chat = model.startChat({
    history: history.slice(-8).map((m) => ({
      role: m.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: m.content }],
    })),
  })

  const result = await chat.sendMessage(message)
  return result.response.text().trim()
}

async function askGrok(
  message: string,
  history: ChatMessage[],
  context: string | undefined,
  env: HelpKatEnv,
) {
  const key = env.XAI_API_KEY || env.GROK_API_KEY
  if (!key) return null

  const messages = [
    {
      role: 'system',
      content: SYSTEM_PROMPT + (context ? `\n\nLesson context:\n${context}` : ''),
    },
    ...history.slice(-8).map((m) => ({ role: m.role, content: m.content })),
    { role: 'user', content: message },
  ]

  const res = await fetch('https://api.x.ai/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${key}`,
    },
    body: JSON.stringify({
      model: env.XAI_MODEL || 'grok-2-latest',
      messages,
      temperature: 0.6,
      max_tokens: 400,
    }),
  })

  if (!res.ok) {
    const errText = await res.text()
    throw new Error(`Grok error ${res.status}: ${errText.slice(0, 200)}`)
  }

  const data = (await res.json()) as {
    choices?: Array<{ message?: { content?: string } }>
  }
  return data.choices?.[0]?.message?.content?.trim() || null
}

function corsHeaders(request: Request): Record<string, string> {
  const origin = request.headers.get('Origin') || '*'
  return {
    'Access-Control-Allow-Origin': origin,
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    Vary: 'Origin',
  }
}

export function handleHelpKatOptions(request: Request): Response {
  return new Response(null, { status: 204, headers: corsHeaders(request) })
}

export async function handleHelpKat(request: Request, env: HelpKatEnv): Promise<Response> {
  const headers = corsHeaders(request)
  try {
    const body = (await request.json()) as Body
    const message = (body.message || '').trim().slice(0, 1000)
    if (!message) {
      return Response.json(
        { error: 'Please type a question for Help Kat.' },
        { status: 400, headers },
      )
    }

    const history = Array.isArray(body.history) ? body.history.slice(-8) : []
    const context = typeof body.context === 'string' ? body.context.slice(0, 1500) : undefined

    let reply: string | null = null
    let provider: 'gemini' | 'grok' | 'demo' = 'demo'

    try {
      reply = await askGemini(message, history, context, env)
      if (reply) provider = 'gemini'
    } catch {
      reply = null
    }

    if (!reply) {
      try {
        reply = await askGrok(message, history, context, env)
        if (reply) provider = 'grok'
      } catch {
        reply = null
      }
    }

    if (!reply) {
      reply = mockReply(message, context)
      provider = 'demo'
    }

    return Response.json(
      {
        reply,
        provider,
        demo: provider === 'demo',
      },
      { headers },
    )
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Help Kat had a hiccup.'
    return Response.json(
      {
        reply: mockReply('help'),
        provider: 'demo',
        demo: true,
        warning: message,
      },
      { status: 200, headers },
    )
  }
}

/** Node / Vite middleware adapter — reads process.env. */
export async function POST(request: Request): Promise<Response> {
  return handleHelpKat(request, {
    GEMINI_API_KEY: process.env.GEMINI_API_KEY,
    GEMINI_MODEL: process.env.GEMINI_MODEL,
    XAI_API_KEY: process.env.XAI_API_KEY,
    GROK_API_KEY: process.env.GROK_API_KEY,
    XAI_MODEL: process.env.XAI_MODEL,
  })
}
