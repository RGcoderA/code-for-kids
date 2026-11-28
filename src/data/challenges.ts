import type { Challenge } from '@/types'
import { DEFAULT_START_WORKSPACE } from '@/blockly/defaultWorkspace'

const startOnly = () => structuredClone(DEFAULT_START_WORKSPACE) as object

export const CHALLENGES: Challenge[] = [
  {
    id: 'chal_hello',
    lesson_id: 'lesson_1_3',
    title: 'Hello, World!',
    instructions:
      'Snap a print block under “when program starts” and show exactly: Hello World',
    learningObjective: 'Use a start event and print text to the console',
    difficulty: 'easy',
    startingWorkspace: startOnly(),
    evaluation: { type: 'stdout_equals', expected: 'Hello World' },
    hints: [
      'Keep the Events → “when program starts” block on the workspace.',
      'Open Output, drag “print”, and snap it under the start block.',
      'Type Hello World in the print block (no quotes needed), then Run.',
    ],
    xpReward: 30,
    coinReward: 5,
    unlockLevel: 1,
  },
  {
    id: 'chal_variable_greet',
    lesson_id: 'lesson_2_2',
    title: 'Friendly Variable',
    instructions:
      'Under “when program starts”, set a variable named greeting to Hi there!, then print the variable.',
    learningObjective: 'Store text in a variable and print it',
    difficulty: 'easy',
    startingWorkspace: startOnly(),
    evaluation: { type: 'stdout_contains', expected: ['Hi there!'] },
    hints: [
      'Use Variables → set greeting to Hi there! (or create greeting in My variables).',
      'Snap set under the start block, then print variable greeting underneath.',
      'Print the variable — not a separate print with different text.',
    ],
    xpReward: 40,
    coinReward: 8,
    unlockLevel: 2,
  },
  {
    id: 'chal_math_sum',
    lesson_id: 'lesson_3_1',
    title: 'Add It Up',
    instructions: 'Under the start block, print the result of 7 + 5.',
    learningObjective: 'Use mathematics blocks',
    difficulty: 'easy',
    startingWorkspace: startOnly(),
    evaluation: { type: 'stdout_equals', expected: '12' },
    hints: [
      'Use Mathematics → add / arithmetic with 7 and 5.',
      'Print that calculation (Output → print, or text_print with the math plugged in).',
    ],
    xpReward: 35,
    coinReward: 6,
    unlockLevel: 3,
  },
  {
    id: 'chal_math_product',
    lesson_id: 'lesson_3_2',
    title: 'Times Tables',
    instructions: 'Under the start block, print the result of 6 × 9.',
    learningObjective: 'Multiply with mathematics blocks',
    difficulty: 'easy',
    startingWorkspace: startOnly(),
    evaluation: { type: 'stdout_equals', expected: '54' },
    hints: [
      'Use Mathematics → multiply with 6 and 9.',
      'Print the result so the console shows 54.',
    ],
    xpReward: 35,
    coinReward: 6,
    unlockLevel: 3,
  },
  {
    id: 'chal_if_positive',
    lesson_id: 'lesson_5_1',
    title: 'Positive Checker',
    instructions:
      'Set a variable n to 8. If n is greater than 0, print positive. Keep everything under the start block.',
    learningObjective: 'Use if and comparisons',
    difficulty: 'medium',
    startingWorkspace: startOnly(),
    evaluation: { type: 'stdout_contains', expected: ['positive'] },
    hints: [
      'Variables → set n to 8.',
      'Logic → if with “greater than” comparing n and 0.',
      'Inside the if, print positive.',
    ],
    xpReward: 50,
    coinReward: 10,
    unlockLevel: 5,
  },
  {
    id: 'chal_loop_hi',
    lesson_id: 'lesson_6_1',
    title: 'Say Hi Three Times',
    instructions:
      'Under the start block, use a repeat loop to print Hi exactly three times (each on its own line).',
    learningObjective: 'Repeat actions with loops',
    difficulty: 'medium',
    startingWorkspace: startOnly(),
    evaluation: { type: 'stdout_equals', expected: 'Hi\nHi\nHi' },
    hints: [
      'Loops → Repeat 3 times, snapped under start.',
      'Put a print Hi block inside the loop body.',
    ],
    xpReward: 55,
    coinReward: 10,
    unlockLevel: 6,
  },
  {
    id: 'chal_list_first',
    lesson_id: 'lesson_7_1',
    title: 'First Fruit',
    instructions:
      'Create a list with apple, banana, cherry and print the first item (under the start block).',
    learningObjective: 'Create a list and get an item',
    difficulty: 'medium',
    startingWorkspace: startOnly(),
    evaluation: { type: 'stdout_contains', expected: ['apple'] },
    hints: [
      'Lists → create list with 3 text items: apple, banana, cherry.',
      'Get the first item (#1 in Blockly = index 0 in Python).',
      'Print that item.',
    ],
    xpReward: 60,
    coinReward: 12,
    unlockLevel: 7,
  },
  {
    id: 'chal_calculator',
    lesson_id: 'lesson_8_1',
    title: 'Mini Calculator',
    instructions: 'Build a tiny calculator: print the product of 6 and 9 under the start block.',
    learningObjective: 'Combine math and output for a tiny calculator',
    difficulty: 'easy',
    startingWorkspace: startOnly(),
    evaluation: { type: 'stdout_equals', expected: '54' },
    hints: ['Multiply 6 × 9 and print the answer under when program starts.'],
    xpReward: 45,
    coinReward: 8,
    unlockLevel: 8,
  },
  {
    id: 'chal_quiz_score',
    lesson_id: 'lesson_8_2',
    title: 'Quiz Score',
    instructions:
      'Under the start block: set score to 0, change it by 10, then print score.',
    learningObjective: 'Change variable values',
    difficulty: 'easy',
    startingWorkspace: startOnly(),
    evaluation: { type: 'stdout_equals', expected: '10' },
    hints: [
      'Variables → set score to 0.',
      'Then change score by 10.',
      'Print variable score.',
    ],
    xpReward: 40,
    coinReward: 8,
    unlockLevel: 8,
  },
]

export function getChallenge(id: string): Challenge | undefined {
  return CHALLENGES.find((c) => c.id === id)
}
