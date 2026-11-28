export interface FriendlyError {
  title: string
  message: string
  tip: string
  original: string
}

const RULES: Array<{ match: RegExp; title: string; message: string; tip: string }> = [
  {
    match: /SyntaxError/i,
    title: 'Oops — a typing mix-up',
    message: 'Something is missing or written incorrectly in your code.',
    tip: 'Check for missing quotes, colons (:), or parentheses ().',
  },
  {
    match: /NameError/i,
    title: 'Unknown name',
    message: 'The computer cannot find this variable. Did you create it first?',
    tip: 'Use a “Create / Set variable” block before you print or use it.',
  },
  {
    match: /TypeError/i,
    title: 'Wrong kinds of values',
    message: 'These two things cannot be used together in this way.',
    tip: 'Try converting text to a number with int() or float() when doing math.',
  },
  {
    match: /IndentationError/i,
    title: 'Spacing problem',
    message: 'Python cares about spaces at the start of lines.',
    tip: 'Make sure blocks inside If / Loop / Function are attached properly.',
  },
  {
    match: /ZeroDivisionError/i,
    title: 'Divided by zero',
    message: 'You tried to divide by zero, and that is not allowed.',
    tip: 'Check your divisor — it should not be 0.',
  },
  {
    match: /IndexError/i,
    title: 'List index out of range',
    message: 'You asked for a list item that does not exist.',
    tip: 'Remember: the first item is at index 0.',
  },
  {
    match: /ValueError/i,
    title: 'Unexpected value',
    message: 'Python got a value it did not expect.',
    tip: 'If you convert text to a number, make sure it looks like a number.',
  },
  {
    match: /Timeout|timed out/i,
    title: 'Took too long',
    message: 'Your program ran for too long and was stopped.',
    tip: 'Check for infinite loops — a while loop that never ends.',
  },
]

export function translatePythonError(original: string): FriendlyError {
  for (const rule of RULES) {
    if (rule.match.test(original)) {
      return {
        title: rule.title,
        message: rule.message,
        tip: rule.tip,
        original,
      }
    }
  }
  return {
    title: 'Something went wrong',
    message: 'Your program hit an error while running.',
    tip: 'Read the original error below, or ask a grown-up for help.',
    original,
  }
}
