/* Content for lesson 1.2 — Russia. Cities.
   Single source of truth is CONTENT.md. Text, vocabulary, tasks and
   grading scale are copied from it exactly. */
window.ME_DATA = {
  topic: {
    id: "russia-cities",
    code: "1.2",
    titleEn: "Russia. Cities",
    titleRu: "Российская Федерация. Города",
    course: "СГ.02 Иностранный язык в профессиональной деятельности",
    spec: "26.02.03 Судовождение"
  },
  goals: [
    "Узнать крупнейшие города России и их достопримечательности.",
    "Освоить 16 новых слов по теме.",
    "Рассказать о своём городе и о городах России."
  ],
  vocab: [
    { en: "capital", ru: "столица", tr: "КЭ-пи-тэл", def: "The most important city of a country.", audio: "audio/vocab/01.mp3" },
    { en: "city", ru: "город", tr: "СИ-ти", def: "A large town where many people live.", audio: "audio/vocab/02.mp3" },
    { en: "square", ru: "площадь", tr: "СКУЭР", def: "An open place in the centre of a city.", audio: "audio/vocab/03.mp3" },
    { en: "river", ru: "река", tr: "РИ-вэр", def: "A long stream of water that flows to the sea.", audio: "audio/vocab/04.mp3" },
    { en: "port", ru: "порт", tr: "порт", def: "A place where ships load and unload cargo.", audio: "audio/vocab/05.mp3" },
    { en: "region", ru: "регион, область", tr: "РИ-джен", def: "A large area of a country.", audio: "audio/vocab/06.mp3" },
    { en: "population", ru: "население", tr: "по-пью-ЛЭЙ-шэн", def: "All the people who live in a place.", audio: "audio/vocab/07.mp3" },
    { en: "theatre", ru: "театр", tr: "ТИ-э-тэр", def: "A place where people watch plays and shows.", audio: "audio/vocab/08.mp3" },
    { en: "museum", ru: "музей", tr: "мью-ЗИ-эм", def: "A place where people see old and interesting things.", audio: "audio/vocab/09.mp3" },
    { en: "bridge", ru: "мост", tr: "бридж", def: "A structure that crosses a river or road.", audio: "audio/vocab/10.mp3" },
    { en: "street", ru: "улица", tr: "стрит", def: "A road in a city with houses along it.", audio: "audio/vocab/11.mp3" },
    { en: "centre", ru: "центр", tr: "СЭН-тэр", def: "The middle part of a city or town.", audio: "audio/vocab/12.mp3" },
    { en: "landmark", ru: "достопримечательность", tr: "ЛЭНД-марк", def: "A famous building or place tourists visit.", audio: "audio/vocab/13.mp3" },
    { en: "inhabitant", ru: "житель", tr: "ин-ХЭ-би-тэнт", def: "A person who lives in a place.", audio: "audio/vocab/14.mp3" },
    { en: "to be situated", ru: "располагаться, находиться", tr: "ту би СИ-тью-эй-тэд", def: "To be in a place, for example a city.", audio: "audio/vocab/15.mp3" },
    { en: "to be founded", ru: "быть основанным", tr: "ту би ФАУН-дэд", def: "To be built for the first time long ago.", audio: "audio/vocab/16.mp3" },
  ],
  textAudio: { src: "audio/full-text-helio.mp3" },
  text: [
    "Russia is the largest country in the world. It lies in Europe and in Asia, and its capital is Moscow, a city with more than twelve million inhabitants.",
    "Moscow is the political and cultural centre of the country. Its famous landmarks are Red Square, the Kremlin, Saint Basil's Cathedral and the Bolshoi Theatre, and millions of tourists visit them every year.",
    "Saint Petersburg was founded by Peter the Great in 1703. It is situated on the river Neva, it is famous for its white nights, its bridges and its museums, and it is often called the cultural capital of Russia.",
    "Astrakhan is our city. It is situated in the Volga delta, not far from the Caspian Sea, and it is famous for its white Kremlin, its fishing and its river port, where ships from many countries call.",
    "Kazan is the capital of Tatarstan and one of the oldest cities on the Volga. Its Kremlin is on the UNESCO list, and in the city Russian and Tatar cultures live side by side.",
    "Russia has many other large cities. Novosibirsk is the largest city in Siberia, Yekaterinburg is an important industrial centre in the Urals, and Vladivostok is a large port on the Pacific coast.",
    "The Volga is the longest river in Europe. It connects many cities, and river ships carry passengers and cargo along it, from the north to the Caspian Sea.",
    "People travel across Russia by train, by plane and by river ship. The Trans-Siberian Railway is the longest railway in the world, and the journey from Moscow to Vladivostok takes about a week.",
    "Every Russian city has its own history and its own character. A seafarer who visits Russian ports sees this variety with his own eyes, and he learns to find his way in a new city quickly."
  ],
  outcomes: [
    { title: "Называть города России", desc: "Moscow, Saint Petersburg, Kazan, Astrakhan, Novosibirsk, Vladivostok." },
    { title: "Называть достопримечательности", desc: "Red Square, the Kremlin, landmark, theatre, museum, bridge." },
    { title: "Рассказывать о реке Волге", desc: "the Volga, the longest river in Europe, river port." },
    { title: "Использовать 16 слов урока", desc: "в речи, в пересказе текста и в ответах на вопросы." },
    { title: "Отвечать на вопросы по тексту", desc: "True / False и вопросы для обсуждения." }
  ],
  homework: "Пересказ текста «Russia. Cities» с использованием слов урока.",
  discussion: [
    "What is the capital of Russia, and what is it famous for?",
    "Why is Saint Petersburg often called the cultural capital of Russia?",
    "What is Astrakhan famous for?",
    "Why is the Volga important for Russia?",
    "Which Russian city would you like to visit? Why?"
  ],
  /* Interactive tasks: 36 points total. Grade: 90–100% = 5, 75–89% = 4, 60–74% = 3, <60% = 2.
     Split: True/False 6, Matching 6, Diagram 6, Fill-the-gaps 4, Quiz 4, Logbook cloze 4, Find-the-mistake 3, Listen-and-choose 3. */
  tasks: {
    maxScore: 36,
    trueFalse: [
      { s: "Russia is the largest country in the world.", a: true },
      { s: "Moscow is situated on the river Neva.", a: false },
      { s: "Saint Petersburg was founded by Peter the Great in 1703.", a: true },
      { s: "Astrakhan is situated in the Volga delta.", a: true },
      { s: "Kazan is the capital of Tatarstan.", a: true },
      { s: "Vladivostok is a large port on the Atlantic coast.", a: false }
    ],
    matching: [
      { word: "capital", def: "the most important city of a country, where the government is" },
      { word: "landmark", def: "a famous building or place that tourists visit" },
      { word: "population", def: "all the people who live in a place" },
      { word: "inhabitant", def: "a person who lives in a place" },
      { word: "to be situated", def: "to be in a place" },
      { word: "to be founded", def: "to be started, to be built for the first time" }
    ],
    diagram: {
      title: "Города и реки России",
      markers: ["Moscow", "Saint Petersburg", "Kazan", "Astrakhan", "Volga", "Caspian Sea"],
      options: ["Moscow", "Saint Petersburg", "Kazan", "Astrakhan", "Volga", "Caspian Sea", "Neva", "Kremlin"]
    },
    gaps: [
      { parts: ["Russia is the largest country in the world. It lies in Europe and in Asia, and its capital is ", "."], options: ["Moscow", "Kazan", "Astrakhan"], answer: "Moscow" },
      { parts: ["Saint Petersburg was founded by Peter the Great in ", "."], options: ["1703", "1803", "1903"], answer: "1703" },
      { parts: ["Astrakhan is situated in the Volga ", ", not far from the Caspian Sea."], options: ["delta", "centre", "square"], answer: "delta" },
      { parts: ["The Volga is the longest river in ", "."], options: ["Europe", "Asia", "America"], answer: "Europe" }
    ],
    quiz: [
      { q: "What is the capital of Russia?", options: ["Moscow", "Saint Petersburg", "Kazan", "Astrakhan"], answer: 0 },
      { q: "On which river is Saint Petersburg situated?", options: ["Volga", "Neva", "Don", "Moskva"], answer: 1 },
      { q: "Which city is situated in the Volga delta?", options: ["Moscow", "Kazan", "Astrakhan", "Vladivostok"], answer: 2 },
      { q: "Which is the longest river in Europe?", options: ["Neva", "Don", "Volga", "Thames"], answer: 2 }
    ],
    logbook: {
      heading: "12:00 UTC — PORT OF ASTRAKHAN: VISITOR INFORMATION",
      parts: ["The ship called at Astrakhan, a city situated in the Volga ", "{0}", ", not far from the Caspian Sea. The crew visited the white ", "{1}", ", the famous landmark of the city. Astrakhan is a river ", "{2}", " where ships from many countries call. The ", "{3}", " of the city is about half a million people."],
      gaps: [
        { options: ["delta", "square", "centre"], answer: "delta" },
        { options: ["Kremlin", "theatre", "museum"], answer: "Kremlin" },
        { options: ["port", "capital", "island"], answer: "port" },
        { options: ["population", "region", "street"], answer: "population" }
      ]
    },
    findError: [
      { text: "Moscow is the political and cultural centre of the country, and its famous landmarks are Red Square, the Neva, Saint Basil's Cathedral and the Bolshoi Theatre.", wrong: "Neva", options: ["Kremlin", "Volga", "Caspian Sea"], answer: 0 },
      { text: "Saint Petersburg was founded by Peter the Great in 1703 and is situated on the river Volga.", wrong: "Volga", options: ["Neva", "Don", "Moskva"], answer: 0 },
      { text: "Novosibirsk is the largest city in Siberia, and Vladivostok is a large port on the Atlantic coast.", wrong: "Atlantic", options: ["Pacific", "Baltic", "Black"], answer: 0 }
    ]
  },
  /* Site photos: [file, caption] per slot. Same photos as the presentation. */
  photos: {
    hero: ["red-square.jpg", "red square — красная площадь"],
    spread: ["volga-river.jpg", "volga river — река волга"],
    vocabSide: ["astrakhan-kremlin.jpg", "astrakhan kremlin — астраханский кремль"],
    s2: [["red-square.jpg", "red square — красная площадь"], ["st-petersburg.jpg", "saint petersburg — санкт-петербург"]],
    s3: [["kazan-kremlin.jpg", "kazan kremlin — казанский кремль"], ["astrakhan-kremlin.jpg", "astrakhan kremlin"]],
    s4: [["red-square.jpg", "red square — красная площадь"], ["st-petersburg.jpg", "saint petersburg — санкт-петербург"]],
    s5: [["st-petersburg.jpg", "saint petersburg — санкт-петербург"], ["kazan-kremlin.jpg", "kazan kremlin"]],
    s6: [["volga-river.jpg", "volga river — река волга"], ["port-cranes.jpg", "river port — речной порт"]]
  },
  pull: "“Russia is the largest country in the world.”",
  slideTitles: {
    s2: "cities of russia — города россии",
    s3: "landmarks — достопримечательности",
    s4: "moscow and saint petersburg",
    s5: "astrakhan and kazan",
    s6: "rivers and travel — реки и путешествия"
  },
  /* Remote copies of the same photos (Wikimedia Commons). */
  photoRemote: {
    "astrakhan-kremlin.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/33/Astrakhan_Kremlin_P5090805_2200.jpg/1920px-Astrakhan_Kremlin_P5090805_2200.jpg",
    "kazan-kremlin.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/78/Kazan_Kremlin._Spasskaya_Tower_P8111872_2200.jpg/1920px-Kazan_Kremlin._Spasskaya_Tower_P8111872_2200.jpg",
    "port-cranes.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/aa/Container-Terminal_Bremerhaven_01.jpg/1920px-Container-Terminal_Bremerhaven_01.jpg",
    "red-square.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/26/Moscow%27s_Red_Square%2C_Moscow%2C_Russia.jpg/1920px-Moscow%27s_Red_Square%2C_Moscow%2C_Russia.jpg",
    "st-petersburg.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2b/Saint_Petersburg._Neva_River_DSC01937_2200.jpg/1920px-Saint_Petersburg._Neva_River_DSC01937_2200.jpg",
    "volga-river.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/93/Volga_River._Cruise_ship_President_P5212945_2200.jpg/1920px-Volga_River._Cruise_ship_President_P5212945_2200.jpg"
  }
};
