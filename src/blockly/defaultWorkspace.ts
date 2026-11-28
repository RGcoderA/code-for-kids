/** Empty studio / challenge start: one “when program starts” hat ready for blocks. */
export const DEFAULT_START_WORKSPACE = {
  blocks: {
    languageVersion: 0,
    blocks: [
      {
        type: 'cfk_when_start',
        id: 'cfk_start',
        x: 50,
        y: 50,
      },
    ],
  },
} as const

/** Helper: start hat with a print Hello World child (first lesson). */
export function workspaceWithPrint(text = 'Hello World') {
  return {
    blocks: {
      languageVersion: 0,
      blocks: [
        {
          type: 'cfk_when_start',
          id: 'cfk_start',
          x: 50,
          y: 50,
          next: {
            block: {
              type: 'cfk_print_text',
              id: 'cfk_print',
              fields: { TEXT: text },
            },
          },
        },
      ],
    },
  }
}
