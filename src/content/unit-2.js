export const unit2 = {
  id: 'unit-2',
  title: 'Numbers, Family, and Home',
  subtitle: 'Count, share your age, and talk about people and places',
  overview:
    'Learn to count from zero to twenty, ask and give an age, name family members, and say where someone lives. Read and listen to short introductions, then write your own.',
  lessons: [
    {
      id: 'unit-2-vocabulary',
      title: 'Numbers and people',
      skill: 'Vocabulary',
      duration: 20,
      intro:
        'Start with counting words, a few family words, and useful questions about age and home.',
      explanation: [
        {
          heading: 'Count from 0 to 10',
          body: 'When counting on their own, the numbers are: 0 sufuri, 1 moja, 2 mbili, 3 tatu, 4 nne, 5 tano, 6 sita, 7 saba, 8 nane, 9 tisa, and 10 kumi.',
          examples: [
            { text: 'sufuri, moja, mbili', en: 'zero, one, two' },
            { text: 'nane, tisa, kumi', en: 'eight, nine, ten' },
          ],
        },
        {
          heading: 'Count from 11 to 20',
          body: 'For 11–19, join kumi (ten) to the next counting word with na (and): 11 kumi na moja, 12 kumi na mbili, 13 kumi na tatu, 14 kumi na nne, 15 kumi na tano, 16 kumi na sita, 17 kumi na saba, 18 kumi na nane, 19 kumi na tisa. Twenty is ishirini.',
          examples: [
            { text: 'kumi na nne', en: 'fourteen' },
            { text: 'ishirini', en: 'twenty' },
          ],
        },
        {
          heading: 'Family and friends',
          body: 'Familia means family. Mama is mother, baba is father, kaka is brother, dada is sister, mtoto is child, and rafiki is friend. Yangu means “my” in the examples below.',
          examples: [
            { text: 'mama yangu', en: 'my mother' },
            { text: 'kaka yangu', en: 'my brother' },
            { text: 'dada yangu', en: 'my sister' },
            { text: 'rafiki yangu', en: 'my friend' },
          ],
        },
        {
          heading: 'Ask and give an age',
          body: 'Una miaka mingapi? asks “How old are you?” Literally, it asks how many years you have. Nina means “I have,” una means “you have,” and ana means “he or she has.” Miaka means years. For example, Nina miaka kumi na saba means “I am seventeen years old.”',
          examples: [
            { text: 'Una miaka mingapi?', en: 'How old are you?' },
            { text: 'Nina miaka kumi na saba.', en: 'I am seventeen years old.' },
            { text: 'Ana miaka ishirini.', en: 'He or she is twenty years old.' },
          ],
        },
        {
          heading: 'Numbers with years',
          body: 'A number can change form when it describes a noun. With miaka (years), 2–5 are miwili, mitatu, minne, mitano, and 8 is minane. The same change appears at the end of a teen number: 12 years is miaka kumi na miwili and 18 years is miaka kumi na minane. Eleven years is miaka kumi na mmoja. For exactly one year, use the singular mwaka mmoja. The other numbers through 20 keep their counting forms.',
          examples: [
            { text: 'miaka miwili', en: 'two years' },
            { text: 'miaka minane', en: 'eight years' },
            { text: 'miaka kumi na minane', en: 'eighteen years' },
            { text: 'mwaka mmoja', en: 'one year' },
          ],
        },
        {
          heading: 'Ask where someone lives',
          body: 'Unaishi wapi? means “Where do you live?” Ninaishi means “I live,” while anaishi means “he or she lives.” Add a place name after the verb.',
          examples: [
            { text: 'Unaishi wapi?', en: 'Where do you live?' },
            { text: 'Ninaishi Tanga.', en: 'I live in Tanga.' },
            { text: 'Anaishi Dodoma.', en: 'He or she lives in Dodoma.' },
          ],
        },
      ],
      exercises: [
        {
          id: 'unit-2-vocab-zero',
          type: 'choice',
          prompt: 'Which counting word means zero?',
          options: ['sufuri', 'saba', 'sita', 'ishirini'],
          answer: 'sufuri',
          explanation: 'Sufuri means zero; saba is seven, sita is six, and ishirini is twenty.',
        },
        {
          id: 'unit-2-vocab-fourteen',
          type: 'choice',
          prompt: 'How do you say 14 when counting?',
          options: ['kumi na nne', 'kumi na nane', 'kumi na tano', 'ishirini'],
          answer: 'kumi na nne',
          explanation: 'Kumi na nne is ten and four: fourteen. Nane is eight, not four.',
        },
        {
          id: 'unit-2-vocab-twelve',
          type: 'text',
          prompt: 'Type the Swahili counting words for 12, without a sentence.',
          answer: [
            'kumi na mbili',
            'Kumi na mbili',
            'KUMI NA MBILI',
            'kumi na mbili.',
            'Kumi na mbili.',
            'KUMI NA MBILI.',
          ],
          explanation: 'Kumi na mbili combines ten (kumi) and two (mbili) to make twelve.',
        },
        {
          id: 'unit-2-vocab-eighteen-years',
          type: 'choice',
          prompt: 'Choose the careful form for “I am eighteen years old.”',
          options: [
            'Nina miaka kumi na minane.',
            'Nina miaka kumi na sita.',
            'Nina miaka ishirini.',
            'Nina miaka kumi na miwili.',
          ],
          answer: 'Nina miaka kumi na minane.',
          explanation:
            'Nina miaka means “I am … years old.” After miaka, the eight part takes the form minane, so kumi na minane is eighteen years.',
        },
        {
          id: 'unit-2-vocab-sister',
          type: 'choice',
          prompt: 'What does dada yangu mean?',
          options: ['my sister', 'my brother', 'my mother', 'my friend'],
          answer: 'my sister',
          explanation: 'Dada means sister, and yangu means my here: dada yangu is “my sister.”',
        },
        {
          id: 'unit-2-vocab-live',
          type: 'boolean',
          prompt: '“Unaishi wapi?” asks where you live.',
          answer: true,
          explanation: 'Unaishi means “you live” and wapi asks “where?”',
        },
      ],
    },
    {
      id: 'unit-2-reading',
      title: 'Meet Amina and her family',
      skill: 'Reading',
      duration: 18,
      intro:
        'Read Amina’s short introduction. Notice which details belong to Amina, her brother, and her friend.',
      explanation: [
        {
          heading: 'Read the introduction',
          body: 'Read the Swahili first. Then use the English translation to check your understanding.',
          examples: [
            {
              text: 'Habari! Mimi ni Amina. Nina miaka kumi na saba. Ninaishi Arusha. Nina kaka mmoja. Jina lake ni Juma. Ana miaka ishirini na anaishi Dodoma. Rafiki yangu anaitwa Neema. Anaishi Arusha.',
              en: 'Hello! I am Amina. I am seventeen years old. I live in Arusha. I have one brother. His name is Juma. He is twenty years old and lives in Dodoma. My friend is called Neema. She lives in Arusha.',
            },
          ],
        },
        {
          heading: 'Follow the people',
          body: 'Mimi ni means “I am” when introducing yourself. Nina kaka mmoja means “I have one brother”; mmoja is the form for one person here. Jina lake ni means “his or her name is,” and anaitwa means “he or she is called.” In this passage, the sentences after Juma refer to Juma; the last sentence refers to Neema.',
          examples: [
            { text: 'Mimi ni Amina.', en: 'I am Amina.' },
            { text: 'Nina kaka mmoja.', en: 'I have one brother.' },
            { text: 'Jina lake ni Juma.', en: 'His name is Juma.' },
            { text: 'Rafiki yangu anaitwa Neema.', en: 'My friend is called Neema.' },
          ],
        },
        {
          heading: 'Notice who lives where',
          body: 'Ninaishi describes where the speaker lives. Anaishi describes where another person lives. Na can join details and means “and” in the sentence about Juma.',
          examples: [
            { text: 'Ninaishi Arusha.', en: 'I live in Arusha.' },
            {
              text: 'Ana miaka ishirini na anaishi Dodoma.',
              en: 'He is twenty years old and lives in Dodoma.',
            },
          ],
        },
      ],
      exercises: [
        {
          id: 'unit-2-reading-amina-age',
          type: 'choice',
          prompt: 'How old is Amina?',
          options: ['17', '16', '19', '20'],
          answer: '17',
          explanation: 'Amina says “Nina miaka kumi na saba”: she is seventeen.',
        },
        {
          id: 'unit-2-reading-juma-age',
          type: 'text',
          prompt: 'How old is Juma? Type his age in digits.',
          answer: ['20'],
          explanation: 'After introducing Juma, Amina says “Ana miaka ishirini”: he is twenty.',
        },
        {
          id: 'unit-2-reading-juma-home',
          type: 'choice',
          prompt: 'Where does Juma live?',
          options: ['Dodoma', 'Arusha', 'Tanga', 'Mwanza'],
          answer: 'Dodoma',
          explanation: 'The sentence about Juma says “anaishi Dodoma”: he lives in Dodoma.',
        },
        {
          id: 'unit-2-reading-neema',
          type: 'boolean',
          prompt: 'In the passage, Neema is Amina’s sister.',
          answer: false,
          explanation: 'Amina calls Neema “rafiki yangu,” meaning “my friend,” not her sister.',
        },
        {
          id: 'unit-2-reading-brother',
          type: 'choice',
          prompt: 'What does “Nina kaka mmoja” mean?',
          options: [
            'I have one brother.',
            'I have one sister.',
            'My brother is twenty.',
            'My friend lives here.',
          ],
          answer: 'I have one brother.',
          explanation:
            'Nina means “I have,” kaka is “brother,” and mmoja is “one” for this person.',
        },
        {
          id: 'unit-2-reading-amina-home',
          type: 'text',
          prompt: 'In which city does Amina live? Type the city name.',
          answer: ['Arusha', 'arusha', 'ARUSHA', 'Arusha.', 'arusha.', 'ARUSHA.'],
          explanation: 'Amina says “Ninaishi Arusha,” so her home city is Arusha.',
        },
      ],
    },
    {
      id: 'unit-2-listening',
      title: 'Listen for age and home',
      skill: 'Listening',
      duration: 18,
      intro:
        'Listen to or read aloud the dialogue. First follow the two speakers, then listen again for ages, places, and the person Musa introduces. The transcript is here whenever you need it.',
      explanation: [
        {
          heading: 'Listen for the question',
          body: 'Unaishi wapi? asks where someone lives. Una miaka mingapi? asks their age. The answer often begins with ninaishi or nina, respectively.',
          examples: [
            { text: 'Unaishi wapi? Ninaishi Tanga.', en: 'Where do you live? I live in Tanga.' },
            {
              text: 'Una miaka mingapi? Nina miaka kumi na tisa.',
              en: 'How old are you? I am nineteen.',
            },
          ],
        },
        {
          heading: 'Listen for a person',
          body: 'Huyu ni nani? means “Who is this?” Huyu ni dada yangu means “This is my sister.” Wewe je? returns a question: “And you?” Anaishi then tells you where the person just introduced lives.',
          examples: [
            { text: 'Huyu ni nani?', en: 'Who is this?' },
            { text: 'Huyu ni dada yangu.', en: 'This is my sister.' },
          ],
        },
      ],
      audio: {
        text: 'Asha: Habari, Musa. Unaishi wapi?\nMusa: Ninaishi Mwanza. Unaishi wapi, Asha?\nAsha: Ninaishi Tanga.\nMusa: Una miaka mingapi?\nAsha: Nina miaka kumi na tisa. Wewe je?\nMusa: Nina miaka kumi na sita.\nAsha: Huyu ni nani?\nMusa: Huyu ni dada yangu, Rehema. Anaishi Mwanza.',
        translation:
          'Asha: Hello, Musa. Where do you live?\nMusa: I live in Mwanza. Where do you live, Asha?\nAsha: I live in Tanga.\nMusa: How old are you?\nAsha: I am nineteen years old. And you?\nMusa: I am sixteen years old.\nAsha: Who is this?\nMusa: This is my sister, Rehema. She lives in Mwanza.',
      },
      exercises: [
        {
          id: 'unit-2-listening-asha-home',
          type: 'choice',
          prompt: 'Where does Asha say she lives?',
          options: ['Tanga', 'Mwanza', 'Dodoma', 'Arusha'],
          answer: 'Tanga',
          explanation: 'Asha answers “Ninaishi Tanga”: she lives in Tanga.',
        },
        {
          id: 'unit-2-listening-musa-age',
          type: 'text',
          prompt: 'How old is Musa? Type his age in digits.',
          answer: ['16'],
          explanation: 'Musa says “Nina miaka kumi na sita,” meaning he is sixteen.',
        },
        {
          id: 'unit-2-listening-rehema',
          type: 'boolean',
          prompt: 'Rehema is Musa’s sister.',
          answer: true,
          explanation: 'Musa introduces Rehema as “dada yangu,” his sister.',
        },
        {
          id: 'unit-2-listening-rehema-home',
          type: 'choice',
          prompt: 'Where does Rehema live?',
          options: ['Mwanza', 'Tanga', 'Arusha', 'Dodoma'],
          answer: 'Mwanza',
          explanation: 'After introducing Rehema, Musa says “Anaishi Mwanza”: she lives in Mwanza.',
        },
        {
          id: 'unit-2-listening-asha-age',
          type: 'choice',
          prompt: 'How old is Asha?',
          options: ['19', '16', '17', '20'],
          answer: '19',
          explanation: 'Asha says “Nina miaka kumi na tisa,” which means she is nineteen.',
        },
        {
          id: 'unit-2-listening-question',
          type: 'choice',
          prompt: 'What does Musa ask when he says “Una miaka mingapi?”',
          options: ['How old are you?', 'Where do you live?', 'Who is this?', 'What is your name?'],
          answer: 'How old are you?',
          explanation: 'Una miaka mingapi? asks how many years someone has: “How old are you?”',
        },
      ],
    },
    {
      id: 'unit-2-writing',
      title: 'Write an introduction',
      skill: 'Writing',
      duration: 20,
      intro:
        'Practise on paper or in your own notes. You may invent every detail; these activities are for offline practice and are not graded.',
      explanation: [
        {
          heading: 'Build a short introduction',
          body: 'Give a name with Mimi ni, an age with Nina miaka, and a place with Ninaishi. Use the year forms from the vocabulary lesson, including minane rather than the bare counting form nane after miaka.',
          examples: [
            {
              text: 'Mimi ni Hamisi. Nina miaka kumi na saba. Ninaishi Morogoro.',
              en: 'I am Hamisi. I am seventeen years old. I live in Morogoro.',
            },
            {
              text: 'Mimi ni Saida. Nina miaka kumi na minane. Ninaishi Tanga.',
              en: 'I am Saida. I am eighteen years old. I live in Tanga.',
            },
          ],
        },
        {
          heading: 'Add another person',
          body: 'Nina dada mmoja means “I have one sister.” Name her with Dada yangu anaitwa …, then use ana for her age and anaishi for her home. You can use kaka yangu in the same pattern for a brother.',
          examples: [
            {
              text: 'Nina dada mmoja. Dada yangu anaitwa Saida. Ana miaka kumi na tisa. Anaishi Tanga.',
              en: 'I have one sister. My sister is called Saida. She is nineteen years old. She lives in Tanga.',
            },
          ],
        },
        {
          heading: 'Write a question and answer',
          body: 'Practise matching a question to an answer. Una asks about the person addressed; nina gives your own answer. For one year use Nina mwaka mmoja, not Nina miaka mmoja.',
          examples: [
            {
              text: 'Una miaka mingapi? Nina miaka ishirini.',
              en: 'How old are you? I am twenty.',
            },
            { text: 'Unaishi wapi? Ninaishi Arusha.', en: 'Where do you live? I live in Arusha.' },
          ],
        },
      ],
      exercises: [
        {
          id: 'unit-2-writing-profile',
          type: 'continue',
          prompt:
            'Offline: Invent a person and write three Swahili sentences in their voice, giving their name, age, and home. Check your age words against the vocabulary lesson. Read your introduction aloud, then continue.',
        },
        {
          id: 'unit-2-writing-family',
          type: 'continue',
          prompt:
            'Offline: Add a brother, sister, or friend to your introduction. Give the person a name and a home; add their age if you like. Check that you use ana or anaishi for that person, then continue.',
        },
        {
          id: 'unit-2-writing-dialogue',
          type: 'continue',
          prompt:
            'Offline: Write a short exchange in which one person asks another’s age and where they live. Write both answers in Swahili. Compare your questions with the examples above, then continue.',
        },
      ],
    },
  ],
  summary: {
    title: 'Unit 2 review',
    points: [
      'Counting: sufuri is 0; moja through tisa are 1–9; kumi is 10; kumi na moja through kumi na tisa are 11–19; ishirini is 20.',
      'Una miaka mingapi? asks “How old are you?” Nina miaka kumi na saba means “I am seventeen years old”; ana gives another person’s age.',
      'Numbers can change after miaka: miwili, mitatu, minne, mitano, and minane are used for 2, 3, 4, 5, and 8 years, including at the end of teen numbers. One year is mwaka mmoja; eleven years is miaka kumi na mmoja.',
      'Mama is mother, baba is father, kaka is brother, dada is sister, mtoto is child, and rafiki is friend. Dada yangu means “my sister.”',
      'Unaishi wapi? asks “Where do you live?” Ninaishi Tanga means “I live in Tanga”; anaishi tells where another person lives.',
      'Use Mimi ni … to introduce yourself and anaitwa … to say what another person is called.',
    ],
  },
  exam: {
    id: 'unit-2-exam',
    title: 'Unit 2 check',
    exercises: [
      {
        id: 'unit-2-exam-zero',
        type: 'choice',
        prompt: 'Which word means zero?',
        options: ['sufuri', 'saba', 'sita', 'kumi'],
        answer: 'sufuri',
        explanation: 'Sufuri is the counting word for zero.',
      },
      {
        id: 'unit-2-exam-twelve',
        type: 'text',
        prompt: 'Type the Swahili counting words for 12, without a sentence.',
        answer: [
          'kumi na mbili',
          'Kumi na mbili',
          'KUMI NA MBILI',
          'kumi na mbili.',
          'Kumi na mbili.',
          'KUMI NA MBILI.',
        ],
        explanation: 'Kumi na mbili means ten and two, or twelve.',
      },
      {
        id: 'unit-2-exam-twenty',
        type: 'choice',
        prompt: 'What number is ishirini?',
        options: ['20', '10', '19', '0'],
        answer: '20',
        explanation: 'Ishirini is twenty; kumi is ten.',
      },
      {
        id: 'unit-2-exam-age-question',
        type: 'choice',
        prompt: 'Which question asks “How old are you?”',
        options: ['Una miaka mingapi?', 'Unaishi wapi?', 'Huyu ni nani?', 'Nina miaka ishirini.'],
        answer: 'Una miaka mingapi?',
        explanation: 'Una miaka mingapi? asks how many years you have, or how old you are.',
      },
      {
        id: 'unit-2-exam-age-form',
        type: 'choice',
        prompt: 'Choose the careful Swahili for “I am eighteen years old.”',
        options: [
          'Nina miaka kumi na minane.',
          'Nina miaka kumi na sita.',
          'Nina miaka kumi na tisa.',
          'Nina miaka ishirini.',
        ],
        answer: 'Nina miaka kumi na minane.',
        explanation:
          'With miaka, the eight part becomes minane: miaka kumi na minane is eighteen years.',
      },
      {
        id: 'unit-2-exam-sister',
        type: 'text',
        prompt: 'Type the Swahili for “my sister,” without a sentence.',
        answer: [
          'dada yangu',
          'Dada yangu',
          'DADA YANGU',
          'dada yangu.',
          'Dada yangu.',
          'DADA YANGU.',
        ],
        explanation: 'Dada means sister and yangu means my here: dada yangu.',
      },
      {
        id: 'unit-2-exam-home-question',
        type: 'choice',
        prompt: 'How do you ask someone where they live?',
        options: ['Unaishi wapi?', 'Una miaka mingapi?', 'Huyu ni nani?', 'Ninaishi Tanga.'],
        answer: 'Unaishi wapi?',
        explanation:
          'Unaishi wapi? means “Where do you live?” Ninaishi Tanga is an answer, not a question.',
      },
      {
        id: 'unit-2-exam-origin',
        type: 'boolean',
        prompt: '“Ninaishi Mombasa” means “I am from Mombasa.”',
        answer: false,
        explanation:
          'Ninaishi Mombasa means “I live in Mombasa”; it does not say where the speaker is from.',
      },
      {
        id: 'unit-2-exam-reading',
        type: 'choice',
        prompt:
          'Read: “Mimi ni Zuri. Nina miaka kumi na sita. Dada yangu anaitwa Pendo. Anaishi Dodoma.” Where does Pendo live?',
        options: ['Dodoma', 'Tanga', 'Arusha', 'Mwanza'],
        answer: 'Dodoma',
        explanation: 'After naming Pendo, Zuri says “Anaishi Dodoma”: Pendo lives in Dodoma.',
      },
      {
        id: 'unit-2-exam-reading-age',
        type: 'choice',
        prompt:
          'Read: “Mimi ni Zuri. Nina miaka kumi na sita. Dada yangu anaitwa Pendo. Anaishi Dodoma.” How old is Zuri?',
        options: ['16', '17', '19', '20'],
        answer: '16',
        explanation: 'Zuri says “Nina miaka kumi na sita,” so Zuri is sixteen.',
      },
    ],
  },
};
