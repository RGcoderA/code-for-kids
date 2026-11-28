import type { EvaluationConfig, RunResult } from '@/types'

export function evaluateChallenge(config: EvaluationConfig, result: RunResult): {
  passed: boolean
  message: string
} {
  const noPoints = 'No points yet — fix it and press Run again.'

  if (result.timedOut) {
    return { passed: false, message: `Your program timed out before finishing. ${noPoints}` }
  }
  if (result.stderr.trim()) {
    return {
      passed: false,
      message: `Your program had an error. Fix it and try again! ${noPoints}`,
    }
  }

  const out = result.stdout.replace(/\r\n/g, '\n')

  switch (config.type) {
    case 'stdout_equals': {
      const expected = config.expected.replace(/\r\n/g, '\n')
      const actual = config.trim === false ? out : out.trim()
      const want = config.trim === false ? expected : expected.trim()
      if (actual === want) {
        return { passed: true, message: 'Perfect! Your output matches. Points unlocked!' }
      }
      return {
        passed: false,
        message: `Not quite.\n\nRight output:\n${want}\n\nYour output:\n${actual || '(nothing)'}\n\n${noPoints}`,
      }
    }
    case 'stdout_contains': {
      const missing = config.expected.filter((s) => !out.includes(s))
      if (missing.length === 0) {
        return { passed: true, message: 'Great job — all expected pieces appeared! Points unlocked!' }
      }
      return {
        passed: false,
        message: `Still missing: ${missing.map((m) => `"${m}"`).join(', ')}. ${noPoints}`,
      }
    }
    case 'stdout_matches': {
      const re = new RegExp(config.pattern, 'm')
      if (re.test(out)) {
        return { passed: true, message: 'Nice! Your program meets the challenge. Points unlocked!' }
      }
      return {
        passed: false,
        message: `Output did not match the challenge yet. ${noPoints}`,
      }
    }
    case 'custom': {
      const ok = Boolean(out.trim()) && !result.stderr
      return {
        passed: ok,
        message: ok
          ? `${config.description} Points unlocked!`
          : `${config.description} ${noPoints}`,
      }
    }
    default:
      return { passed: false, message: `Unknown evaluation type. ${noPoints}` }
  }
}
