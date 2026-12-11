/* Content for lesson 1.7 — Great Britain.
   Single source of truth is CONTENT.md. Text, vocabulary, tasks and
   grading scale are copied from it exactly. */
window.ME_DATA = {
  topic: {
    id: "english-speaking-country",
    code: "1.7",
    titleEn: "Great Britain",
    titleRu: "Страна изучаемого языка",
    course: "ОУД.06 Иностранный язык",
    spec: "26.02.03 Судовождение"
  },
  goals: [
    "Узнать о Великобритании и её столице.",
    "Освоить 16 новых слов по теме.",
    "Рассказать о достопримечательностях Лондона."
  ],
  vocab: [
    { en: "capital", ru: "столица", tr: "КЭ-пи-тл", def: "The main city of a country, where government works.", audio: "audio/vocab/01.mp3" },
    { en: "government", ru: "правительство", tr: "ГА-вэн-мэнт", def: "The people who rule and lead a country.", audio: "audio/vocab/02.mp3" },
    { en: "parliament", ru: "парламент", tr: "ПА-лэ-мэнт", def: "The group of people who make laws for a country.", audio: "audio/vocab/03.mp3" },
    { en: "tradition", ru: "традиция", tr: "трэ-ДИ-шэн", def: "An old custom that people keep for many years.", audio: "audio/vocab/04.mp3" },
    { en: "museum", ru: "музей", tr: "мью-ЗИ-эм", def: "A building where old and interesting things are kept.", audio: "audio/vocab/05.mp3" },
    { en: "university", ru: "университет", tr: "ю-ни-ВЁ-си-ти", def: "A place where students study after college and get degrees.", audio: "audio/vocab/06.mp3" },
    { en: "weather", ru: "погода", tr: "УЭ-зэ", def: "The state of the air, like rain, sun or wind.", audio: "audio/vocab/07.mp3" },
    { en: "mild", ru: "мягкий (о климате)", tr: "майлд", def: "Not very hot and not very cold.", audio: "audio/vocab/08.mp3" },
    { en: "wet", ru: "влажный, дождливый", tr: "уэт", def: "With a lot of water or rain.", audio: "audio/vocab/09.mp3" },
    { en: "sights", ru: "достопримечательности", tr: "сайтс", def: "Famous and interesting places in a city.", audio: "audio/vocab/10.mp3" },
    { en: "island", ru: "остров", tr: "АЙ-лэнд", def: "Land with water all around it.", audio: "audio/vocab/11.mp3" },
    { en: "bridge", ru: "мост", tr: "бридж", def: "A structure that lets you cross a river or road.", audio: "audio/vocab/12.mp3" },
    { en: "palace", ru: "дворец", tr: "ПЭ-лис", def: "A large beautiful house where a king lives.", audio: "audio/vocab/13.mp3" },
    { en: "king", ru: "король", tr: "кин", def: "A man who rules a country and its people.", audio: "audio/vocab/14.mp3" },
    { en: "language", ru: "язык", tr: "ЛЭН-гвидж", def: "Words that people use to speak and write.", audio: "audio/vocab/15.mp3" },
    { en: "climate", ru: "климат", tr: "КЛАЙ-мит", def: "The usual weather of a place over many years.", audio: "audio/vocab/16.mp3" }
  ],
  textAudio: { src: "audio/full-text-helio.mp3" },
  text: [
    "Great Britain is a country in the west of Europe. It is on an island, and the sea is all around it. England, Scotland and Wales are parts of Great Britain, and English is the main language.",
    "London is the capital of Great Britain. It is a very old and large city on the River Thames. Millions of people live and work there, and tourists from many countries visit it every year.",
    "London has many famous sights. Big Ben and the Houses of Parliament stand near the river. Tower Bridge is a symbol of the city, and the British Museum keeps treasures from all over the world.",
    "The king lives in Buckingham Palace in London. The government and parliament work in the capital too. Old traditions are important in Britain, and people respect them in everyday life and on holidays.",
    "London is a city of history, museums and old traditions.",
    "The climate of Great Britain is mild and wet. Winters are not very cold, and summers are not very hot. The weather changes quickly, so people often talk about rain and take an umbrella with them.",
    "Britain is famous for its universities. Oxford and Cambridge are old university cities with beautiful buildings and long traditions. Students from many countries come there to study science, history and the English language.",
    "British people love tea, parks and football. Red buses and black taxis are symbols of London streets. In parks, people walk, rest on the grass and enjoy green trees in the middle of the city.",
    "Great Britain is an interesting country to visit and to study. Its history, language and traditions help us understand English better. Many students dream to see London with their own eyes one day."
  ],
  outcomes: [
    { title: "Рассказывать о Великобритании", desc: "island, capital, language, climate." },
    { title: "Называть достопримечательности Лондона", desc: "sights, bridge, palace, museum." },
    { title: "Рассказывать о государстве и традициях", desc: "government, parliament, king, tradition." },
    { title: "Использовать 16 слов урока", desc: "в речи и в пересказе текста." },
    { title: "Отвечать на вопросы по тексту", desc: "True / False и вопросы для обсуждения." }
  ],
  homework: "Пересказ текста «Great Britain» с использованием слов урока.",
  discussion: [
    "Where is Great Britain?",
    "What is the capital of Great Britain?",
    "What famous sights are there in London?",
    "What is the climate of Great Britain like?",
    "Why do students come to Oxford and Cambridge?"
  ],
  /* Interactive tasks: 36 points total. Grade: 90–100% = 5, 75–89% = 4, 60–74% = 3, <60% = 2.
     Split: True/False 6, Matching 6, Diagram 6, Fill-the-gaps 4, Quiz 4, Logbook cloze 4, Find-the-mistake 3, Listen-and-choose 3. */
  tasks: {
    maxScore: 36,
    trueFalse: [
      { s: "Great Britain is on an island.", a: true },
      { s: "London stands on the River Thames.", a: true },
      { s: "The king lives in the British Museum.", a: false },
      { s: "The climate of Great Britain is mild and wet.", a: true },
      { s: "Oxford and Cambridge are university cities.", a: true },
      { s: "Winters in Britain are very cold.", a: false }
    ],
    matching: [
      { word: "capital", def: "the main city of a country, where the government works" },
      { word: "parliament", def: "the group of people who make laws for a country" },
      { word: "tradition", def: "an old custom that people keep for many years" },
      { word: "museum", def: "a building where old and interesting things are kept" },
      { word: "island", def: "land with water all around it" },
      { word: "climate", def: "the usual weather of a place over many years" }
    ],
    diagram: {
      title: "Великобритания и Лондон",
      markers: ["London", "Thames", "museum", "university", "capital", "tradition"],
      options: ["London", "Thames", "museum", "university", "capital", "tradition", "beach", "mountains"]
    },
    gaps: [
      { parts: ["London is the ", " of Great Britain."], options: ["capital", "island", "museum"], answer: "capital" },
      { parts: ["Tower Bridge is a ", " of the city."], options: ["symbol", "palace", "university"], answer: "symbol" },
      { parts: ["The climate of Great Britain is mild and ", "."], options: ["wet", "hot", "dry"], answer: "wet" },
      { parts: ["Oxford and Cambridge are old ", " cities."], options: ["university", "capital", "island"], answer: "university" }
    ],
    quiz: [
      { q: "What is the capital of Great Britain?", options: ["Oxford", "London", "Cambridge", "Edinburgh"], answer: 1 },
      { q: "On which river does London stand?", options: ["The Volga", "The Neva", "The Thames", "The Don"], answer: 2 },
      { q: "Where does the king live in London?", options: ["In the British Museum", "In Buckingham Palace", "On Tower Bridge", "In Oxford"], answer: 1 },
      { q: "What is the climate of Great Britain like?", options: ["Hot and dry", "Cold and snowy", "Mild and wet", "Very hot"], answer: 2 }
    ],
    logbook: {
      heading: "FRIDAY — MY LONDON DIARY",
      parts: ["Today we walked in ", "{0}", ", the capital of Great Britain. We saw Big Ben and crossed Tower ", "{1}", " over the Thames. Then we visited the British ", "{2}", " and saw old treasures. In the evening we drank tea, a famous British ", "{3}", "."],
      gaps: [
        { options: ["London", "Oxford", "Paris"], answer: "London" },
        { options: ["Bridge", "Palace", "Museum"], answer: "Bridge" },
        { options: ["Museum", "University", "Parliament"], answer: "Museum" },
        { options: ["tradition", "weather", "language"], answer: "tradition" }
      ]
    },
    findError: [
      { text: "London is the island of Great Britain.", wrong: "island", options: ["capital", "museum", "palace"], answer: 0 },
      { text: "The king lives in the British Museum in London.", wrong: "Museum", options: ["Palace", "Bridge", "University"], answer: 0 },
      { text: "The climate of Great Britain is mild and dry.", wrong: "dry", options: ["wet", "hot", "cold"], answer: 0 }
    ]
  },
  /* Site photos: [file, caption] per slot. Same photos as the presentation. */
  photos: {
    hero: ["oud17-tower-bridge.jpg", "Tower Bridge — Тауэрский мост"],
    spread: ["oud17-big-ben.jpg", "Big Ben — Биг-Бен"],
    vocabSide: ["oud17-bus.jpg", "red bus — красный автобус"],
    s2: [["oud17-tower-bridge.jpg", "Tower Bridge — Тауэрский мост"], ["oud17-big-ben.jpg", "Big Ben"]],
    s3: [["oud17-oxford.jpg", "Oxford university — Оксфордский университет"], ["oud17-museum.jpg", "British Museum — Британский музей"]],
    s4: [["oud17-big-ben.jpg", "Big Ben — Биг-Бен"], ["oud17-buckingham.jpg", "Buckingham Palace — Букингемский дворец"]],
    s5: [["oud17-bus.jpg", "red bus — красный автобус"], ["oud17-tower-bridge.jpg", "Tower Bridge"]],
    s6: [["oud17-museum.jpg", "British Museum — Британский музей"], ["oud17-oxford.jpg", "Oxford university"]]
  },
  pull: "“London is a city of history, museums and old traditions.”",
  slideTitles: {
    s2: "Great Britain — Великобритания",
    s3: "London sights — достопримечательности Лондона",
    s4: "an island country",
    s5: "capital and king",
    s6: "climate, universities, tea — климат, университеты, чай"
  },
  /* Remote copies of the same photos (Wikimedia Commons). */
  photoRemote: {
    "oud17-big-ben.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/97/Big_Ben_at_sunset_-_2014-10-27_17-30.jpg/1920px-Big_Ben_at_sunset_-_2014-10-27_17-30.jpg",
    "oud17-buckingham.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b4/Buckingham_Palace%2C_London_-_April_2009.jpg/1920px-Buckingham_Palace%2C_London_-_April_2009.jpg",
    "oud17-bus.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8a/2016-02_red_double-decker_bus_london_03.jpg/1920px-2016-02_red_double-decker_bus_london_03.jpg",
    "oud17-museum.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d5/Museo_Brit%C3%A1nico%2C_Londres%2C_Inglaterra%2C_2022-11-26%2C_DD_43.jpg/1920px-Museo_Brit%C3%A1nico%2C_Londres%2C_Inglaterra%2C_2022-11-26%2C_DD_43.jpg",
    "oud17-oxford.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6b/Oxford_university_The_Queen%27s_College_by_Fenlio.jpg/1920px-Oxford_university_The_Queen%27s_College_by_Fenlio.jpg",
    "oud17-tower-bridge.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/44/Tower_Bridge_London_Feb_2006.jpg/1920px-Tower_Bridge_London_Feb_2006.jpg"
  }
};
