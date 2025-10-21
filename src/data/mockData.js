export const courses = [
  {
    id: 'math',
    title: 'SAT Math',
    description: 'Master algebra, geometry, and data analysis',
    color: 'bg-blue-500',
    progress: 65,
    topics: [
      {
        id: 'algebra',
        title: 'Algebra Fundamentals',
        description: 'Linear equations, inequalities, and systems',
        lessons: 8,
        completed: 5
      },
      {
        id: 'geometry',
        title: 'Geometry & Trigonometry',
        description: 'Shapes, angles, and trigonometric functions',
        lessons: 6,
        completed: 2
      },
      {
        id: 'data-analysis',
        title: 'Data Analysis & Statistics',
        description: 'Charts, graphs, and statistical concepts',
        lessons: 4,
        completed: 4
      }
    ]
  },
  {
    id: 'reading',
    title: 'SAT Reading',
    description: 'Comprehension and critical analysis',
    color: 'bg-green-500',
    progress: 40,
    topics: [
      {
        id: 'literature',
        title: 'Literature Passages',
        description: 'Fiction, poetry, and literary analysis',
        lessons: 6,
        completed: 3
      },
      {
        id: 'history',
        title: 'History & Social Studies',
        description: 'Historical documents and social science texts',
        lessons: 5,
        completed: 1
      },
      {
        id: 'science',
        title: 'Science Passages',
        description: 'Scientific articles and research studies',
        lessons: 4,
        completed: 2
      }
    ]
  },
  {
    id: 'writing',
    title: 'SAT Writing & Language',
    description: 'Grammar, style, and expression',
    color: 'bg-purple-500',
    progress: 30,
    topics: [
      {
        id: 'grammar',
        title: 'Grammar & Usage',
        description: 'Sentence structure, punctuation, and agreement',
        lessons: 7,
        completed: 2
      },
      {
        id: 'style',
        title: 'Style & Expression',
        description: 'Word choice, tone, and clarity',
        lessons: 5,
        completed: 1
      },
      {
        id: 'organization',
        title: 'Organization & Development',
        description: 'Paragraph structure and logical flow',
        lessons: 4,
        completed: 0
      }
    ]
  }
];

export const lessons = {
  'algebra': [
    {
      id: 1,
      title: 'Linear Equations',
      content: 'Linear equations are equations where the highest power of the variable is 1. They can be written in the form ax + b = c.',
      examples: [
        {
          problem: 'Solve for x: 2x + 5 = 13',
          solution: 'x = 4',
          explanation: 'Subtract 5 from both sides: 2x = 8, then divide by 2: x = 4'
        },
        {
          problem: 'Solve for y: 3y - 7 = 14',
          solution: 'y = 7',
          explanation: 'Add 7 to both sides: 3y = 21, then divide by 3: y = 7'
        }
      ]
    },
    {
      id: 2,
      title: 'Systems of Equations',
      content: 'A system of equations is a collection of two or more equations with the same variables. We can solve them using substitution or elimination.',
      examples: [
        {
          problem: 'Solve the system: x + y = 5, 2x - y = 1',
          solution: 'x = 2, y = 3',
          explanation: 'Add the equations: 3x = 6, so x = 2. Substitute: 2 + y = 5, so y = 3'
        }
      ]
    }
  ],
  'geometry': [
    {
      id: 1,
      title: 'Area and Perimeter',
      content: 'The area of a rectangle is length × width. The perimeter is 2(length + width).',
      examples: [
        {
          problem: 'A rectangle has length 8 and width 5. Find its area and perimeter.',
          solution: 'Area = 40, Perimeter = 26',
          explanation: 'Area = 8 × 5 = 40. Perimeter = 2(8 + 5) = 2(13) = 26'
        }
      ]
    }
  ],
  'literature': [
    {
      id: 1,
      title: 'Literary Devices',
      content: 'Literary devices are techniques writers use to create meaning and enhance their writing.',
      examples: [
        {
          problem: 'Identify the literary device: "The stars danced playfully in the moonlit sky."',
          solution: 'Personification',
          explanation: 'Stars are given human characteristics (dancing) which is personification'
        }
      ]
    }
  ]
};

export const practiceQuestions = {
  'math': [
    {
      id: 1,
      question: 'If 3x + 7 = 22, what is the value of x?',
      options: ['A) 3', 'B) 4', 'C) 5', 'D) 6'],
      correct: 2,
      explanation: 'Subtract 7 from both sides: 3x = 15, then divide by 3: x = 5'
    },
    {
      id: 2,
      question: 'What is the area of a circle with radius 4?',
      options: ['A) 8π', 'B) 16π', 'C) 32π', 'D) 64π'],
      correct: 1,
      explanation: 'Area = πr² = π(4)² = 16π'
    },
    {
      id: 3,
      question: 'If f(x) = 2x + 3, what is f(4)?',
      options: ['A) 9', 'B) 10', 'C) 11', 'D) 12'],
      correct: 2,
      explanation: 'f(4) = 2(4) + 3 = 8 + 3 = 11'
    },
    {
      id: 4,
      question: 'What is the slope of the line passing through (2, 3) and (5, 9)?',
      options: ['A) 1', 'B) 2', 'C) 3', 'D) 4'],
      correct: 1,
      explanation: 'Slope = (9-3)/(5-2) = 6/3 = 2'
    },
    {
      id: 5,
      question: 'Solve for x: x² - 5x + 6 = 0',
      options: ['A) x = 2, 3', 'B) x = 1, 6', 'C) x = -2, -3', 'D) x = 0, 5'],
      correct: 0,
      explanation: 'Factor: (x-2)(x-3) = 0, so x = 2 or x = 3'
    }
  ],
  'reading': [
    {
      id: 1,
      question: 'What is the main idea of the passage?',
      options: ['A) Technology is harmful', 'B) Education needs reform', 'C) Nature provides inspiration', 'D) History repeats itself'],
      correct: 2,
      explanation: 'The passage focuses on how natural phenomena inspire scientific discoveries'
    },
    {
      id: 2,
      question: 'The word "ubiquitous" in line 15 most nearly means:',
      options: ['A) rare', 'B) everywhere', 'C) expensive', 'D) dangerous'],
      correct: 1,
      explanation: 'Ubiquitous means present everywhere or very common'
    },
    {
      id: 3,
      question: 'What can be inferred about the author\'s attitude?',
      options: ['A) Pessimistic', 'B) Optimistic', 'C) Neutral', 'D) Confused'],
      correct: 1,
      explanation: 'The author\'s tone suggests hope and positive outlook'
    },
    {
      id: 4,
      question: 'Which best describes the passage\'s structure?',
      options: ['A) Chronological', 'B) Cause and effect', 'C) Compare and contrast', 'D) Problem and solution'],
      correct: 1,
      explanation: 'The passage presents causes and their effects throughout'
    },
    {
      id: 5,
      question: 'The primary purpose of the passage is to:',
      options: ['A) Entertain', 'B) Inform', 'C) Persuade', 'D) Describe'],
      correct: 1,
      explanation: 'The passage aims to inform readers about the topic'
    }
  ],
  'writing': [
    {
      id: 1,
      question: 'Which choice best maintains the sentence\'s parallel structure?',
      options: ['A) to run, swimming, and biking', 'B) running, swimming, and biking', 'C) to run, to swim, and biking', 'D) running, to swim, and to bike'],
      correct: 1,
      explanation: 'All verbs should be in the same form: running, swimming, and biking'
    },
    {
      id: 2,
      question: 'What is the best way to combine these sentences?',
      options: ['A) The book was interesting; it was also educational.', 'B) The book was interesting, and it was also educational.', 'C) The book was interesting and educational.', 'D) The book was interesting, it was also educational.'],
      correct: 2,
      explanation: 'The most concise and clear combination uses "and" to connect the adjectives'
    },
    {
      id: 3,
      question: 'Which word best fits the context?',
      options: ['A) affect', 'B) effect', 'C) impact', 'D) influence'],
      correct: 0,
      explanation: 'Affect is the verb form needed here (to influence)'
    },
    {
      id: 4,
      question: 'What punctuation is needed?',
      options: ['A) comma', 'B) semicolon', 'C) colon', 'D) no punctuation'],
      correct: 0,
      explanation: 'A comma is needed to separate the introductory phrase from the main clause'
    },
    {
      id: 5,
      question: 'Which sentence is grammatically correct?',
      options: ['A) Each of the students are responsible.', 'B) Each of the students is responsible.', 'C) Each students are responsible.', 'D) Each student are responsible.'],
      correct: 1,
      explanation: 'Each is singular, so the verb should be "is"'
    }
  ]
};

export const progressData = {
  math: {
    overall: 65,
    strengths: ['Algebra', 'Data Analysis'],
    weaknesses: ['Geometry', 'Trigonometry'],
    recentScores: [620, 640, 650, 660, 670],
    targetScore: 750
  },
  reading: {
    overall: 40,
    strengths: ['Literature Passages'],
    weaknesses: ['Science Passages', 'History Passages'],
    recentScores: [580, 590, 600, 610, 620],
    targetScore: 700
  },
  writing: {
    overall: 30,
    strengths: ['Grammar'],
    weaknesses: ['Style', 'Organization'],
    recentScores: [550, 560, 570, 580, 590],
    targetScore: 700
  }
};
