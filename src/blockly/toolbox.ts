export const TOOLBOX = {
  kind: 'categoryToolbox',
  contents: [
    {
      kind: 'category',
      name: 'Events',
      colour: '#6FFFE9',
      contents: [
        { kind: 'block', type: 'cfk_when_start' },
        { kind: 'block', type: 'cfk_when_run' },
      ],
    },
    {
      kind: 'category',
      name: 'Output',
      colour: '#5BC0BE',
      contents: [
        { kind: 'block', type: 'cfk_print_text' },
        { kind: 'block', type: 'cfk_print_variable' },
        { kind: 'block', type: 'cfk_display_number' },
        {
          kind: 'block',
          type: 'text_print',
          inputs: {
            TEXT: {
              shadow: { type: 'text', fields: { TEXT: 'Hello World' } },
            },
          },
        },
      ],
    },
    {
      kind: 'category',
      name: 'Input',
      colour: '#3A506B',
      contents: [
        { kind: 'block', type: 'cfk_ask_question' },
        { kind: 'block', type: 'cfk_ask_and_store' },
        {
          kind: 'block',
          type: 'text_prompt_ext',
          inputs: {
            TEXT: {
              shadow: { type: 'text', fields: { TEXT: 'What is your name?' } },
            },
          },
        },
      ],
    },
    {
      kind: 'category',
      name: 'Variables',
      colour: '#6FFFE9',
      contents: [
        { kind: 'block', type: 'cfk_set_text' },
        { kind: 'block', type: 'cfk_set_number' },
        { kind: 'block', type: 'cfk_change_by' },
        { kind: 'block', type: 'cfk_print_variable' },
      ],
    },
    {
      kind: 'category',
      name: 'My variables',
      colour: '#6FFFE9',
      custom: 'VARIABLE',
    },
    {
      kind: 'category',
      name: 'Mathematics',
      colour: '#5BC0BE',
      contents: [
        { kind: 'block', type: 'math_number', fields: { NUM: 0 } },
        {
          kind: 'block',
          type: 'math_arithmetic',
          fields: { OP: 'ADD' },
          inputs: {
            A: { shadow: { type: 'math_number', fields: { NUM: 1 } } },
            B: { shadow: { type: 'math_number', fields: { NUM: 1 } } },
          },
        },
        {
          kind: 'block',
          type: 'math_arithmetic',
          fields: { OP: 'MINUS' },
          inputs: {
            A: { shadow: { type: 'math_number', fields: { NUM: 5 } } },
            B: { shadow: { type: 'math_number', fields: { NUM: 2 } } },
          },
        },
        {
          kind: 'block',
          type: 'math_arithmetic',
          fields: { OP: 'MULTIPLY' },
          inputs: {
            A: { shadow: { type: 'math_number', fields: { NUM: 3 } } },
            B: { shadow: { type: 'math_number', fields: { NUM: 4 } } },
          },
        },
        {
          kind: 'block',
          type: 'math_arithmetic',
          fields: { OP: 'DIVIDE' },
          inputs: {
            A: { shadow: { type: 'math_number', fields: { NUM: 10 } } },
            B: { shadow: { type: 'math_number', fields: { NUM: 2 } } },
          },
        },
        {
          kind: 'block',
          type: 'math_modulo',
          inputs: {
            DIVIDEND: { shadow: { type: 'math_number', fields: { NUM: 10 } } },
            DIVISOR: { shadow: { type: 'math_number', fields: { NUM: 3 } } },
          },
        },
        { kind: 'block', type: 'cfk_math_add' },
      ],
    },
    {
      kind: 'category',
      name: 'Logic',
      colour: '#1C2541',
      contents: [
        { kind: 'block', type: 'controls_if' },
        {
          kind: 'block',
          type: 'controls_if',
          extraState: { hasElse: true },
        },
        {
          kind: 'block',
          type: 'logic_compare',
          fields: { OP: 'EQ' },
          inputs: {
            A: { shadow: { type: 'math_number', fields: { NUM: 0 } } },
            B: { shadow: { type: 'math_number', fields: { NUM: 0 } } },
          },
        },
        {
          kind: 'block',
          type: 'logic_compare',
          fields: { OP: 'GT' },
          inputs: {
            A: { shadow: { type: 'math_number', fields: { NUM: 5 } } },
            B: { shadow: { type: 'math_number', fields: { NUM: 3 } } },
          },
        },
        {
          kind: 'block',
          type: 'logic_compare',
          fields: { OP: 'LT' },
          inputs: {
            A: { shadow: { type: 'math_number', fields: { NUM: 2 } } },
            B: { shadow: { type: 'math_number', fields: { NUM: 8 } } },
          },
        },
        { kind: 'block', type: 'logic_operation', fields: { OP: 'AND' } },
        { kind: 'block', type: 'logic_operation', fields: { OP: 'OR' } },
        { kind: 'block', type: 'logic_negate' },
        { kind: 'block', type: 'logic_boolean', fields: { BOOL: 'TRUE' } },
      ],
    },
    {
      kind: 'category',
      name: 'Loops',
      colour: '#3A506B',
      contents: [
        {
          kind: 'block',
          type: 'controls_repeat_ext',
          inputs: {
            TIMES: { shadow: { type: 'math_number', fields: { NUM: 5 } } },
          },
        },
        {
          kind: 'block',
          type: 'controls_for',
          fields: { VAR: { name: 'i' } },
          inputs: {
            FROM: { shadow: { type: 'math_number', fields: { NUM: 1 } } },
            TO: { shadow: { type: 'math_number', fields: { NUM: 10 } } },
            BY: { shadow: { type: 'math_number', fields: { NUM: 1 } } },
          },
        },
        {
          kind: 'block',
          type: 'controls_whileUntil',
          fields: { MODE: 'WHILE' },
        },
        { kind: 'block', type: 'cfk_forever' },
        { kind: 'block', type: 'cfk_wait' },
      ],
    },
    {
      kind: 'category',
      name: 'Lists',
      colour: '#5BC0BE',
      contents: [
        { kind: 'block', type: 'lists_create_with', extraState: { itemCount: 3 } },
        { kind: 'block', type: 'lists_create_empty' },
        {
          kind: 'block',
          type: 'lists_getIndex',
          fields: { MODE: 'GET', WHERE: 'FROM_START' },
          inputs: {
            VALUE: {
              shadow: { type: 'lists_create_with', extraState: { itemCount: 0 } },
            },
          },
        },
        {
          kind: 'block',
          type: 'lists_setIndex',
          fields: { MODE: 'SET', WHERE: 'FROM_START' },
        },
        { kind: 'block', type: 'lists_length' },
        {
          kind: 'block',
          type: 'lists_indexOf',
          fields: { END: 'FIRST' },
        },
      ],
    },
    {
      kind: 'category',
      name: 'Functions',
      colour: '#0B132B',
      custom: 'PROCEDURE',
    },
    {
      kind: 'category',
      name: 'Text',
      colour: '#3A506B',
      contents: [
        { kind: 'block', type: 'text', fields: { TEXT: '' } },
        { kind: 'block', type: 'text_join', extraState: { itemCount: 2 } },
        { kind: 'block', type: 'text_length' },
      ],
    },
  ],
}
