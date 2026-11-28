import * as Blockly from 'blockly/core'
import { pythonGenerator, Order } from 'blockly/python'

export function registerCustomBlocks() {
  // —— Events (hat blocks) ——
  Blockly.Blocks['cfk_when_start'] = {
    init(this: Blockly.Block) {
      this.appendDummyInput().appendField('when program starts')
      this.setNextStatement(true, null)
      this.setColour('#6FFFE9')
      this.setTooltip('Snap your code under this block. Everything under it runs when you press Run.')
      // Peak-shaped hat like Scratch’s green-flag event
      ;(this as Blockly.Block & { hat?: string }).hat = 'cap'
    },
  }

  pythonGenerator.forBlock['cfk_when_start'] = () => {
    return '# when program starts\n'
  }

  Blockly.Blocks['cfk_when_run'] = {
    init(this: Blockly.Block) {
      this.appendDummyInput().appendField('when Run is clicked')
      this.setNextStatement(true, null)
      this.setColour('#6FFFE9')
      this.setTooltip('Another start event — same idea as “when program starts”.')
      ;(this as Blockly.Block & { hat?: string }).hat = 'cap'
    },
  }

  pythonGenerator.forBlock['cfk_when_run'] = () => {
    return '# when Run is clicked\n'
  }

  // —— Output ——
  Blockly.Blocks['cfk_print_text'] = {
    init(this: Blockly.Block) {
      this.appendDummyInput()
        .appendField('print')
        .appendField(new Blockly.FieldTextInput('Hello World'), 'TEXT')
      this.setPreviousStatement(true, null)
      this.setNextStatement(true, null)
      this.setColour('#5BC0BE')
      this.setTooltip('Print text to the console')
    },
  }

  pythonGenerator.forBlock['cfk_print_text'] = (block) => {
    const text = block.getFieldValue('TEXT') as string
    return `print(${JSON.stringify(text)})\n`
  }

  Blockly.Blocks['cfk_print_variable'] = {
    init(this: Blockly.Block) {
      this.appendDummyInput()
        .appendField('print variable')
        .appendField(new Blockly.FieldVariable('item'), 'VAR')
      this.setPreviousStatement(true, null)
      this.setNextStatement(true, null)
      this.setColour('#5BC0BE')
      this.setTooltip('Print a variable')
    },
  }

  pythonGenerator.forBlock['cfk_print_variable'] = (block) => {
    const variable = pythonGenerator.getVariableName(block.getFieldValue('VAR'))
    return `print(${variable})\n`
  }

  Blockly.Blocks['cfk_display_number'] = {
    init(this: Blockly.Block) {
      this.appendDummyInput()
        .appendField('display number')
        .appendField(new Blockly.FieldNumber(0), 'NUM')
      this.setPreviousStatement(true, null)
      this.setNextStatement(true, null)
      this.setColour('#5BC0BE')
      this.setTooltip('Display a number')
    },
  }

  pythonGenerator.forBlock['cfk_display_number'] = (block) => {
    const num = block.getFieldValue('NUM')
    return `print(${num})\n`
  }

  // —— Input ——
  Blockly.Blocks['cfk_ask_question'] = {
    init(this: Blockly.Block) {
      this.appendDummyInput()
        .appendField('ask')
        .appendField(new Blockly.FieldTextInput('What is your name?'), 'PROMPT')
      this.setOutput(true, 'String')
      this.setColour('#3A506B')
      this.setTooltip('Ask a question and get the answer as text')
    },
  }

  pythonGenerator.forBlock['cfk_ask_question'] = (block) => {
    const prompt = block.getFieldValue('PROMPT') as string
    return [`input(${JSON.stringify(prompt + ' ')})`, Order.FUNCTION_CALL]
  }

  Blockly.Blocks['cfk_ask_and_store'] = {
    init(this: Blockly.Block) {
      this.appendDummyInput()
        .appendField('ask')
        .appendField(new Blockly.FieldTextInput('Enter a value:'), 'PROMPT')
        .appendField('store in')
        .appendField(new Blockly.FieldVariable('answer'), 'VAR')
      this.setPreviousStatement(true, null)
      this.setNextStatement(true, null)
      this.setColour('#3A506B')
      this.setTooltip('Ask a question and store the answer in a variable')
    },
  }

  pythonGenerator.forBlock['cfk_ask_and_store'] = (block) => {
    const prompt = block.getFieldValue('PROMPT') as string
    const variable = pythonGenerator.getVariableName(block.getFieldValue('VAR'))
    return `${variable} = input(${JSON.stringify(prompt + ' ')})\n`
  }

  // —— Variables helpers ——
  Blockly.Blocks['cfk_set_text'] = {
    init(this: Blockly.Block) {
      this.appendDummyInput()
        .appendField('set')
        .appendField(new Blockly.FieldVariable('greeting'), 'VAR')
        .appendField('to')
        .appendField(new Blockly.FieldTextInput('Hi there!'), 'TEXT')
      this.setPreviousStatement(true, null)
      this.setNextStatement(true, null)
      this.setColour('#6FFFE9')
      this.setTooltip('Store text in a variable')
    },
  }

  pythonGenerator.forBlock['cfk_set_text'] = (block) => {
    const variable = pythonGenerator.getVariableName(block.getFieldValue('VAR'))
    const text = block.getFieldValue('TEXT') as string
    return `${variable} = ${JSON.stringify(text)}\n`
  }

  Blockly.Blocks['cfk_set_number'] = {
    init(this: Blockly.Block) {
      this.appendDummyInput()
        .appendField('set')
        .appendField(new Blockly.FieldVariable('score'), 'VAR')
        .appendField('to')
        .appendField(new Blockly.FieldNumber(0), 'NUM')
      this.setPreviousStatement(true, null)
      this.setNextStatement(true, null)
      this.setColour('#6FFFE9')
      this.setTooltip('Store a number in a variable')
    },
  }

  pythonGenerator.forBlock['cfk_set_number'] = (block) => {
    const variable = pythonGenerator.getVariableName(block.getFieldValue('VAR'))
    const num = block.getFieldValue('NUM')
    return `${variable} = ${num}\n`
  }

  Blockly.Blocks['cfk_change_by'] = {
    init(this: Blockly.Block) {
      this.appendDummyInput()
        .appendField('change')
        .appendField(new Blockly.FieldVariable('score'), 'VAR')
        .appendField('by')
        .appendField(new Blockly.FieldNumber(1), 'NUM')
      this.setPreviousStatement(true, null)
      this.setNextStatement(true, null)
      this.setColour('#6FFFE9')
      this.setTooltip('Add a number to a variable (use a negative number to subtract)')
    },
  }

  pythonGenerator.forBlock['cfk_change_by'] = (block) => {
    const variable = pythonGenerator.getVariableName(block.getFieldValue('VAR'))
    const num = block.getFieldValue('NUM')
    return `${variable} = ${variable} + ${num}\n`
  }

  // —— Math ——
  Blockly.Blocks['cfk_math_add'] = {
    init(this: Blockly.Block) {
      this.appendValueInput('A').setCheck('Number')
      this.appendDummyInput().appendField('+')
      this.appendValueInput('B').setCheck('Number')
      this.setInputsInline(true)
      this.setOutput(true, 'Number')
      this.setColour('#5BC0BE')
      this.setTooltip('Add two numbers')
    },
  }

  pythonGenerator.forBlock['cfk_math_add'] = (block, generator) => {
    const a = generator.valueToCode(block, 'A', Order.ADDITIVE) || '0'
    const b = generator.valueToCode(block, 'B', Order.ADDITIVE) || '0'
    return [`${a} + ${b}`, Order.ADDITIVE]
  }

  // —— Control helpers ——
  Blockly.Blocks['cfk_wait'] = {
    init(this: Blockly.Block) {
      this.appendDummyInput()
        .appendField('wait')
        .appendField(new Blockly.FieldNumber(1, 0, 30, 0.1), 'SECS')
        .appendField('seconds')
      this.setPreviousStatement(true, null)
      this.setNextStatement(true, null)
      this.setColour('#3A506B')
      this.setTooltip('Pause the program for a short time')
    },
  }

  pythonGenerator.forBlock['cfk_wait'] = (block) => {
    const secs = Number(block.getFieldValue('SECS')) || 0
    return `import time\ntime.sleep(${secs})\n`
  }

  Blockly.Blocks['cfk_forever'] = {
    init(this: Blockly.Block) {
      this.appendDummyInput().appendField('forever')
      this.appendStatementInput('DO').appendField('do')
      this.setPreviousStatement(true, null)
      this.setNextStatement(true, null)
      this.setColour('#3A506B')
      this.setTooltip('Repeat forever — use Stop if it never ends!')
    },
  }

  pythonGenerator.forBlock['cfk_forever'] = (block, generator) => {
    const body = generator.statementToCode(block, 'DO') || `${generator.INDENT}pass\n`
    return `while True:\n${body}`
  }
}

/** Event hat block types — stacks under these are the main program. */
export const EVENT_START_TYPES = new Set(['cfk_when_start', 'cfk_when_run'])

/**
 * Generate Python from the workspace.
 * If a start-event hat exists, only those stacks (+ function definitions) run.
 * That teaches kids to snap code under “when program starts”.
 */
export function generatePythonFromWorkspace(workspace: Blockly.Workspace): string {
  pythonGenerator.init(workspace)

  const tops = workspace.getTopBlocks(true)
  const defs: Blockly.Block[] = []
  const starts: Blockly.Block[] = []
  const other: Blockly.Block[] = []

  for (const block of tops) {
    if (block.type === 'procedures_defnoreturn' || block.type === 'procedures_defreturn') {
      defs.push(block)
    } else if (EVENT_START_TYPES.has(block.type)) {
      starts.push(block)
    } else {
      other.push(block)
    }
  }

  let code = ''
  for (const block of defs) {
    const piece = pythonGenerator.blockToCode(block)
    code += typeof piece === 'string' ? piece : piece[0]
  }

  const runBlocks = starts.length > 0 ? starts : other
  if (starts.length === 0 && other.length > 0) {
    code +=
      '# Tip: add an Events → “when program starts” block and snap your code under it.\n'
  }

  for (const block of runBlocks) {
    const piece = pythonGenerator.blockToCode(block)
    code += typeof piece === 'string' ? piece : piece[0]
  }

  code = pythonGenerator.finish(code)
  // Collapse duplicate import time lines from multiple wait blocks
  const lines = code.split('\n')
  let seenTimeImport = false
  const cleaned = lines.filter((line) => {
    if (line.trim() === 'import time') {
      if (seenTimeImport) return false
      seenTimeImport = true
    }
    return true
  })
  return cleaned.join('\n').replace(/\n\n+/g, '\n\n').trim() + (cleaned.length ? '\n' : '')
}
