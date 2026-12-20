export const italianUnit0 = {
  id: 'it-unit-0',
  title: 'Italian sounds and first encounters',
  subtitle: 'Read, listen and greet someone',
  overview:
    'Meet Italian vowels, spelling patterns and word stress while learning practical phrases for a first encounter.',
  lessons: [
    {
      id: 'it-unit-0-vocabulary',
      title: 'First words and clear vowels',
      skill: 'Vocabulary',
      duration: 12,
      intro: 'Start with greetings, polite phrases and the vowel letters you will see in them.',
      explanation: [
        {
          heading: 'Choose a greeting',
          body: 'Ciao is informal and can mean both hello and goodbye. Buongiorno is a polite greeting during the morning and daytime; buonasera is used from the late afternoon or evening. Arrivederci is a polite, generally useful goodbye.',
          examples: [
            { text: 'Ciao!', en: 'Hi! / Bye! (informal)' },
            { text: 'Buongiorno!', en: 'Good morning! / Good day!' },
            { text: 'Buonasera!', en: 'Good evening!' },
            { text: 'Arrivederci!', en: 'Goodbye!' },
          ],
        },
        {
          heading: 'Be polite',
          body: 'Use grazie to thank someone and prego as a common reply to thanks. Add per favore to a request. Mi scusi is a polite, formal way to get someone’s attention or say “excuse me.”',
          examples: [
            { text: 'Grazie.', en: 'Thank you.' },
            { text: 'Prego.', en: 'You’re welcome.' },
            { text: 'Per favore.', en: 'Please.' },
            { text: 'Mi scusi.', en: 'Excuse me. (formal)' },
          ],
        },
        {
          heading: 'Ask for help understanding',
          body: 'Non capisco means “I don’t understand.” Più lentamente, per favore asks someone to speak more slowly. Sì means “yes”; its written accent distinguishes it from si.',
          examples: [
            { text: 'Non capisco.', en: 'I don’t understand.' },
            { text: 'Più lentamente, per favore.', en: 'More slowly, please.' },
            { text: 'Sì.', en: 'Yes.' },
          ],
        },
        {
          heading: 'Five vowel letters',
          body: 'Italian uses the vowel letters a, e, i, o and u. Aim for clear, relatively steady vowels rather than adding an English-style glide. Italian e and o can each have different open and close qualities; pronunciation can vary by region.',
          examples: [
            { text: 'casa', en: 'house — a' },
            { text: 'gelato', en: 'ice cream — e' },
            { text: 'cinema', en: 'cinema — i' },
            { text: 'non', en: 'not — o' },
            { text: 'luna', en: 'moon — u' },
          ],
        },
      ],
      exercises: [
        {
          id: 'it-unit-0-vocab-greeting',
          type: 'choice',
          prompt: 'Which greeting is informal and can also mean goodbye?',
          options: ['Ciao', 'Buongiorno', 'Grazie', 'Prego'],
          answer: 'Ciao',
          explanation: 'Ciao is an informal hello or goodbye.',
        },
        {
          id: 'it-unit-0-vocab-reply',
          type: 'choice',
          prompt: 'Someone says “Grazie.” Which reply means “You’re welcome”?',
          options: ['Prego', 'Mi scusi', 'Non capisco', 'Buonasera'],
          answer: 'Prego',
          explanation: 'Prego is a common response to grazie.',
        },
        {
          id: 'it-unit-0-vocab-attention',
          type: 'choice',
          prompt: 'How can you politely get a stranger’s attention?',
          options: ['Mi scusi', 'Grazie', 'Arrivederci', 'Sì'],
          answer: 'Mi scusi',
          explanation: 'Mi scusi is a formal, polite “excuse me.”',
        },
        {
          id: 'it-unit-0-vocab-understand',
          type: 'text',
          prompt: 'Type the Italian for “I don’t understand.”',
          answer: ['non capisco', 'non capisco.'],
          explanation: 'Non capisco means “I don’t understand.”',
        },
        {
          id: 'it-unit-0-vocab-vowels',
          type: 'boolean',
          prompt:
            'Italian has five vowel letters, but e and o can each have more than one quality.',
          answer: true,
          explanation: 'The five vowel letters are a, e, i, o and u; e and o may be open or close.',
        },
        {
          id: 'it-unit-0-vocab-slower',
          type: 'choice',
          prompt: 'Which phrase asks someone to speak more slowly?',
          options: ['Più lentamente, per favore', 'Buonasera', 'Arrivederci', 'Grazie'],
          answer: 'Più lentamente, per favore',
          explanation: 'Più lentamente, per favore means “More slowly, please.”',
        },
      ],
    },
    {
      id: 'it-unit-0-reading',
      title: 'Read Italian spelling',
      skill: 'Reading',
      duration: 15,
      intro: 'Look at the letters after c and g, double consonants and the stressed syllable.',
      explanation: [
        {
          heading: 'C and g before vowels',
          body: 'Before a, o or u, c is hard /k/ and g is hard /g/. Before e or i, c is /tʃ/ and g is /dʒ/: each is a single consonant sound. Here /tʃ/ and /dʒ/ are phonetic symbols, not Italian spelling.',
          examples: [
            { text: 'casa', en: 'house — hard c before a' },
            { text: 'cinema', en: 'cinema — c before i' },
            { text: 'gatto', en: 'cat — hard g before a' },
            { text: 'gelato', en: 'ice cream — g before e' },
          ],
        },
        {
          heading: 'The jobs of h and i',
          body: 'Before e or i, h keeps c or g hard: che and chi have /k/, while ghe and ghi have /g/. In ciao and giacca, i marks the soft consonant before a and is not a separate vowel. In cinema and giro, by contrast, the i is pronounced as a vowel.',
          examples: [
            { text: 'chi', en: 'who — hard c before i, with h' },
            { text: 'funghi', en: 'mushrooms — hard g before i, with h' },
            { text: 'ciao', en: 'hi / bye — soft c before a' },
            { text: 'giacca', en: 'jacket — soft g before a' },
            { text: 'giro', en: 'tour — soft g followed by a pronounced i' },
          ],
        },
        {
          heading: 'Double consonants matter',
          body: 'A doubled consonant is held longer than a single one. Keep the consonant long enough to hear the contrast; a double letter can change the word and its meaning.',
          examples: [
            { text: 'pala', en: 'shovel — single l' },
            { text: 'palla', en: 'ball — double l' },
          ],
        },
        {
          heading: 'Find the stressed beat',
          body: 'Stress makes one syllable more prominent. It often falls on the second-to-last syllable, but it can fall elsewhere: compare pa-RO-la and TÀ-vo-lo. In Italian words of more than one syllable, a stressed final vowel normally takes a written accent, as in caffè. The capitals and hyphens here are only pronunciation aids.',
          examples: [
            { text: 'parola', en: 'word — pa-RO-la' },
            { text: 'tavolo', en: 'table — TÀ-vo-lo; normally written without an accent' },
            { text: 'caffè', en: 'coffee — caf-FÈ' },
          ],
        },
      ],
      exercises: [
        {
          id: 'it-unit-0-reading-hard-c',
          type: 'choice',
          prompt: 'Which spelling has a hard /k/ before i?',
          options: ['chi', 'ci', 'gi', 'ghi'],
          answer: 'chi',
          explanation: 'In chi, h keeps c hard before i. Ghi has hard /g/ instead.',
        },
        {
          id: 'it-unit-0-reading-hard-g',
          type: 'choice',
          prompt: 'Which word has a hard g before i?',
          options: ['funghi', 'giro', 'gelato', 'giacca'],
          answer: 'funghi',
          explanation: 'In funghi, gh gives the hard /g/ sound before i.',
        },
        {
          id: 'it-unit-0-reading-ciao',
          type: 'boolean',
          prompt: 'In ciao, i marks the soft c and is not a separate vowel.',
          answer: true,
          explanation: 'The i signals soft c before a; it is not pronounced separately in ciao.',
        },
        {
          id: 'it-unit-0-reading-double',
          type: 'choice',
          prompt: 'Which word means “ball” and has a long l sound?',
          options: ['palla', 'pala', 'parola', 'casa'],
          answer: 'palla',
          explanation: 'Palla means “ball” and has double l; pala means “shovel.”',
        },
        {
          id: 'it-unit-0-reading-stress',
          type: 'choice',
          prompt: 'Which syllable is stressed in tavolo, “table”?',
          options: ['ta', 'vo', 'lo', 'All equally'],
          answer: 'ta',
          explanation: 'Tavolo is stressed on the first syllable: TÀ-vo-lo.',
        },
        {
          id: 'it-unit-0-reading-accent',
          type: 'text',
          prompt: 'Type the word for “coffee,” including its final written accent.',
          answer: ['caffè'],
          explanation: 'Caffè has a double f and a written accent on the stressed final è.',
        },
      ],
    },
    {
      id: 'it-unit-0-listening',
      title: 'A polite first encounter',
      skill: 'Listening',
      duration: 12,
      intro: 'Listen to a short exchange. Replay the audio if available, or use the transcript.',
      explanation: [
        {
          heading: 'Set the scene',
          body: 'Two people meet during the day. The first politely gets the other’s attention with mi scusi. Both use buongiorno, a greeting suitable for the daytime.',
          examples: [{ text: 'Buongiorno. Mi scusi.', en: 'Good morning. Excuse me.' }],
        },
        {
          heading: 'Listen for a request',
          body: 'The first person says non capisco, then asks più lentamente, per favore. The other answers sì, agreeing to the request. Listen for più, which has a written accent on its final vowel.',
          examples: [
            { text: 'Non capisco.', en: 'I don’t understand.' },
            { text: 'Più lentamente, per favore.', en: 'More slowly, please.' },
            { text: 'Sì.', en: 'Yes.' },
          ],
        },
        {
          heading: 'Close politely',
          body: 'Grazie expresses thanks; prego is the reply. The speakers then use arrivederci to say goodbye. Listen for these complete phrases rather than trying to identify every sound at once.',
          examples: [
            { text: 'Grazie. Prego.', en: 'Thank you. You’re welcome.' },
            { text: 'Arrivederci.', en: 'Goodbye.' },
          ],
        },
      ],
      audio: {
        text: 'Buongiorno. Mi scusi. Buongiorno. Non capisco. Più lentamente, per favore. Sì. Grazie. Prego. Arrivederci. Arrivederci.',
        translation:
          'Good morning. Excuse me. Good morning. I don’t understand. More slowly, please. Yes. Thank you. You’re welcome. Goodbye. Goodbye.',
      },
      exercises: [
        {
          id: 'it-unit-0-listening-greeting',
          type: 'choice',
          prompt: 'Which greeting do the people use at the start?',
          options: ['Buongiorno', 'Buonasera', 'Ciao', 'Arrivederci'],
          answer: 'Buongiorno',
          explanation: 'Both begin with buongiorno, a daytime greeting.',
        },
        {
          id: 'it-unit-0-listening-attention',
          type: 'choice',
          prompt: 'What does the first speaker say to get attention politely?',
          options: ['Mi scusi', 'Prego', 'Sì', 'Grazie'],
          answer: 'Mi scusi',
          explanation: 'Mi scusi is the polite “excuse me” heard near the start.',
        },
        {
          id: 'it-unit-0-listening-understanding',
          type: 'boolean',
          prompt: 'The first speaker says they do not understand.',
          answer: true,
          explanation: 'Non capisco means “I don’t understand.”',
        },
        {
          id: 'it-unit-0-listening-request',
          type: 'choice',
          prompt: 'What does the first speaker ask for?',
          options: ['To speak more slowly', 'A goodbye', 'A greeting', 'A thank-you'],
          answer: 'To speak more slowly',
          explanation: 'Più lentamente, per favore asks for slower speech.',
        },
        {
          id: 'it-unit-0-listening-thanks',
          type: 'text',
          prompt: 'Type the word said in reply to “Grazie.”',
          answer: ['prego', 'prego.'],
          explanation: 'Prego is the reply to grazie in the exchange.',
        },
      ],
    },
    {
      id: 'it-unit-0-speaking',
      title: 'Practice your first encounter',
      skill: 'Speaking',
      duration: 10,
      intro:
        'Speak aloud at your own pace. Continue records your own report, not a pronunciation score.',
      explanation: [
        {
          heading: 'Keep vowels clear',
          body: 'Say the five vowel letters slowly. In casa, cinema and luna, give the written vowels clear sounds. Listen to an Italian speaker when possible; avoid replacing Italian vowels with English spelling guesses.',
          examples: [
            { text: 'casa', en: 'house' },
            { text: 'cinema', en: 'cinema' },
            { text: 'luna', en: 'moon' },
          ],
        },
        {
          heading: 'Contrast consonants and stress',
          body: 'Alternate chi and cinema: the first has hard c, the second soft c. Compare pala and palla, holding the l longer in palla. Say pa-RO-la and TÀ-vo-lo with the indicated syllable prominent.',
          examples: [
            { text: 'chi / cinema', en: 'who / cinema' },
            { text: 'pala / palla', en: 'shovel / ball' },
            { text: 'parola / tavolo', en: 'word / table' },
          ],
        },
        {
          heading: 'Rehearse a polite exchange',
          body: 'Greet someone with buongiorno and use mi scusi for attention. If you need help, say non capisco and ask più lentamente, per favore. Finish with grazie, prego and arrivederci.',
          examples: [
            { text: 'Mi scusi. Non capisco.', en: 'Excuse me. I don’t understand.' },
            { text: 'Più lentamente, per favore.', en: 'More slowly, please.' },
            { text: 'Grazie. Prego. Arrivederci.', en: 'Thank you. You’re welcome. Goodbye.' },
          ],
        },
      ],
      exercises: [
        {
          id: 'it-unit-0-speaking-vowels',
          type: 'continue',
          prompt: 'Say a, e, i, o and u slowly, then say casa, cinema and luna.',
        },
        {
          id: 'it-unit-0-speaking-c',
          type: 'continue',
          prompt: 'Alternate chi and cinema, noticing the hard and soft c sounds.',
        },
        {
          id: 'it-unit-0-speaking-double',
          type: 'continue',
          prompt: 'Say pala and palla several times, holding the l longer in palla.',
        },
        {
          id: 'it-unit-0-speaking-stress',
          type: 'continue',
          prompt: 'Say parola and tavolo, stressing RO in parola and TA in tavolo.',
        },
        {
          id: 'it-unit-0-speaking-dialogue',
          type: 'continue',
          prompt:
            'Act out the listening exchange aloud, including the request to speak more slowly.',
        },
      ],
    },
    {
      id: 'it-unit-0-writing',
      title: 'Write a polite exchange',
      skill: 'Writing',
      duration: 10,
      intro:
        'Write on paper or on your device. Continue records your own practice; it does not mark your writing.',
      explanation: [
        {
          heading: 'Write the greeting for the situation',
          body: 'Use ciao with someone you know in an informal situation. For a polite daytime encounter, begin with buongiorno and end with arrivederci.',
          examples: [
            { text: 'Ciao!', en: 'Hi! / Bye! (informal)' },
            { text: 'Buongiorno. Arrivederci.', en: 'Good morning. Goodbye.' },
          ],
        },
        {
          heading: 'Check the small spelling details',
          body: 'Keep h in chi and funghi to show the hard consonant before i. Preserve both letters of a doubled consonant, as in palla and caffè. Write the final accents in più, sì and caffè.',
          examples: [
            { text: 'chi / funghi', en: 'who / mushrooms' },
            { text: 'pala / palla', en: 'shovel / ball' },
            { text: 'più / sì / caffè', en: 'more / yes / coffee' },
          ],
        },
        {
          heading: 'Build from useful chunks',
          body: 'Write mi scusi to get attention, then non capisco and più lentamente, per favore to ask for help. Close with grazie; a partner can reply prego. Copy the complete phrases first, then try them from memory.',
          examples: [
            { text: 'Mi scusi. Non capisco.', en: 'Excuse me. I don’t understand.' },
            { text: 'Più lentamente, per favore.', en: 'More slowly, please.' },
            { text: 'Grazie. Prego.', en: 'Thank you. You’re welcome.' },
          ],
        },
      ],
      exercises: [
        {
          id: 'it-unit-0-writing-greetings',
          type: 'continue',
          prompt:
            'Write an informal hello and a polite daytime greeting. Label when you would use each.',
        },
        {
          id: 'it-unit-0-writing-spelling',
          type: 'continue',
          prompt:
            'Write chi, funghi, pala and palla. Check the h and the double l against the examples.',
        },
        {
          id: 'it-unit-0-writing-accents',
          type: 'continue',
          prompt: 'Write più, sì and caffè from memory, then check their accents and the double f.',
        },
        {
          id: 'it-unit-0-writing-request',
          type: 'continue',
          prompt:
            'Write a polite request for slower speech, starting with mi scusi and non capisco.',
        },
        {
          id: 'it-unit-0-writing-exchange',
          type: 'continue',
          prompt:
            'Write a short two-person exchange using a greeting, grazie, prego and arrivederci.',
        },
      ],
    },
  ],
  summary: {
    title: 'Your first Italian toolkit',
    points: [
      'Ciao is informal hello or goodbye; buongiorno is a polite daytime greeting, buonasera is for late afternoon or evening, and arrivederci is a polite goodbye.',
      'Grazie means “thank you,” prego can reply “you’re welcome,” per favore means “please,” and mi scusi politely gets attention.',
      'Non capisco means “I don’t understand”; più lentamente, per favore asks for slower speech.',
      'Italian has five vowel letters. Keep vowels clear; e and o can have different open and close qualities.',
      'C and g are hard before a, o, u; before e or i they are soft unless followed by h, as in chi and funghi. In ciao and giacca, i marks the soft consonant before a.',
      'Double consonants are longer: pala and palla are different words. Stress varies: pa-RO-la, TÀ-vo-lo, caf-FÈ; in Italian words of more than one syllable, a stressed final vowel normally takes a written accent.',
    ],
  },
  exam: {
    id: 'it-unit-0-exam',
    title: 'Sounds and first encounters check-in',
    exercises: [
      {
        id: 'it-unit-0-exam-informal',
        type: 'choice',
        prompt: 'Which word can be an informal hello or goodbye?',
        options: ['Ciao', 'Prego', 'Grazie', 'Sì'],
        answer: 'Ciao',
        explanation: 'Ciao is used informally for both hello and goodbye.',
      },
      {
        id: 'it-unit-0-exam-thanks',
        type: 'choice',
        prompt: 'Which reply to “Grazie” means “You’re welcome”?',
        options: ['Prego', 'Mi scusi', 'Buonasera', 'Non capisco'],
        answer: 'Prego',
        explanation: 'Prego is a common reply to grazie.',
      },
      {
        id: 'it-unit-0-exam-attention',
        type: 'choice',
        prompt: 'Which phrase politely gets a stranger’s attention?',
        options: ['Mi scusi', 'Arrivederci', 'Sì', 'Grazie'],
        answer: 'Mi scusi',
        explanation: 'Mi scusi is a formal, polite “excuse me.”',
      },
      {
        id: 'it-unit-0-exam-request',
        type: 'choice',
        prompt: 'What does “Più lentamente, per favore” mean?',
        options: ['More slowly, please', 'I don’t understand', 'Good evening', 'Thank you'],
        answer: 'More slowly, please',
        explanation: 'The phrase asks someone to speak more slowly.',
      },
      {
        id: 'it-unit-0-exam-understand',
        type: 'text',
        prompt: 'Type the Italian for “I don’t understand.”',
        answer: ['non capisco', 'non capisco.'],
        explanation: 'Non capisco means “I don’t understand.”',
      },
      {
        id: 'it-unit-0-exam-vowels',
        type: 'boolean',
        prompt: 'Italian e and o can each have different open and close vowel qualities.',
        answer: true,
        explanation: 'E and o can each represent more than one vowel quality.',
      },
      {
        id: 'it-unit-0-exam-hard',
        type: 'choice',
        prompt: 'Which word has a hard g before i?',
        options: ['funghi', 'giro', 'gelato', 'giacca'],
        answer: 'funghi',
        explanation: 'The h in funghi keeps g hard before i.',
      },
      {
        id: 'it-unit-0-exam-ciao',
        type: 'boolean',
        prompt: 'The i in ciao is a separate vowel.',
        answer: false,
        explanation: 'In ciao, i marks a soft c before a; it is not a separate vowel.',
      },
      {
        id: 'it-unit-0-exam-double',
        type: 'choice',
        prompt: 'Which word means “ball,” not “shovel”?',
        options: ['palla', 'pala', 'casa', 'luna'],
        answer: 'palla',
        explanation: 'Palla has a double l and means “ball”; pala means “shovel.”',
      },
      {
        id: 'it-unit-0-exam-stress',
        type: 'choice',
        prompt: 'Which word is stressed on its first syllable?',
        options: ['tavolo', 'parola', 'caffè', 'None of these'],
        answer: 'tavolo',
        explanation: 'Tavolo is TÀ-vo-lo; parola is pa-RO-la and caffè is caf-FÈ.',
      },
      {
        id: 'it-unit-0-exam-accent',
        type: 'text',
        prompt: 'Type the Italian for “coffee,” including its final accent.',
        answer: ['caffè'],
        explanation: 'Caffè has double f and a final accented è.',
      },
    ],
  },
};
