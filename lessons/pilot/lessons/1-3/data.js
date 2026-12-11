/* Content for lesson 1.3 — English-Speaking Countries: the UK and the USA.
   Single source of truth is CONTENT.md. Text, vocabulary, tasks and
   grading scale are copied from it exactly. */
window.ME_DATA = {
  topic: {
    id: "uk-usa",
    code: "1.3",
    titleEn: "English-Speaking Countries: the UK and the USA",
    titleRu: "Страны изучаемого языка: Великобритания, США",
    course: "СГ.02 Иностранный язык в профессиональной деятельности",
    spec: "26.02.03 Судовождение"
  },
  goals: [
    "Узнать Великобританию и США: столицы, города, достопримечательности.",
    "Освоить 16 новых слов по теме.",
    "Рассказать о Лондоне и Нью-Йорке."
  ],
  vocab: [
    { en: "kingdom", ru: "королевство", tr: "КИНГ-дэм", def: "A country ruled by a king or queen.", audio: "audio/vocab/01.mp3" },
    { en: "state", ru: "штат; государство", tr: "стейт", def: "A part of a country, like Texas in the USA.", audio: "audio/vocab/02.mp3" },
    { en: "island", ru: "остров", tr: "АЙ-лэнд", def: "A piece of land with water all around it.", audio: "audio/vocab/03.mp3" },
    { en: "coast", ru: "побережье", tr: "коуст", def: "The land next to the sea.", audio: "audio/vocab/04.mp3" },
    { en: "harbour", ru: "гавань, порт", tr: "ХАР-бэр", def: "A place where ships stay safely in port.", audio: "audio/vocab/05.mp3" },
    { en: "palace", ru: "дворец", tr: "ПЭ-лэс", def: "A large house where a king or queen lives.", audio: "audio/vocab/06.mp3" },
    { en: "monument", ru: "памятник", tr: "МО-нь-ю-мэнт", def: "A structure built to remember a person or event.", audio: "audio/vocab/07.mp3" },
    { en: "skyscraper", ru: "небоскрёб", tr: "СКАЙ-скрэй-пэр", def: "A very tall building in a big city.", audio: "audio/vocab/08.mp3" },
    { en: "citizen", ru: "гражданин", tr: "СИ-ти-зэн", def: "A person who belongs to a country.", audio: "audio/vocab/09.mp3" },
    { en: "language", ru: "язык", tr: "ЛЭНГ-гуидж", def: "Words people use to speak and write.", audio: "audio/vocab/10.mp3" },
    { en: "accent", ru: "акцент, произношение", tr: "ЭК-сэнт", def: "The way a person speaks a language.", audio: "audio/vocab/11.mp3" },
    { en: "government", ru: "правительство", tr: "ГА-вэрн-мэнт", def: "The people who rule and manage a country.", audio: "audio/vocab/12.mp3" },
    { en: "overseas", ru: "за морем, за границей", tr: "оу-вэр-СИЗ", def: "Across the sea, in another country.", audio: "audio/vocab/13.mp3" },
    { en: "tower", ru: "башня", tr: "ТАУ-эр", def: "A tall narrow building or part of a building.", audio: "audio/vocab/14.mp3" },
    { en: "president", ru: "президент", tr: "ПРЭ-зи-дэнт", def: "The leader of a country like the USA.", audio: "audio/vocab/15.mp3" },
    { en: "to be located", ru: "располагаться, находиться", tr: "ту би лоу-КЭЙ-тэд", def: "To be in a certain place, like a city.", audio: "audio/vocab/16.mp3" },
  ],
  textAudio: { src: "audio/full-text-helio.mp3" },
  text: [
    "English is spoken in many countries, but the United Kingdom and the United States are the two largest English-speaking countries in the world, and their culture is known everywhere.",
    "The United Kingdom is situated on islands off the north-west coast of Europe. It consists of England, Scotland, Wales and Northern Ireland, and its capital is London.",
    "London is situated on the river Thames. Its famous landmarks are Big Ben, Tower Bridge, Buckingham Palace and the Tower of London, and millions of tourists visit the city every year.",
    "Edinburgh, the capital of Scotland, is famous for its castle and its festival, and Cardiff is the capital of Wales. The British are proud of their history, their traditions and their royal family.",
    "The United States is a large country with fifty states. Its capital is Washington, and New York is its largest city and one of the largest ports in the world.",
    "New York is situated on the Atlantic coast. Its famous landmarks are the Statue of Liberty, Times Square and the Empire State Building, and ships from all over the world call at its harbour.",
    "Other American cities are famous too. Boston is one of the oldest cities in the country, San Francisco is famous for its bay and its Golden Gate Bridge, and New Orleans is a busy port on the Mississippi.",
    "British and American English are the same language, but some words are different: a lift in London is an elevator in New York, and the spelling of some words is different too, but people understand each other easily.",
    "For a seafarer, English is the language of the sea. Ships visit London and New York, and in every port the pilot, the agent and the customs officers speak English with the crew."
  ],
  outcomes: [
    { title: "Называть страны и их столицы", desc: "the United Kingdom, the United States, London, Washington." },
    { title: "Называть достопримечательности", desc: "Big Ben, Tower Bridge, the Statue of Liberty, skyscraper." },
    { title: "Сравнивать британский и американский английский", desc: "lift — elevator, accent, spelling." },
    { title: "Использовать 16 слов урока", desc: "в речи, в пересказе текста и в ответах на вопросы." },
    { title: "Отвечать на вопросы по тексту", desc: "True / False и вопросы для обсуждения." }
  ],
  homework: "Пересказ текста «English-Speaking Countries: the UK and the USA» с использованием слов урока.",
  discussion: [
    "What countries does the United Kingdom consist of?",
    "What is London famous for?",
    "What is the largest city of the United States?",
    "What is the difference between British and American English?",
    "Why is English the language of the sea?"
  ],
  /* Interactive tasks: 36 points total. Grade: 90–100% = 5, 75–89% = 4, 60–74% = 3, <60% = 2.
     Split: True/False 6, Matching 6, Diagram 6, Fill-the-gaps 4, Quiz 4, Logbook cloze 4, Find-the-mistake 3, Listen-and-choose 3. */
  tasks: {
    maxScore: 36,
    trueFalse: [
      { s: "The United Kingdom and the United States are the two largest English-speaking countries in the world.", a: true },
      { s: "The United Kingdom consists of England, Scotland, Wales and Northern Ireland.", a: true },
      { s: "London is situated on the river Neva.", a: false },
      { s: "New York is the capital of the United States.", a: false },
      { s: "The Statue of Liberty is a famous landmark of New York.", a: true },
      { s: "British and American English are the same language.", a: true }
    ],
    matching: [
      { word: "kingdom", def: "a country ruled by a king or a queen" },
      { word: "island", def: "a piece of land with water all around it" },
      { word: "harbour", def: "a place where ships can stay safely" },
      { word: "skyscraper", def: "a very tall building" },
      { word: "citizen", def: "a person who belongs to a country" },
      { word: "accent", def: "the way a person speaks a language" }
    ],
    diagram: {
      title: "Англоязычные страны",
      markers: ["London", "Thames", "Edinburgh", "Washington", "New York", "Statue of Liberty"],
      options: ["London", "Thames", "Edinburgh", "Washington", "New York", "Statue of Liberty", "Big Ben", "skyscraper"]
    },
    gaps: [
      { parts: ["The United Kingdom is situated on islands off the north-west coast of ", "."], options: ["Europe", "America", "Asia"], answer: "Europe" },
      { parts: ["London is situated on the river ", "."], options: ["Thames", "Neva", "Mississippi"], answer: "Thames" },
      { parts: ["New York is situated on the Atlantic ", "."], options: ["coast", "island", "river"], answer: "coast" },
      { parts: ["A lift in London is an ", " in New York."], options: ["elevator", "skyscraper", "harbour"], answer: "elevator" }
    ],
    quiz: [
      { q: "What is the capital of the United Kingdom?", options: ["London", "Edinburgh", "Cardiff", "New York"], answer: 0 },
      { q: "Which city is the capital of Scotland?", options: ["London", "Cardiff", "Edinburgh", "Boston"], answer: 2 },
      { q: "What is the capital of the United States?", options: ["New York", "Washington", "Boston", "San Francisco"], answer: 1 },
      { q: "What is a lift called in American English?", options: ["A skyscraper", "An elevator", "A harbour", "A palace"], answer: 1 }
    ],
    logbook: {
      heading: "10:00 UTC — PORT OF NEW YORK: CREW SHORE LEAVE",
      parts: ["The ship arrived in New York, the largest city of the United States. The crew visited the Statue of ", "{0}", ", the famous landmark in the harbour. New York is situated on the Atlantic ", "{1}", ", and ships from all over the world call at its harbour. In the evening the cadets walked in Times ", "{2}", " and saw the tall ", "{3}", " of Manhattan."],
      gaps: [
        { options: ["Liberty", "London", "Thames"], answer: "Liberty" },
        { options: ["coast", "river", "island"], answer: "coast" },
        { options: ["Square", "Bridge", "Palace"], answer: "Square" },
        { options: ["skyscrapers", "palaces", "theatres"], answer: "skyscrapers" }
      ]
    },
    findError: [
      { text: "London is situated on the river Neva, and its famous landmarks are Big Ben, Tower Bridge and Buckingham Palace.", wrong: "Neva", options: ["Thames", "Mississippi", "Volga"], answer: 0 },
      { text: "Edinburgh, the capital of Wales, is famous for its castle and its festival.", wrong: "Wales", options: ["Scotland", "England", "Ireland"], answer: 0 },
      { text: "In American English, a lift in London is a skyscraper in New York.", wrong: "skyscraper", options: ["elevator", "harbour", "palace"], answer: 0 }
    ]
  },
  /* Site photos: [file, caption] per slot. Same photos as the presentation. */
  photos: {
    hero: ["big-ben.jpg", "big ben — биг-бен"],
    spread: ["statue-liberty.jpg", "statue of liberty — статуя свободы"],
    vocabSide: ["tower-bridge.jpg", "tower bridge — тауэрский мост"],
    s2: [["edinburgh-castle.jpg", "edinburgh castle — эдинбургский замок"], ["tower-bridge.jpg", "tower bridge"]],
    s3: [["capitol.jpg", "capitol — капитолий"], ["new-york.jpg", "new york — нью-йорк"]],
    s4: [["big-ben.jpg", "big ben — биг-бен"], ["tower-bridge.jpg", "tower bridge"]],
    s5: [["statue-liberty.jpg", "statue of liberty — статуя свободы"], ["new-york.jpg", "new york"]],
    s6: [["capitol.jpg", "capitol — капитолий"], ["new-york.jpg", "new york — нью-йорк"]]
  },
  pull: "“English is spoken in many countries.”",
  slideTitles: {
    s2: "the uk — великобритания",
    s3: "the usa — сша",
    s4: "london",
    s5: "new york",
    s6: "english in two countries — английский в двух странах"
  },
  /* Remote copies of the same photos (Wikimedia Commons). */
  photoRemote: {
    "big-ben.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/97/Big_Ben_at_sunset_-_2014-10-27_17-30.jpg/1920px-Big_Ben_at_sunset_-_2014-10-27_17-30.jpg",
    "capitol.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/27/Capitol_Building_Full_View.jpg/1920px-Capitol_Building_Full_View.jpg",
    "edinburgh-castle.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2f/Edinburgh_Castle_dec.23_%282%29.jpg/1920px-Edinburgh_Castle_dec.23_%282%29.jpg",
    "new-york.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1e/Lower_Manhattan%2C_New_York_skyline_from_Liberty_Island_2021.jpg/1920px-Lower_Manhattan%2C_New_York_skyline_from_Liberty_Island_2021.jpg",
    "statue-liberty.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6b/Liberty_Island_photo_Don_Ramey_Logan.jpg/1920px-Liberty_Island_photo_Don_Ramey_Logan.jpg",
    "tower-bridge.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/44/Tower_Bridge_London_Feb_2006.jpg/1920px-Tower_Bridge_London_Feb_2006.jpg"
  }
};
