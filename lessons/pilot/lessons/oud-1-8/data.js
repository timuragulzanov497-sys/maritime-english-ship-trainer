/* Content for lesson 1.8 — Russia.
   Single source of truth is CONTENT.md. Text, vocabulary, tasks and
   grading scale are copied from it exactly. */
window.ME_DATA = {
  topic: {
    id: "russia",
    code: "1.8",
    titleEn: "Russia",
    titleRu: "Россия",
    course: "ОУД.06 Иностранный язык",
    spec: "26.02.03 Судовождение"
  },
  goals: [
    "Узнать о России, Москве и Астрахани.",
    "Освоить 16 новых слов по теме.",
    "Рассказать о природе и городах России."
  ],
  vocab: [
    { en: "country", ru: "страна", tr: "КАН-три", def: "Land with its own government and people.", audio: "audio/vocab/01.mp3" },
    { en: "capital", ru: "столица", tr: "КЭ-пи-тл", def: "The main city of a country, where government works.", audio: "audio/vocab/02.mp3" },
    { en: "government", ru: "правительство", tr: "ГА-вэн-мэнт", def: "The people who rule and lead a country.", audio: "audio/vocab/03.mp3" },
    { en: "president", ru: "президент", tr: "ПРЭ-зи-дэнт", def: "The head of a country chosen by its people.", audio: "audio/vocab/04.mp3" },
    { en: "history", ru: "история", tr: "ХИ-стэ-ри", def: "The story of things that happened in the past.", audio: "audio/vocab/05.mp3" },
    { en: "tradition", ru: "традиция", tr: "трэ-ДИ-шэн", def: "An old custom that people keep for many years.", audio: "audio/vocab/06.mp3" },
    { en: "climate", ru: "климат", tr: "КЛАЙ-мит", def: "The usual weather of a place over many years.", audio: "audio/vocab/07.mp3" },
    { en: "continental", ru: "континентальный", tr: "кон-ти-НЭН-тл", def: "A climate with cold winters and warm summers.", audio: "audio/vocab/08.mp3" },
    { en: "river", ru: "река", tr: "РИ-вэ", def: "A long line of water flowing across the land.", audio: "audio/vocab/09.mp3" },
    { en: "sea", ru: "море", tr: "си", def: "A large body of salt water near land.", audio: "audio/vocab/10.mp3" },
    { en: "lake", ru: "озеро", tr: "лэйк", def: "A large body of water with land around it.", audio: "audio/vocab/11.mp3" },
    { en: "forest", ru: "лес", tr: "ФО-рист", def: "A large area with many trees and plants.", audio: "audio/vocab/12.mp3" },
    { en: "city", ru: "город", tr: "СИ-ти", def: "A large town with many streets and buildings.", audio: "audio/vocab/13.mp3" },
    { en: "people", ru: "люди; народ", tr: "ПИ-пл", def: "Men, women and children who live in a place.", audio: "audio/vocab/14.mp3" },
    { en: "natural resources", ru: "природные ресурсы", tr: "НЭ-чэ-рэл ри-СО-сиз", def: "Oil, gas, metals and timber from nature.", audio: "audio/vocab/15.mp3" },
    { en: "sights", ru: "достопримечательности", tr: "сайтс", def: "Famous and interesting places in a city.", audio: "audio/vocab/16.mp3" }
  ],
  textAudio: { src: "audio/full-text-helio.mp3" },
  text: [
    "Russia is the largest country in the world. It lies in Europe and Asia, and many peoples live in it. Russia has a long history, rich culture and strong traditions of hospitality and friendship.",
    "Moscow is the capital of Russia. The president and the government work there. The Kremlin and Red Square are famous sights of Moscow, and millions of tourists visit them every year.",
    "Saint Petersburg is another great city of Russia. It stands on the Neva River and is famous for its palaces, museums and bridges. People call it the northern capital of our country.",
    "The climate of Russia is mostly continental. Winters are cold and snowy in many regions, and summers are warm. In the south, near the Caspian Sea, the climate is warmer and sunnier.",
    "Russia is a country of great rivers, lakes, forests and people.",
    "Russian nature is very rich. The Volga is the longest river in Europe, and Lake Baikal is the deepest lake in the world. Large forests, mountains and seas give the country many natural resources.",
    "Astrakhan is our home city in the south of Russia. It stands on the Volga River, not far from the Caspian Sea. The white Astrakhan Kremlin is the main sight and symbol of the city.",
    "People in Russia work in industry, agriculture, transport and science. Ships sail on rivers and seas, and trains cross the whole country. Oil, gas, metals and timber are important natural resources of Russia.",
    "We love our country and its people. To know Russia well is to respect its history, nature and traditions. Every region of Russia has its own nature, cities, songs, food and kind, hard-working people. We are proud of them and of our home."
  ],
  outcomes: [
    { title: "Рассказывать о России", desc: "country, capital, history, people." },
    { title: "Называть города и достопримечательности", desc: "city, sights, government, president." },
    { title: "Рассказывать о природе России", desc: "river, sea, lake, forest, natural resources." },
    { title: "Использовать 16 слов урока", desc: "в речи и в пересказе текста." },
    { title: "Отвечать на вопросы по тексту", desc: "True / False и вопросы для обсуждения." }
  ],
  homework: "Пересказ текста «Russia» с использованием слов урока.",
  discussion: [
    "Why is Russia a great country?",
    "What is the capital of Russia?",
    "What famous sights are there in Moscow?",
    "What can you say about Russian nature?",
    "What is Astrakhan famous for?"
  ],
  /* Interactive tasks: 36 points total. Grade: 90–100% = 5, 75–89% = 4, 60–74% = 3, <60% = 2.
     Split: True/False 6, Matching 6, Diagram 6, Fill-the-gaps 4, Quiz 4, Logbook cloze 4, Find-the-mistake 3, Listen-and-choose 3. */
  tasks: {
    maxScore: 36,
    trueFalse: [
      { s: "Russia is the largest country in the world.", a: true },
      { s: "Saint Petersburg is the capital of Russia.", a: false },
      { s: "The Volga is the longest river in Europe.", a: true },
      { s: "Lake Baikal is the deepest lake in the world.", a: true },
      { s: "Astrakhan stands far from the Volga River.", a: false },
      { s: "The climate of Russia is mostly continental.", a: true }
    ],
    matching: [
      { word: "country", def: "land with its own government and people" },
      { word: "capital", def: "the main city of a country" },
      { word: "president", def: "the head of the country" },
      { word: "climate", def: "the usual weather of a place over many years" },
      { word: "natural resources", def: "oil, gas, metals, timber and other riches of nature" },
      { word: "sights", def: "famous and interesting places in a city" }
    ],
    diagram: {
      title: "Россия: города и природа",
      markers: ["Moscow", "Volga", "Astrakhan", "Caspian Sea", "capital", "history"],
      options: ["Moscow", "Volga", "Astrakhan", "Caspian Sea", "capital", "history", "London", "Thames"]
    },
    gaps: [
      { parts: ["Moscow is the ", " of Russia."], options: ["capital", "river", "lake"], answer: "capital" },
      { parts: ["The Volga is the longest ", " in Europe."], options: ["river", "sea", "forest"], answer: "river" },
      { parts: ["Lake Baikal is the deepest ", " in the world."], options: ["lake", "city", "sea"], answer: "lake" },
      { parts: ["Astrakhan stands on the Volga River, not far from the ", " Sea."], options: ["Caspian", "Black", "Baltic"], answer: "Caspian" }
    ],
    quiz: [
      { q: "What is the capital of Russia?", options: ["Saint Petersburg", "Moscow", "Astrakhan", "Kazan"], answer: 1 },
      { q: "Which river is the longest in Europe?", options: ["The Neva", "The Don", "The Volga", "The Thames"], answer: 2 },
      { q: "Which lake is the deepest in the world?", options: ["Lake Baikal", "Lake Ladoga", "The Caspian Sea", "Lake Onega"], answer: 0 },
      { q: "What is the main sight of Astrakhan?", options: ["Red Square", "The Astrakhan Kremlin", "Tower Bridge", "The Neva bridges"], answer: 1 }
    ],
    logbook: {
      heading: "SATURDAY — MY ASTRAKHAN DIARY",
      parts: ["Today we walked in ", "{0}", ", our home city. We visited the white ", "{1}", " and looked at the Volga ", "{2}", ". Ships sailed to the Caspian ", "{3}", ". I love my city and my country."],
      gaps: [
        { options: ["Astrakhan", "Moscow", "London"], answer: "Astrakhan" },
        { options: ["Kremlin", "museum ship", "station"], answer: "Kremlin" },
        { options: ["River", "Lake", "Forest"], answer: "River" },
        { options: ["Sea", "Lake", "City"], answer: "Sea" }
      ]
    },
    findError: [
      { text: "Moscow is the river of Russia.", wrong: "river", options: ["capital", "lake", "forest"], answer: 0 },
      { text: "The Volga is the longest lake in Europe.", wrong: "lake", options: ["river", "sea", "city"], answer: 0 },
      { text: "Astrakhan stands on the Neva River, not far from the Caspian Sea.", wrong: "Neva", options: ["Volga", "Don", "Thames"], answer: 0 }
    ]
  },
  /* Site photos: [file, caption] per slot. Same photos as the presentation. */
  photos: {
    hero: ["oud18-moscow.jpg", "Moscow Kremlin — Московский Кремль"],
    spread: ["oud18-volga.jpg", "Volga River — река Волга"],
    vocabSide: ["oud18-astrakhan.jpg", "Astrakhan Kremlin — Астраханский кремль"],
    s2: [["oud18-moscow.jpg", "Moscow Kremlin — Московский Кремль"], ["oud18-petersburg.jpg", "Saint Petersburg — Санкт-Петербург"]],
    s3: [["oud18-volga.jpg", "Volga River"], ["oud18-baikal.jpg", "Lake Baikal — озеро Байкал"]],
    s4: [["oud18-moscow.jpg", "Moscow Kremlin — Московский Кремль"], ["oud18-petersburg.jpg", "Saint Petersburg"]],
    s5: [["oud18-caspian.jpg", "Caspian Sea — Каспийское море"], ["oud18-volga.jpg", "Volga River"]],
    s6: [["oud18-astrakhan.jpg", "Astrakhan Kremlin — Астраханский кремль"], ["oud18-baikal.jpg", "Lake Baikal"]]
  },
  pull: "“Russia is a country of great rivers, lakes, forests and people.”",
  slideTitles: {
    s2: "Russia — Россия",
    s3: "rivers, lakes, seas — реки, озёра, моря",
    s4: "the largest country",
    s5: "Moscow and Saint Petersburg",
    s6: "nature, Astrakhan, people — природа, Астрахань, люди"
  },
  /* Remote copies of the same photos (Wikimedia Commons). */
  photoRemote: {
    "oud18-astrakhan.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/01/Astrakhan_Kremlin_Cathedral_of_the_Assumption_and_the_cathedral_bell_tower_with_Prechistinsky_Gate_P5090793_2200.jpg/1920px-Astrakhan_Kremlin_Cathedral_of_the_Assumption_and_the_cathedral_bell_tower_with_Prechistinsky_Gate_P5090793_2200.jpg",
    "oud18-baikal.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ca/Lake_Baikal_II_%2830211626121%29.jpg/1920px-Lake_Baikal_II_%2830211626121%29.jpg",
    "oud18-caspian.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/00/Coast_of_Caspian_Sea_-_Iran.jpg/1920px-Coast_of_Caspian_Sea_-_Iran.jpg",
    "oud18-moscow.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/eb/Moscow_Kremlin%2C_Red_Square.jpg/1920px-Moscow_Kremlin%2C_Red_Square.jpg",
    "oud18-petersburg.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2b/Saint_Petersburg._Neva_River_DSC01937_2200.jpg/1920px-Saint_Petersburg._Neva_River_DSC01937_2200.jpg",
    "oud18-volga.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/93/Volga_River._Cruise_ship_President_P5212945_2200.jpg/1920px-Volga_River._Cruise_ship_President_P5212945_2200.jpg"
  }
};
