import type { Course, Lesson } from '@/types'

export const COURSES: Course[] = [
  {
    id: 'course_1',
    title: 'Introduction to Python',
    description: 'What coding is, start events, Python, and your first print statements.',
    level: 1,
    color: '#5BC0BE',
    icon: 'sparkles',
  },
  {
    id: 'course_2',
    title: 'Variables',
    description: 'Store names, numbers, and change values as your program runs.',
    level: 2,
    color: '#6FFFE9',
    icon: 'box',
  },
  {
    id: 'course_3',
    title: 'Mathematics',
    description: 'Add, subtract, multiply, and divide with blocks.',
    level: 3,
    color: '#5BC0BE',
    icon: 'calculator',
  },
  {
    id: 'course_4',
    title: 'Input and Output',
    description: 'Ask questions and use the answers in your programs.',
    level: 4,
    color: '#3A506B',
    icon: 'message-circle',
  },
  {
    id: 'course_5',
    title: 'Conditional Statements',
    description: 'Make decisions with if, else, and comparisons.',
    level: 5,
    color: '#1C2541',
    icon: 'git-branch',
  },
  {
    id: 'course_6',
    title: 'Loops',
    description: 'Repeat actions with for, while, and repeat blocks.',
    level: 6,
    color: '#5BC0BE',
    icon: 'refresh-cw',
  },
  {
    id: 'course_7',
    title: 'Lists and Functions',
    description: 'Group values in lists and build reusable functions.',
    level: 7,
    color: '#6FFFE9',
    icon: 'layers',
  },
  {
    id: 'course_8',
    title: 'Projects',
    description: 'Build a calculator, quiz, guessing game, chatbot, and adventure.',
    level: 8,
    color: '#0B132B',
    icon: 'rocket',
  },
]

export const LESSONS: Lesson[] = [
  {
    id: 'lesson_1_1',
    course_id: 'course_1',
    title: 'What is coding?',
    summary: 'Coding means giving clear steps to a computer — starting from an event.',
    content:
      'A computer only does what you tell it, in order. Coding is writing those steps.\n\n' +
      'In Code for Kids you snap colourful blocks together. The special hat block “when program starts” (Events) is where your program begins — like Scratch’s green flag. Snap every step under that block, then press Run.\n\n' +
      'Key idea: event → steps → result.',
    exampleCode:
      '# when program starts\nprint("I am learning to code!")',
    demoWorkspace: null,
    activity:
      'Open the Coding Studio. Find Events → “when program starts” (already on the workspace). Drag a print block from Output and snap it underneath, then press Run.',
    practiceChallengeId: null,
    quiz: [
      {
        id: 'q1',
        question: 'What does coding mean?',
        options: [
          'Drawing pictures only',
          'Giving clear steps to a computer',
          'Turning the computer off',
          'Watching videos',
        ],
        correctIndex: 1,
        explanation: 'Coding is writing instructions a computer can follow.',
      },
      {
        id: 'q2',
        question: 'Where should you snap your first blocks?',
        options: [
          'Under “when program starts”',
          'Anywhere with no connections',
          'Only in the Python panel',
          'Inside the trash can',
        ],
        correctIndex: 0,
        explanation: 'The start event hat is the beginning of your program — snap steps under it.',
      },
    ],
    lesson_order: 1,
    xpReward: 20,
  },
  {
    id: 'lesson_1_2',
    course_id: 'course_1',
    title: 'What is Python?',
    summary: 'Python is a friendly programming language — your blocks become real Python.',
    content:
      'Python is a real programming language used for games, websites, science, and robots.\n\n' +
      'When you snap blocks under “when program starts”, the Python panel shows the same ideas as text code. Learning blocks first helps you read Python later.\n\n' +
      'Key idea: blocks and Python are two views of the same instructions.',
    exampleCode: '# when program starts\nprint("Python is friendly!")',
    demoWorkspace: null,
    activity:
      'Open the studio. Move a print block under the start event and watch the Python panel update. Change the text and see the code change.',
    practiceChallengeId: null,
    quiz: [
      {
        id: 'q1',
        question: 'Python is…',
        options: ['A type of snack only', 'A programming language', 'A paint colour', 'A keyboard key'],
        correctIndex: 1,
        explanation: 'Python is a popular programming language.',
      },
      {
        id: 'q2',
        question: 'What do your blocks turn into?',
        options: ['Real Python code', 'Only pictures', 'Music files', 'Nothing'],
        correctIndex: 0,
        explanation: 'The studio generates real Python from your blocks.',
      },
    ],
    lesson_order: 2,
    xpReward: 20,
  },
  {
    id: 'lesson_1_3',
    course_id: 'course_1',
    title: 'Print & Hello World',
    summary: 'Use print under the start event to show messages.',
    content:
      'print shows a message in the console (the Output panel).\n\n' +
      'Programmers often start with “Hello World”. Steps:\n' +
      '1) Keep “when program starts”.\n' +
      '2) Snap Output → print underneath.\n' +
      '3) Type Hello World in the block.\n' +
      '4) Press Run and read the console.\n\n' +
      'Key idea: print = show a message.',
    exampleCode: '# when program starts\nprint("Hello World")',
    demoWorkspace: null,
    activity: 'In the studio, print Hello World under the start block and run your program.',
    practiceChallengeId: 'chal_hello',
    quiz: [
      {
        id: 'q1',
        question: 'Which command shows text in the console?',
        options: ['print', 'sleep', 'delete', 'hide'],
        correctIndex: 0,
        explanation: 'print sends text to the console output.',
      },
      {
        id: 'q2',
        question: 'What must be true for print to run when you click Run?',
        options: [
          'It is snapped under a start event',
          'It sits alone far away from other blocks',
          'You delete the start block first',
          'You only type in the console',
        ],
        correctIndex: 0,
        explanation: 'Code under “when program starts” (or “when Run is clicked”) runs when you press Run.',
      },
    ],
    lesson_order: 3,
    xpReward: 30,
  },
  {
    id: 'lesson_2_1',
    course_id: 'course_2',
    title: 'What are variables?',
    summary: 'Variables are labelled boxes that store values.',
    content:
      'A variable has a name and a value — like a box labelled score that holds 10.\n\n' +
      'You can change what is inside the box later without changing the label.\n\n' +
      'In the toolbox: Variables has set/change helpers; My variables lets you create new names.\n\n' +
      'Key idea: name → stores a value you can reuse.',
    exampleCode: '# when program starts\nscore = 10\nprint(score)',
    demoWorkspace: null,
    activity: 'Under the start block, set score to 10 and print the variable.',
    practiceChallengeId: null,
    quiz: [
      {
        id: 'q1',
        question: 'A variable is best described as…',
        options: ['A labelled box for a value', 'A broken block', 'A colour only', 'A speaker'],
        correctIndex: 0,
        explanation: 'Variables store values under a name.',
      },
      {
        id: 'q2',
        question: 'If a box is labelled score and holds 10, what is the variable’s name?',
        options: ['score', '10', 'print', 'box'],
        correctIndex: 0,
        explanation: 'The label is the name; 10 is the value stored inside.',
      },
    ],
    lesson_order: 1,
    xpReward: 25,
  },
  {
    id: 'lesson_2_2',
    course_id: 'course_2',
    title: 'Strings and numbers',
    summary: 'Text lives in strings; numbers are for counting and math.',
    content:
      'Text values are called strings, like "Hi there!". Numbers are values like 3 or 42.\n\n' +
      'Adding numbers (3 + 2 → 5) is different from joining text ("3" + "2" ideas → "32" in some languages). Keep types clear.\n\n' +
      'Use Variables → set … to … for text or numbers, then print the variable.\n\n' +
      'Key idea: strings = text in quotes; numbers = for math.',
    exampleCode:
      '# when program starts\ngreeting = "Hi there!"\nage = 10\nprint(greeting)\nprint(age)',
    demoWorkspace: null,
    activity: 'Store Hi there! in greeting and print the variable under the start block.',
    practiceChallengeId: 'chal_variable_greet',
    quiz: [
      {
        id: 'q1',
        question: 'Which is a string?',
        options: ['42', '"Hi there!"', 'True', '3.14 as a plain number'],
        correctIndex: 1,
        explanation: 'Strings are text wrapped in quotes.',
      },
      {
        id: 'q2',
        question: 'Which value is a number you can use for math?',
        options: ['42', '"42"', '"Hi"', 'print'],
        correctIndex: 0,
        explanation: '42 without quotes is a number. "42" would be text.',
      },
    ],
    lesson_order: 2,
    xpReward: 25,
  },
  {
    id: 'lesson_2_3',
    course_id: 'course_2',
    title: 'Changing values',
    summary: 'Update variables as your program runs.',
    content:
      'You can set a variable, then change it.\n\n' +
      'Example: set coins to 5, then change coins by 2 → coins becomes 7.\n\n' +
      'Use Variables → change … by … (negative numbers subtract).\n\n' +
      'Key idea: set starts a value; change updates it.',
    exampleCode: '# when program starts\ncoins = 5\ncoins = coins + 2\nprint(coins)',
    demoWorkspace: null,
    activity: 'Set coins to 5, change it by 2, and print the result under the start block.',
    practiceChallengeId: null,
    quiz: [
      {
        id: 'q1',
        question: 'If coins starts at 5 and you add 2, coins becomes…',
        options: ['3', '5', '7', '52'],
        correctIndex: 2,
        explanation: '5 + 2 = 7.',
      },
      {
        id: 'q2',
        question: 'What does “change score by 10” do if score is 0?',
        options: ['Makes score 10', 'Makes score 0', 'Deletes score', 'Prints 10 only'],
        correctIndex: 0,
        explanation: 'change by 10 means score = score + 10.',
      },
    ],
    lesson_order: 3,
    xpReward: 25,
  },
  {
    id: 'lesson_3_1',
    course_id: 'course_3',
    title: 'Addition & subtraction',
    summary: 'Combine numbers with + and −.',
    content:
      'Mathematics blocks compute new numbers from other numbers.\n\n' +
      'Plug number blocks into + or −, then print the result under the start event.\n\n' +
      'Try 7 + 5 → 12 and 10 − 3 → 7.\n\n' +
      'Key idea: math blocks calculate; print shows the answer.',
    exampleCode: '# when program starts\nprint(7 + 5)\nprint(10 - 3)',
    demoWorkspace: null,
    activity: 'Print the result of 7 + 5 under the start block.',
    practiceChallengeId: 'chal_math_sum',
    quiz: [
      {
        id: 'q1',
        question: 'What is 7 + 5?',
        options: ['10', '12', '35', '2'],
        correctIndex: 1,
        explanation: '7 + 5 = 12.',
      },
      {
        id: 'q2',
        question: 'What is 10 − 3?',
        options: ['13', '7', '30', '3'],
        correctIndex: 1,
        explanation: '10 − 3 = 7.',
      },
    ],
    lesson_order: 1,
    xpReward: 25,
  },
  {
    id: 'lesson_3_2',
    course_id: 'course_3',
    title: 'Multiply & divide',
    summary: 'Use × and ÷ for bigger calculations.',
    content:
      'Multiplication repeats addition (6 × 9 means six nines). Division splits into equal parts.\n\n' +
      'In Python, * means multiply and / means divide.\n\n' +
      'Print 6 * 9 to see 54.\n\n' +
      'Key idea: × grows numbers; ÷ splits them.',
    exampleCode: '# when program starts\nprint(6 * 9)\nprint(20 / 4)',
    demoWorkspace: null,
    activity: 'Print 6 × 9 under the start block (practice challenge: Times Tables).',
    practiceChallengeId: 'chal_math_product',
    quiz: [
      {
        id: 'q1',
        question: 'What is 6 × 9?',
        options: ['15', '54', '69', '45'],
        correctIndex: 1,
        explanation: '6 × 9 = 54.',
      },
      {
        id: 'q2',
        question: 'In Python, which symbol multiplies?',
        options: ['*', '+', 'x only in English', '/'],
        correctIndex: 0,
        explanation: 'Python uses * for multiplication.',
      },
    ],
    lesson_order: 2,
    xpReward: 25,
  },
  {
    id: 'lesson_4_1',
    course_id: 'course_4',
    title: 'Asking questions',
    summary: 'input() pauses the program to ask the user something.',
    content:
      'Programs can talk with the learner. An Ask block waits for an answer.\n\n' +
      'Store the answer in a variable, then print a greeting.\n\n' +
      'When you Run, a prompt appears — type a reply and continue.\n\n' +
      'Key idea: ask → store → use the answer.',
    exampleCode:
      '# when program starts\nname = input("What is your name? ")\nprint("Hello,")\nprint(name)',
    demoWorkspace: null,
    activity: 'Ask for a name, store it, and print a greeting under the start block.',
    practiceChallengeId: null,
    quiz: [
      {
        id: 'q1',
        question: 'What does input do?',
        options: [
          'Deletes a file',
          'Asks the user for an answer',
          'Draws a picture',
          'Closes the app',
        ],
        correctIndex: 1,
        explanation: 'input asks the learner for text.',
      },
      {
        id: 'q2',
        question: 'After you ask for a name, what should you do next to greet them?',
        options: [
          'Store it in a variable and print it',
          'Delete the start block',
          'Only multiply numbers',
          'Close the browser',
        ],
        correctIndex: 0,
        explanation: 'Save the answer, then print a message that uses it.',
      },
    ],
    lesson_order: 1,
    xpReward: 30,
  },
  {
    id: 'lesson_5_1',
    course_id: 'course_5',
    title: 'If and comparisons',
    summary: 'Programs can choose different paths.',
    content:
      'An if block runs its inside blocks only when a condition is true.\n\n' +
      'Compare with equals (= =), greater than (>), or less than (<).\n\n' +
      'Example: if n > 0, print positive.\n\n' +
      'Key idea: if checks a yes/no question, then maybe runs the body.',
    exampleCode: '# when program starts\nn = 8\nif n > 0:\n    print("positive")',
    demoWorkspace: null,
    activity: 'If n is greater than 0, print positive (under the start block).',
    practiceChallengeId: 'chal_if_positive',
    quiz: [
      {
        id: 'q1',
        question: 'When does an if block run its inside blocks?',
        options: ['Always', 'Never', 'Only when the condition is true', 'Only on Tuesdays'],
        correctIndex: 2,
        explanation: 'If runs when the condition is true.',
      },
      {
        id: 'q2',
        question: 'If n is 8, is n > 0 true or false?',
        options: ['True', 'False', 'Neither', 'Only on Mondays'],
        correctIndex: 0,
        explanation: '8 is greater than 0, so the condition is true.',
      },
    ],
    lesson_order: 1,
    xpReward: 30,
  },
  {
    id: 'lesson_5_2',
    course_id: 'course_5',
    title: 'Else and booleans',
    summary: 'Handle the “otherwise” path and true/false values.',
    content:
      'Else runs when the if condition is false — the “otherwise” path.\n\n' +
      'Boolean values are True or False: answers to yes/no questions in code.\n\n' +
      'Example: if ready is True print Go!, else print Wait.\n\n' +
      'Key idea: if / else chooses between two paths.',
    exampleCode:
      '# when program starts\nready = True\nif ready:\n    print("Go!")\nelse:\n    print("Wait")',
    demoWorkspace: null,
    activity: 'Build an if/else under the start block that prints Go! or Wait.',
    practiceChallengeId: null,
    quiz: [
      {
        id: 'q1',
        question: 'Boolean values are…',
        options: ['True or False', 'Only numbers', 'Only strings', 'Colours'],
        correctIndex: 0,
        explanation: 'Booleans are True or False.',
      },
      {
        id: 'q2',
        question: 'When does else run?',
        options: [
          'When the if condition is false',
          'Always before if',
          'Only when print fails',
          'Never',
        ],
        correctIndex: 0,
        explanation: 'Else is the path taken when the if condition is not true.',
      },
    ],
    lesson_order: 2,
    xpReward: 30,
  },
  {
    id: 'lesson_6_1',
    course_id: 'course_6',
    title: 'Repeat loops',
    summary: 'Do the same action several times.',
    content:
      'A repeat loop runs its body a set number of times.\n\n' +
      'Put the actions you want repeated inside the loop, and snap the loop under the start event.\n\n' +
      'Example: repeat 3 times → print Hi → console shows Hi three times.\n\n' +
      'Key idea: loops save you from copying the same blocks again and again.',
    exampleCode: '# when program starts\nfor count in range(3):\n    print("Hi")',
    demoWorkspace: null,
    activity: 'Print Hi three times using a repeat loop under the start block.',
    practiceChallengeId: 'chal_loop_hi',
    quiz: [
      {
        id: 'q1',
        question: 'A repeat 3 times loop runs its body…',
        options: ['Once', 'Twice', 'Three times', 'Forever'],
        correctIndex: 2,
        explanation: 'It repeats exactly three times.',
      },
      {
        id: 'q2',
        question: 'Where do the blocks you want repeated go?',
        options: [
          'Inside the loop body',
          'Above the start event only',
          'In the trash',
          'Only in Help Kat',
        ],
        correctIndex: 0,
        explanation: 'Snap the repeated actions inside the loop’s mouth / body.',
      },
    ],
    lesson_order: 1,
    xpReward: 30,
  },
  {
    id: 'lesson_6_2',
    course_id: 'course_6',
    title: 'For and while',
    summary: 'Count with for, or keep going while a condition is true.',
    content:
      'For loops walk through a range of numbers (for example 1 to 5).\n\n' +
      'While loops continue until a condition becomes false — update the variable inside the loop or it may never stop. Use Stop if needed. The forever block also loops until you stop.\n\n' +
      'Key idea: for = counted repeats; while = repeat until the condition fails.',
    exampleCode:
      '# when program starts\ni = 1\nwhile i <= 3:\n    print(i)\n    i = i + 1',
    demoWorkspace: null,
    activity: 'Use a for loop under the start block to print numbers from 1 to 5.',
    practiceChallengeId: null,
    quiz: [
      {
        id: 'q1',
        question: 'A while loop stops when…',
        options: [
          'The condition becomes false',
          'Python gets bored',
          'You print something',
          'The computer restarts',
        ],
        correctIndex: 0,
        explanation: 'While continues only while the condition is true.',
      },
      {
        id: 'q2',
        question: 'Why change i inside a while i <= 3 loop?',
        options: [
          'So the condition can become false and the loop can end',
          'To delete Python',
          'Loops never need changes',
          'Only to change colours',
        ],
        correctIndex: 0,
        explanation: 'Updating i (for example i = i + 1) lets the loop eventually stop.',
      },
    ],
    lesson_order: 2,
    xpReward: 30,
  },
  {
    id: 'lesson_7_1',
    course_id: 'course_7',
    title: 'Lists',
    summary: 'Keep many values in one ordered collection.',
    content:
      'A list holds items in order: apple, banana, cherry.\n\n' +
      'Important: Blockly’s “get #1” means the first item. In Python that same item is index 0 (fruits[0]).\n\n' +
      'Create a list, get the first item, print it — all under the start block.\n\n' +
      'Key idea: lists store many values; counting starts at 0 in Python.',
    exampleCode:
      '# when program starts\nfruits = ["apple", "banana", "cherry"]\nprint(fruits[0])',
    demoWorkspace: null,
    activity: 'Create a fruit list and print the first item under the start block.',
    practiceChallengeId: 'chal_list_first',
    quiz: [
      {
        id: 'q1',
        question: 'In Python, the first list item is at index…',
        options: ['0', '1', '2', '-1'],
        correctIndex: 0,
        explanation: 'Python lists start at index 0.',
      },
      {
        id: 'q2',
        question: 'In a list [apple, banana, cherry], what does fruits[0] print?',
        options: ['apple', 'banana', 'cherry', '0'],
        correctIndex: 0,
        explanation: 'Index 0 is the first item: apple.',
      },
    ],
    lesson_order: 1,
    xpReward: 35,
  },
  {
    id: 'lesson_7_2',
    course_id: 'course_7',
    title: 'Functions',
    summary: 'Package steps you want to reuse.',
    content:
      'A function is a named set of blocks. Define it once in Functions, then call it whenever you need those steps.\n\n' +
      'Definitions can sit beside your start event; call the function from under “when program starts”.\n\n' +
      'Key idea: define once → call many times.',
    exampleCode:
      'def greet():\n    print("Hello!")\n\n# when program starts\ngreet()',
    demoWorkspace: null,
    activity: 'Create a function that prints Hello! and call it from under the start block.',
    practiceChallengeId: null,
    quiz: [
      {
        id: 'q1',
        question: 'Why use functions?',
        options: [
          'To reuse a set of steps',
          'To delete variables',
          'To slow the computer down',
          'To hide the console',
        ],
        correctIndex: 0,
        explanation: 'Functions help you reuse logic.',
      },
      {
        id: 'q2',
        question: 'Where do you usually call a function so it runs?',
        options: [
          'Under “when program starts”',
          'Only inside the trash',
          'Nowhere — defining is enough',
          'Only in the quiz',
        ],
        correctIndex: 0,
        explanation: 'Defining a function does not run it — call it from your start stack.',
      },
    ],
    lesson_order: 2,
    xpReward: 35,
  },
  {
    id: 'lesson_8_1',
    course_id: 'course_8',
    title: 'Project: Calculator',
    summary: 'Build a tiny calculator that prints a result.',
    content:
      'A calculator combines inputs or numbers, math, and output.\n\n' +
      'Start simple: under the start event, multiply 6 × 9 and print the answer.\n\n' +
      'Later you can ask for two numbers with Ask blocks and print the result.\n\n' +
      'Key idea: calculate, then show the answer.',
    exampleCode: '# when program starts\nprint(6 * 9)',
    demoWorkspace: null,
    activity: 'Complete the Mini Calculator challenge.',
    practiceChallengeId: 'chal_calculator',
    quiz: [
      {
        id: 'q1',
        question: 'A calculator program usually…',
        options: ['Combines inputs/math/output', 'Only draws shapes', 'Deletes files', 'Plays music only'],
        correctIndex: 0,
        explanation: 'Calculators compute and show results.',
      },
    ],
    lesson_order: 1,
    xpReward: 40,
  },
  {
    id: 'lesson_8_2',
    course_id: 'course_8',
    title: 'Project: Quiz score',
    summary: 'Track a score variable like a quiz game.',
    content:
      'Games keep score in a variable. Start at 0, add points when something is right, then show the total.\n\n' +
      'Wrong answers should not add points — just like this app’s quizzes.\n\n' +
      'Practice: set score to 0, change by 10, print score.\n\n' +
      'Key idea: score starts at 0 and only grows when you earn it.',
    exampleCode: '# when program starts\nscore = 0\nscore = score + 10\nprint(score)',
    demoWorkspace: null,
    activity: 'Complete the Quiz Score challenge.',
    practiceChallengeId: 'chal_quiz_score',
    quiz: [
      {
        id: 'q1',
        question: 'Starting at 0 and adding 10 makes score…',
        options: ['0', '5', '10', '100'],
        correctIndex: 2,
        explanation: '0 + 10 = 10.',
      },
      {
        id: 'q2',
        question: 'If an answer is wrong, how many points should you add?',
        options: ['0', '10', '100', '5 always'],
        correctIndex: 0,
        explanation: 'Wrong answers earn no points.',
      },
    ],
    lesson_order: 2,
    xpReward: 40,
  },
  {
    id: 'lesson_8_3',
    course_id: 'course_8',
    title: 'Project ideas: games & adventures',
    summary: 'Guessing games, chatbots, and text adventures.',
    content:
      'You now have the tools for:\n' +
      '• Number guessing — loops + if + input\n' +
      '• Chatbot — ask + print\n' +
      '• Text adventure — lists + conditionals\n\n' +
      'Always begin under “when program starts”, then invent your story.\n\n' +
      'Key idea: combine events, variables, logic, and loops to build games.',
    exampleCode:
      '# when program starts\nsecret = 7\nguess = int(input("Guess 1-10: "))\nif guess == secret:\n    print("You got it!")\nelse:\n    print("Try again")',
    demoWorkspace: null,
    activity: 'Create a new project and build a tiny guessing game or chatbot under a start event.',
    practiceChallengeId: null,
    quiz: [
      {
        id: 'q1',
        question: 'Which tools help build a guessing game?',
        options: ['Loops and if', 'Only favicons', 'Only CSS', 'None'],
        correctIndex: 0,
        explanation: 'Comparisons and loops power guessing games.',
      },
      {
        id: 'q2',
        question: 'Every project should begin with…',
        options: [
          'A start event block',
          'Deleting all variables',
          'Closing the studio',
          'Hiding the console',
        ],
        correctIndex: 0,
        explanation: 'Snap your game logic under “when program starts”.',
      },
    ],
    lesson_order: 3,
    xpReward: 40,
  },
]

export function getCourse(id: string) {
  return COURSES.find((c) => c.id === id)
}

export function getLesson(id: string) {
  return LESSONS.find((l) => l.id === id)
}

export function getLessonsForCourse(courseId: string) {
  return LESSONS.filter((l) => l.course_id === courseId).sort(
    (a, b) => a.lesson_order - b.lesson_order,
  )
}

export function getRecommendedLesson(completedLessonIds: string[]): Lesson {
  const next = LESSONS.find((l) => !completedLessonIds.includes(l.id))
  return next ?? LESSONS[LESSONS.length - 1]!
}
