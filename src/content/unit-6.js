export const unit6 = {
  id: 'unit-6',
  title: 'Building conversations',
  subtitle: 'People, present actions, and asking for help',
  overview:
    'Build simple present-tense sentences about people, say what you do not do, and keep a conversation going when you need help understanding.',
  lessons: [
    {
      id: 'unit-6-present-vocabulary',
      title: 'Who does what?',
      skill: 'Vocabulary',
      duration: 18,
      intro: 'Turn familiar activities into simple statements about yourself and other people.',
      explanation: [
        {
          heading: 'People and present actions',
          body: 'A Swahili verb often includes its subject. For people, the present forms of kusoma (to read or study) are ninasoma (I), unasoma (you, singular), anasoma (he or she), tunasoma (we), mnasoma (you, plural), and wanasoma (they). The -na- marks the present; it can describe an action now or a routine. A separate pronoun is optional.',
          examples: [
            { text: 'kusoma', en: 'to read / to study' },
            { text: 'Mimi ninasoma Kiswahili.', en: 'I study Swahili.' },
            { text: 'Unasoma Kiswahili?', en: 'Do you study Swahili?' },
            { text: 'Anasoma Kiswahili.', en: 'He or she studies Swahili.' },
            { text: 'Tunasoma Kiswahili.', en: 'We study Swahili.' },
            { text: 'Mnasoma Kiswahili?', en: 'Do you all study Swahili?' },
            { text: 'Wanasoma Kiswahili.', en: 'They study Swahili.' },
          ],
        },
        {
          heading: 'Change the action',
          body: 'The same person prefixes can be used with other familiar verbs. The name or pronoun helps identify the person, but the verb still needs its matching prefix. Yeye means he or she; wao means they.',
          examples: [
            { text: 'Amina anafanya kazi.', en: 'Amina works.' },
            { text: 'Sisi tunapumzika nyumbani.', en: 'We rest at home.' },
            { text: 'Wao wanakunywa chai.', en: 'They drink tea.' },
          ],
        },
        {
          heading: 'Ask a simple question',
          body: 'A yes-or-no question can use the same word order as a statement, with rising intonation in speech and a question mark in writing. Ndiyo means yes and hapana means no.',
          examples: [
            { text: 'Unasoma Kiswahili?', en: 'Do you study Swahili?' },
            { text: 'Ndiyo, ninasoma Kiswahili.', en: 'Yes, I study Swahili.' },
          ],
        },
      ],
      exercises: [
        {
          id: 'unit-6-present-we',
          type: 'choice',
          prompt: 'Which sentence means “We study Swahili”?',
          options: [
            'Tunasoma Kiswahili.',
            'Wanasoma Kiswahili.',
            'Unasoma Kiswahili.',
            'Anasoma Kiswahili.',
          ],
          answer: 'Tunasoma Kiswahili.',
          explanation: 'Tu- refers to us and -na- marks the present.',
        },
        {
          id: 'unit-6-present-they',
          type: 'text',
          prompt:
            'Complete “Wao ___ Kiswahili” (They study Swahili) with the present form of kusoma.',
          answer: ['wanasoma'],
          explanation: 'Wanasoma uses wa- for they, -na- for present, and -soma for study.',
        },
        {
          id: 'unit-6-present-plural-you',
          type: 'boolean',
          prompt: '“Mnasoma Kiswahili?” asks more than one person whether they study Swahili.',
          answer: true,
          explanation: 'Mna- is the present form for you plural.',
        },
        {
          id: 'unit-6-present-she',
          type: 'choice',
          prompt: 'What does “Amina anafanya kazi” mean?',
          options: ['Amina works.', 'We work.', 'Amina studies.', 'They work.'],
          answer: 'Amina works.',
          explanation: 'Anafanya kazi describes one other person working.',
        },
      ],
    },
    {
      id: 'unit-6-negative-vocabulary',
      title: 'Say yes or no',
      skill: 'Vocabulary',
      duration: 15,
      intro: 'Make a basic negative statement and answer questions about familiar activities.',
      explanation: [
        {
          heading: 'Present negative',
          body: 'With the regular verb kusoma, the present negative removes -na-, changes the final -a to -i, and uses a negative subject prefix. Compare ninasoma and sisomi. The people forms are sisomi (I), husomi (you, singular), hasomi (he or she), hatusomi (we), hamsomi (you, plural), and hawasomi (they). Other verbs can behave differently, so learn their forms separately.',
          examples: [
            { text: 'Ninasoma Kiswahili.', en: 'I study Swahili.' },
            { text: 'Sisomi Kiswahili.', en: 'I do not study Swahili.' },
            { text: 'Hasomi Kiswahili.', en: 'He or she does not study Swahili.' },
            { text: 'Hatusomi leo.', en: 'We are not studying today.' },
          ],
        },
        {
          heading: 'Answer honestly',
          body: 'Hapana means no. Sijui means “I do not know” and sielewi means “I do not understand”; learn these useful forms as complete phrases.',
          examples: [
            {
              text: 'Unasoma Kiswahili? Hapana, sisomi Kiswahili.',
              en: 'Do you study Swahili? No, I do not study Swahili.',
            },
            { text: 'Sijui.', en: 'I do not know.' },
            { text: 'Sielewi.', en: 'I do not understand.' },
          ],
        },
      ],
      exercises: [
        {
          id: 'unit-6-negative-i',
          type: 'choice',
          prompt: 'Which sentence means “I do not study Swahili”?',
          options: [
            'Sisomi Kiswahili.',
            'Ninasoma Kiswahili.',
            'Hasomi Kiswahili.',
            'Hatusomi Kiswahili.',
          ],
          answer: 'Sisomi Kiswahili.',
          explanation: 'Sisomi is the first-person present negative of kusoma.',
        },
        {
          id: 'unit-6-negative-they',
          type: 'text',
          prompt:
            'Complete “Wao ___ leo” (They are not studying today) with the negative form of kusoma.',
          answer: ['hawasomi'],
          explanation: 'Hawasomi is the present negative for they.',
        },
        {
          id: 'unit-6-negative-understand',
          type: 'choice',
          prompt: 'What does “Sielewi” mean?',
          options: ['I do not understand.', 'I do not know.', 'I understand.', 'Please repeat.'],
          answer: 'I do not understand.',
          explanation: 'Sielewi means “I do not understand”; sijui means “I do not know.”',
        },
      ],
    },
    {
      id: 'unit-6-listening-repair',
      title: 'Listen and ask for help',
      skill: 'Listening',
      duration: 14,
      intro:
        'Listen for a question, a request to repeat, and an answer. Use the transcript if audio is unavailable.',
      explanation: [
        {
          heading: 'Ask for repetition',
          body: 'Samahani gets attention or expresses apology. Tafadhali, sema tena asks one person to say it again; polepole means slowly. These phrases help when someone speaks too quickly.',
          examples: [
            { text: 'Samahani, sielewi.', en: 'Sorry, I do not understand.' },
            { text: 'Tafadhali, sema tena polepole.', en: 'Please say it again slowly.' },
          ],
        },
        {
          heading: 'Follow the exchange',
          body: 'Juma repeats his question, then Asha says she studies Swahili. Na wewe? returns the question to him.',
          examples: [
            { text: 'Unasoma Kiswahili?', en: 'Do you study Swahili?' },
            { text: 'Ndiyo, ninasoma Kiswahili.', en: 'Yes, I study Swahili.' },
          ],
        },
      ],
      audio: {
        text: 'Juma: Unasoma Kiswahili? Asha: Samahani, sielewi. Tafadhali, sema tena polepole. Juma: Unasoma Kiswahili? Asha: Ndiyo, ninasoma Kiswahili. Na wewe? Juma: Ndiyo, ninasoma Kiswahili.',
        translation:
          'Juma: Do you study Swahili? Asha: Sorry, I do not understand. Please say it again slowly. Juma: Do you study Swahili? Asha: Yes, I study Swahili. And you? Juma: Yes, I study Swahili.',
      },
      exercises: [
        {
          id: 'unit-6-listening-reason',
          type: 'choice',
          prompt: 'Why does Asha ask Juma to repeat?',
          options: [
            'She does not understand.',
            'She wants to buy tea.',
            'She is asking the price.',
            'She is saying goodbye.',
          ],
          answer: 'She does not understand.',
          explanation: 'Asha says “Sielewi”: “I do not understand.”',
        },
        {
          id: 'unit-6-listening-repeat',
          type: 'boolean',
          prompt: 'Asha asks Juma to speak slowly.',
          answer: true,
          explanation: 'Polepole means slowly; she asks him to say it again slowly.',
        },
        {
          id: 'unit-6-listening-answer',
          type: 'choice',
          prompt: 'After Juma repeats, what does Asha say?',
          options: [
            'She studies Swahili.',
            'She does not study Swahili.',
            'She lives in Tanga.',
            'She does not know.',
          ],
          answer: 'She studies Swahili.',
          explanation: 'She says “Ndiyo, ninasoma Kiswahili.”',
        },
      ],
    },
    {
      id: 'unit-6-speaking-conversation',
      title: 'Practise a conversation',
      skill: 'Speaking',
      duration: 12,
      intro:
        'Practise aloud with a partner or play both parts. Your speech is not automatically graded.',
      explanation: [
        {
          heading: 'Ask and answer',
          body: 'Ask whether someone studies Swahili. Answer yes or no for yourself, and return the question with Na wewe?',
          examples: [
            { text: 'Unasoma Kiswahili?', en: 'Do you study Swahili?' },
            {
              text: 'Hapana, sisomi Kiswahili. Na wewe?',
              en: 'No, I do not study Swahili. And you?',
            },
          ],
        },
        {
          heading: 'Ask for help',
          body: 'Practise asking someone to repeat slowly. You can also say you do not know an answer.',
          examples: [
            {
              text: 'Samahani, sielewi. Tafadhali, sema tena polepole.',
              en: 'Sorry, I do not understand. Please say it again slowly.',
            },
            { text: 'Sijui.', en: 'I do not know.' },
          ],
        },
      ],
      exercises: [
        {
          id: 'unit-6-speaking-forms',
          type: 'continue',
          prompt:
            'Say the six present forms of kusoma for I, you singular, he or she, we, you plural, and they.',
        },
        {
          id: 'unit-6-speaking-answer',
          type: 'continue',
          prompt:
            'Ask and answer “Unasoma Kiswahili?” once with ndiyo and once with hapana. Return the question with “Na wewe?”',
        },
        {
          id: 'unit-6-speaking-repair',
          type: 'continue',
          prompt:
            'Role-play not understanding a question. Ask the other person to repeat slowly, then answer the repeated question.',
        },
      ],
    },
    {
      id: 'unit-6-writing-people',
      title: 'Write about people',
      skill: 'Writing',
      duration: 10,
      intro: 'Write on paper or in your notes; your answers are not automatically graded.',
      explanation: [
        {
          heading: 'Build your sentences',
          body: 'Choose a person and match the verb prefix. Use the examples as models; you can invent details.',
          examples: [
            {
              text: 'Mimi ninasoma Kiswahili. Sisi tunapumzika nyumbani.',
              en: 'I study Swahili. We rest at home.',
            },
            { text: 'Yeye hasomi leo.', en: 'He or she is not studying today.' },
          ],
        },
      ],
      exercises: [
        {
          id: 'unit-6-writing-positive',
          type: 'continue',
          prompt:
            'Write three sentences about yourself, another person, and a group using different present-tense subject prefixes.',
        },
        {
          id: 'unit-6-writing-negative',
          type: 'continue',
          prompt:
            'Write a yes-or-no question using kusoma, then write a negative answer using sisomi.',
        },
      ],
    },
  ],
  summary: {
    title: 'Review: building conversations',
    points: [
      'Ninasoma, unasoma, anasoma, tunasoma, mnasoma, and wanasoma mean I, you singular, he or she, we, you plural, and they study.',
      'Present -na- can describe an action now or a routine. A separate pronoun such as mimi or wao is optional.',
      'The present negatives of kusoma are sisomi, husomi, hasomi, hatusomi, hamsomi, and hawasomi.',
      'Ndiyo means yes, hapana means no, sijui means I do not know, and sielewi means I do not understand.',
      '“Tafadhali, sema tena polepole” asks one person to say it again slowly.',
    ],
  },
  exam: {
    id: 'unit-6-exam',
    title: 'Unit 6 review',
    exercises: [
      {
        id: 'unit-6-exam-we',
        type: 'choice',
        prompt: 'Which sentence means “We study Swahili”?',
        options: [
          'Tunasoma Kiswahili.',
          'Wanasoma Kiswahili.',
          'Mnasoma Kiswahili.',
          'Anasoma Kiswahili.',
        ],
        answer: 'Tunasoma Kiswahili.',
        explanation: 'Tuna- marks we in the present.',
      },
      {
        id: 'unit-6-exam-you-plural',
        type: 'boolean',
        prompt: '“Mnasoma?” asks a group “Are you studying?”',
        answer: true,
        explanation: 'Mna- is the present prefix for you plural.',
      },
      {
        id: 'unit-6-exam-negative',
        type: 'text',
        prompt: 'Complete “Hapana, ___ Kiswahili” to say “No, I do not study Swahili.”',
        answer: ['sisomi'],
        explanation: 'Sisomi is the first-person present negative of kusoma.',
      },
      {
        id: 'unit-6-exam-they-negative',
        type: 'choice',
        prompt: 'What does “Hawasomi leo” mean?',
        options: [
          'They are not studying today.',
          'We are not studying today.',
          'They are studying today.',
          'He is studying today.',
        ],
        answer: 'They are not studying today.',
        explanation: 'Hawasomi is the present negative for they; leo means today.',
      },
      {
        id: 'unit-6-exam-help',
        type: 'choice',
        prompt: 'How can you ask someone to repeat slowly?',
        options: [
          'Tafadhali, sema tena polepole.',
          'Ninasoma Kiswahili.',
          'Duka liko wapi?',
          'Naomba maji.',
        ],
        answer: 'Tafadhali, sema tena polepole.',
        explanation: 'This asks one person politely to say it again slowly.',
      },
      {
        id: 'unit-6-exam-understand',
        type: 'boolean',
        prompt: '“Sielewi” means “I understand.”',
        answer: false,
        explanation: 'Sielewi means “I do not understand.”',
      },
    ],
  },
};
