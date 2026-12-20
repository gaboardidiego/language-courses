export const unit1 = {
  id: 'unit-1',
  title: 'First meetings',
  subtitle: 'Greetings, courtesy, names and origins',
  overview:
    'Start a friendly conversation in Swahili: greet someone, use polite expressions, share your name and say where you come from.',
  lessons: [
    {
      id: 'unit-1-greetings-vocabulary',
      title: 'Greetings and courtesy',
      skill: 'Vocabulary',
      duration: 12,
      intro: 'Learn a few useful expressions for greeting people, being polite and saying goodbye.',
      explanation: [
        {
          heading: 'Say hello and ask how someone is',
          body: 'Habari? is a common, neutral greeting. It literally asks for news, but often means “How are you?” A simple reply is Nzuri, asante: “Fine, thank you.” Habari za asubuhi? is a morning greeting; Nzuri is a suitable reply to it too.',
          examples: [
            { text: 'Habari?', en: 'How are you?' },
            { text: 'Nzuri, asante.', en: 'Fine, thank you.' },
            { text: 'Habari za asubuhi?', en: 'How is your morning?' },
            { text: 'Nzuri.', en: 'Fine.' },
          ],
        },
        {
          heading: 'Show respect',
          body: 'Shikamoo is a respectful greeting used especially for an elder or someone deserving special respect. The person greeted replies Marahaba. Learn the two expressions as a pair.',
          examples: [
            { text: 'Shikamoo.', en: 'A respectful greeting to an elder.' },
            { text: 'Marahaba.', en: 'Response to Shikamoo.' },
          ],
        },
        {
          heading: 'Be polite and say goodbye',
          body: 'Use Samahani to get someone’s attention politely or to apologize. Tafadhali means “please.” After Asante or Asante sana, Karibu is a common reply. Karibu can also mean “welcome” when inviting someone in.',
          examples: [
            { text: 'Samahani.', en: 'Excuse me. / I’m sorry.' },
            { text: 'Tafadhali.', en: 'Please.' },
            { text: 'Asante sana.', en: 'Thank you very much.' },
            { text: 'Karibu.', en: 'You’re welcome. / Welcome.' },
            { text: 'Kwaheri.', en: 'Goodbye.' },
          ],
        },
      ],
      exercises: [
        {
          id: 'u1-vocab-habari',
          type: 'choice',
          prompt: 'Someone greets you with “Habari?” What is a suitable reply?',
          options: ['Nzuri, asante.', 'Unaitwa nani?', 'Kwaheri.', 'Shikamoo.'],
          answer: 'Nzuri, asante.',
          explanation: 'Nzuri, asante means “Fine, thank you” and is a common answer to Habari?',
        },
        {
          id: 'u1-vocab-shikamoo',
          type: 'boolean',
          prompt: 'Marahaba is a response to the respectful greeting Shikamoo.',
          answer: true,
          explanation:
            'A person greeted with Shikamoo responds Marahaba; the two expressions form a respectful greeting exchange.',
        },
        {
          id: 'u1-vocab-attention',
          type: 'choice',
          prompt: 'You want to get someone’s attention politely. What can you say?',
          options: ['Samahani.', 'Kwaheri.', 'Nzuri.', 'Marahaba.'],
          answer: 'Samahani.',
          explanation:
            'Samahani means “Excuse me” when you want someone’s attention; it can also mean “I’m sorry.”',
        },
        {
          id: 'u1-vocab-thanks',
          type: 'choice',
          prompt: 'A guest says “Asante sana.” How can you reply?',
          options: ['Karibu.', 'Tafadhali.', 'Habari?', 'Kwaheri.'],
          answer: 'Karibu.',
          explanation:
            'Karibu can mean “You’re welcome” in response to Asante sana, “Thank you very much.”',
        },
        {
          id: 'u1-vocab-please',
          type: 'choice',
          prompt: 'Which expression means “please”?',
          options: ['Tafadhali', 'Asante', 'Samahani', 'Kwaheri'],
          answer: 'Tafadhali',
          explanation: 'Tafadhali means “please” and can be used to make a request more polite.',
        },
        {
          id: 'u1-vocab-morning',
          type: 'text',
          prompt: 'Complete the morning greeting with one word: “Habari za ___?”',
          answer: ['asubuhi', 'Asubuhi', 'ASUBUHI', 'asubuhi?', 'Asubuhi?', 'ASUBUHI?'],
          explanation:
            'Asubuhi means “morning,” so Habari za asubuhi? asks how the morning is going.',
        },
      ],
    },
    {
      id: 'unit-1-introductions-reading',
      title: 'Read a first meeting',
      skill: 'Reading',
      duration: 15,
      intro: 'Read a short meeting and look for the questions and answers about names and origins.',
      explanation: [
        {
          heading: 'Ask and give a name',
          body: 'Unaitwa nani? asks one person their name. Naitwa means “I am called” or “My name is”; put your name after it. Ninaitwa is also correct, but this lesson uses the common shorter form Naitwa.',
          examples: [
            { text: 'Unaitwa nani?', en: 'What is your name?' },
            { text: 'Naitwa Amani.', en: 'My name is Amani.' },
            { text: 'Ninaitwa Amani.', en: 'My name is Amani.' },
          ],
        },
        {
          heading: 'Ask where someone is from',
          body: 'Unatoka wapi? means “Where are you from?” To answer, put the place after Ninatoka, “I come from.” The question words nani and wapi mean “who” and “where.”',
          examples: [
            { text: 'Unatoka wapi?', en: 'Where are you from?' },
            { text: 'nani', en: 'who' },
            { text: 'wapi', en: 'where' },
            { text: 'Ninatoka Kenya.', en: 'I come from Kenya.' },
            { text: 'Ninatoka Tanzania.', en: 'I come from Tanzania.' },
          ],
        },
        {
          heading: 'Read the conversation',
          body: 'Rehema and Amani meet in the morning. Read the Swahili first, then check the English. Habari yako? is another way to ask “How are you?”',
          examples: [
            {
              text: 'Rehema: Habari za asubuhi?\nAmani: Nzuri, asante. Habari yako?\nRehema: Nzuri, asante. Unaitwa nani?\nAmani: Naitwa Amani. Unaitwa nani?\nRehema: Naitwa Rehema. Unatoka wapi?\nAmani: Ninatoka Kenya. Unatoka wapi?\nRehema: Ninatoka Tanzania.\nAmani: Kwaheri!\nRehema: Kwaheri!',
              en: 'Rehema: How is your morning?\nAmani: Fine, thank you. How are you?\nRehema: Fine, thank you. What is your name?\nAmani: My name is Amani. What is your name?\nRehema: My name is Rehema. Where are you from?\nAmani: I come from Kenya. Where are you from?\nRehema: I come from Tanzania.\nAmani: Goodbye!\nRehema: Goodbye!',
            },
          ],
        },
      ],
      exercises: [
        {
          id: 'u1-reading-amani-origin',
          type: 'choice',
          prompt: 'In the conversation, where is Amani from?',
          options: ['Kenya', 'Tanzania', 'Uganda', 'The conversation does not say.'],
          answer: 'Kenya',
          explanation: 'Amani says “Ninatoka Kenya,” meaning “I come from Kenya.”',
        },
        {
          id: 'u1-reading-rehema-origin',
          type: 'boolean',
          prompt: 'Rehema says they come from Tanzania.',
          answer: true,
          explanation: 'Rehema answers “Ninatoka Tanzania,” so she comes from Tanzania.',
        },
        {
          id: 'u1-reading-name-question',
          type: 'choice',
          prompt: 'Which question asks someone’s name?',
          options: ['Unaitwa nani?', 'Unatoka wapi?', 'Habari?', 'Kwaheri?'],
          answer: 'Unaitwa nani?',
          explanation:
            'Unaitwa nani? literally asks who you are called and means “What is your name?”',
        },
        {
          id: 'u1-reading-give-name',
          type: 'choice',
          prompt: 'Which sentence means “My name is Amani”?',
          options: ['Naitwa Amani.', 'Ninatoka Kenya.', 'Unaitwa nani?', 'Unatoka wapi?'],
          answer: 'Naitwa Amani.',
          explanation:
            'Naitwa introduces the speaker’s name; Naitwa Amani means “My name is Amani.”',
        },
        {
          id: 'u1-reading-where',
          type: 'text',
          prompt: 'Complete the question “Where are you from?”: “Unatoka ___?”',
          answer: ['wapi', 'Wapi', 'WAPI', 'wapi?', 'Wapi?', 'WAPI?'],
          explanation: 'Wapi means “where”; Unatoka wapi? asks where someone comes from.',
        },
        {
          id: 'u1-reading-question-meaning',
          type: 'boolean',
          prompt: '“Unaitwa nani?” asks where a person comes from.',
          answer: false,
          explanation:
            'Unaitwa nani? asks for a name. To ask where a person comes from, use Unatoka wapi?',
        },
        {
          id: 'u1-reading-full-introduction',
          type: 'text',
          prompt: 'Write the complete sentence “My name is Amani” in Swahili, using Naitwa.',
          answer: ['Naitwa Amani'],
          explanation: 'Naitwa means “I am called”; Naitwa Amani means “My name is Amani.”',
        },
      ],
    },
    {
      id: 'unit-1-first-conversation-listening',
      title: 'Listen to a first conversation',
      skill: 'Listening',
      duration: 12,
      intro:
        'Listen to the short conversation if audio is available, or read the transcript. Notice the greeting, names and countries.',
      explanation: [
        {
          heading: 'What to listen for',
          body: 'Habari? starts the greeting, and Nzuri, asante is the reply. Naitwa introduces a name; Ninatoka introduces a place of origin. Listen for Kenya and Uganda.',
          examples: [
            { text: 'Naitwa Asha.', en: 'My name is Asha.' },
            { text: 'Ninatoka Uganda.', en: 'I come from Uganda.' },
          ],
        },
        {
          heading: 'Return a question',
          body: 'Na wewe? means “And you?” In this conversation Asha has just said where she comes from, so she is asking Baraka where he comes from.',
          examples: [
            { text: 'Na wewe?', en: 'And you?' },
            { text: 'Kwaheri!', en: 'Goodbye!' },
          ],
        },
      ],
      audio: {
        text: 'Asha: Habari?\nBaraka: Nzuri, asante. Habari yako?\nAsha: Nzuri, asante. Naitwa Asha. Unaitwa nani?\nBaraka: Naitwa Baraka. Unatoka wapi?\nAsha: Ninatoka Kenya. Na wewe?\nBaraka: Ninatoka Uganda.\nAsha: Kwaheri, Baraka!\nBaraka: Kwaheri, Asha!',
        translation:
          'Asha: How are you?\nBaraka: Fine, thank you. How are you?\nAsha: Fine, thank you. My name is Asha. What is your name?\nBaraka: My name is Baraka. Where are you from?\nAsha: I come from Kenya. And you?\nBaraka: I come from Uganda.\nAsha: Goodbye, Baraka!\nBaraka: Goodbye, Asha!',
      },
      exercises: [
        {
          id: 'u1-listening-greeting',
          type: 'choice',
          prompt: 'What greeting starts the conversation?',
          options: ['Habari?', 'Shikamoo.', 'Kwaheri!', 'Samahani.'],
          answer: 'Habari?',
          explanation: 'Asha opens with Habari?, a greeting that can mean “How are you?”',
        },
        {
          id: 'u1-listening-asha-origin',
          type: 'choice',
          prompt: 'Where does Asha say she comes from?',
          options: ['Kenya', 'Uganda', 'Tanzania', 'The conversation does not say.'],
          answer: 'Kenya',
          explanation: 'Asha says “Ninatoka Kenya,” which means “I come from Kenya.”',
        },
        {
          id: 'u1-listening-uganda',
          type: 'choice',
          prompt: 'Who says they come from Uganda?',
          options: ['Baraka', 'Asha', 'Both speakers', 'Neither speaker'],
          answer: 'Baraka',
          explanation: 'After Asha asks “Na wewe?”, Baraka says “Ninatoka Uganda.”',
        },
        {
          id: 'u1-listening-origin-question',
          type: 'boolean',
          prompt: 'Baraka asks Asha where she comes from.',
          answer: true,
          explanation: 'Baraka asks “Unatoka wapi?” and Asha answers that she comes from Kenya.',
        },
        {
          id: 'u1-listening-and-you',
          type: 'choice',
          prompt:
            'Asha says “Na wewe?” after giving her country. What is she asking Baraka in this context?',
          options: [
            'Where Baraka comes from.',
            'What his name is.',
            'Whether it is morning.',
            'Why he is leaving.',
          ],
          answer: 'Where Baraka comes from.',
          explanation:
            'Na wewe? means “And you?” Here it returns the question about where someone comes from.',
        },
        {
          id: 'u1-listening-farewell',
          type: 'text',
          prompt:
            'Asha and Baraka use the same one-word farewell. Complete it: “Kwa___!” Type the whole word.',
          answer: [
            'kwaheri',
            'Kwaheri',
            'KWAHERI',
            'kwaheri!',
            'Kwaheri!',
            'KWAHERI!',
            'kwaheri.',
            'Kwaheri.',
            'KWAHERI.',
          ],
          explanation: 'Both speakers say Kwaheri, the farewell meaning “Goodbye.”',
        },
      ],
    },
    {
      id: 'unit-1-first-meeting-speaking',
      title: 'Practise a first meeting',
      skill: 'Speaking',
      duration: 10,
      intro:
        'Speak aloud with a partner or play both parts yourself. This is offline practice, so your speech is not graded.',
      explanation: [
        {
          heading: 'Speak clearly',
          body: 'Swahili vowels are generally clear and steady. Stress usually falls on the next-to-last syllable: try ha-BA-ri, a-SAN-te and ka-RI-bu. Speak slowly first, then try the phrases at a comfortable pace.',
          examples: [
            { text: 'Habari? Nzuri, asante.', en: 'How are you? Fine, thank you.' },
            { text: 'Asante sana. Karibu.', en: 'Thank you very much. You’re welcome.' },
          ],
        },
        {
          heading: 'Build your own introduction',
          body: 'Replace the sample name and country with your own. For an elder or someone deserving special respect, practise the greeting Shikamoo and the response Marahaba.',
          examples: [
            { text: 'Unaitwa nani? Naitwa Amani.', en: 'What is your name? My name is Amani.' },
            { text: 'Unatoka wapi? Ninatoka Kenya.', en: 'Where are you from? I come from Kenya.' },
            { text: 'Shikamoo. Marahaba.', en: 'Respectful greeting. Response to that greeting.' },
          ],
        },
      ],
      exercises: [
        {
          id: 'u1-speaking-greetings',
          type: 'continue',
          prompt:
            'Say “Habari?” aloud and answer “Nzuri, asante.” Then practise both parts of the respectful exchange “Shikamoo” / “Marahaba.” Continue when you have tried them.',
        },
        {
          id: 'u1-speaking-introduction',
          type: 'continue',
          prompt:
            'Ask “Unaitwa nani?” and answer with Naitwa and your name. Ask “Unatoka wapi?” and answer with Ninatoka and your place of origin. Practise with a partner or take both roles, then continue.',
        },
        {
          id: 'u1-speaking-courtesy',
          type: 'continue',
          prompt:
            'Imagine getting someone’s attention: say “Samahani.” Imagine they help you: say “Asante sana” and practise their reply, “Karibu.” Finish with “Kwaheri,” then continue.',
        },
      ],
    },
  ],
  summary: {
    title: 'Unit 1 review',
    points: [
      'Habari? asks “How are you?” A common answer is Nzuri, asante: “Fine, thank you.” Habari za asubuhi? is a morning greeting.',
      'Shikamoo is a respectful greeting, especially to an elder; the reply is Marahaba.',
      'Samahani means “Excuse me” or “I’m sorry”; tafadhali means “please.”',
      'Asante sana means “Thank you very much.” Karibu can mean “You’re welcome” or “Welcome.” Kwaheri means “Goodbye.”',
      'Unaitwa nani? asks for a name. Naitwa followed by a name means “My name is …”',
      'Unatoka wapi? asks where someone is from. Ninatoka followed by a place means “I come from …” Na wewe? means “And you?”',
    ],
  },
  exam: {
    id: 'unit-1-exam',
    title: 'Unit 1 check',
    exercises: [
      {
        id: 'u1-exam-greeting',
        type: 'choice',
        prompt: 'What is a suitable reply to “Habari?”',
        options: ['Nzuri, asante.', 'Unatoka wapi?', 'Tafadhali.', 'Kwaheri.'],
        answer: 'Nzuri, asante.',
        explanation: 'Nzuri, asante means “Fine, thank you” and answers the greeting Habari?',
      },
      {
        id: 'u1-exam-morning',
        type: 'text',
        prompt: 'Complete the morning greeting: “Habari za ___?”',
        answer: ['asubuhi', 'Asubuhi', 'ASUBUHI', 'asubuhi?', 'Asubuhi?', 'ASUBUHI?'],
        explanation: 'Asubuhi means “morning”; Habari za asubuhi? is a morning greeting.',
      },
      {
        id: 'u1-exam-respect',
        type: 'boolean',
        prompt: 'Marahaba is an appropriate response to Shikamoo.',
        answer: true,
        explanation: 'Shikamoo is a respectful greeting, and Marahaba is its response.',
      },
      {
        id: 'u1-exam-excuse',
        type: 'choice',
        prompt: 'How can you politely say “Excuse me”?',
        options: ['Samahani.', 'Asante sana.', 'Nzuri.', 'Kwaheri.'],
        answer: 'Samahani.',
        explanation:
          'Samahani can mean “Excuse me” when getting someone’s attention or “I’m sorry” as an apology.',
      },
      {
        id: 'u1-exam-thanks',
        type: 'choice',
        prompt: 'Someone says “Asante sana.” Which reply means “You’re welcome”?',
        options: ['Karibu.', 'Tafadhali.', 'Shikamoo.', 'Unaitwa nani?'],
        answer: 'Karibu.',
        explanation:
          'Karibu is a common response to thanks; it can also mean “Welcome” to a guest.',
      },
      {
        id: 'u1-exam-please',
        type: 'choice',
        prompt: 'Which word means “please”?',
        options: ['Tafadhali', 'Asante', 'Kwaheri', 'Marahaba'],
        answer: 'Tafadhali',
        explanation: 'Tafadhali means “please” and is useful when making a request.',
      },
      {
        id: 'u1-exam-name-question',
        type: 'choice',
        prompt: 'What does “Unaitwa nani?” ask?',
        options: [
          'What is your name?',
          'Where are you from?',
          'How is your morning?',
          'Are you leaving?',
        ],
        answer: 'What is your name?',
        explanation:
          'Unaitwa nani? asks for the other person’s name; a reply can start with Naitwa.',
      },
      {
        id: 'u1-exam-name-answer',
        type: 'choice',
        prompt: 'A person named Amani answers “Unaitwa nani?” What can they say?',
        options: ['Naitwa Amani.', 'Ninatoka Kenya.', 'Unatoka wapi?', 'Habari za asubuhi?'],
        answer: 'Naitwa Amani.',
        explanation: 'Naitwa Amani means “My name is Amani”; Naitwa introduces the speaker’s name.',
      },
      {
        id: 'u1-exam-where',
        type: 'text',
        prompt: 'Complete “Where are you from?”: “Unatoka ___?”',
        answer: ['wapi', 'Wapi', 'WAPI', 'wapi?', 'Wapi?', 'WAPI?'],
        explanation: 'Wapi means “where,” so Unatoka wapi? asks where someone is from.',
      },
      {
        id: 'u1-exam-origin',
        type: 'boolean',
        prompt: '“Ninatoka Tanzania” means “I come from Tanzania.”',
        answer: true,
        explanation: 'Ninatoka means “I come from”; Tanzania names the place of origin.',
      },
      {
        id: 'u1-exam-return-question',
        type: 'choice',
        prompt: 'You have just said where you are from. How can you ask “And you?”',
        options: ['Na wewe?', 'Unaitwa nani?', 'Asante sana.', 'Marahaba.'],
        answer: 'Na wewe?',
        explanation: 'Na wewe? means “And you?” and can return a question about someone’s origin.',
      },
      {
        id: 'u1-exam-goodbye',
        type: 'choice',
        prompt: 'Which expression can you use to say goodbye?',
        options: ['Kwaheri.', 'Karibu.', 'Samahani.', 'Habari?'],
        answer: 'Kwaheri.',
        explanation: 'Kwaheri means “Goodbye” and is used when parting.',
      },
    ],
  },
};
