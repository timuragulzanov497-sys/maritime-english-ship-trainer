/* Content for lesson 3.5 — Dangers. Abbreviations. English Charts.
   Single source of truth is CONTENT.md. Text, vocabulary, tasks and
   grading scale are copied from it exactly. */
window.ME_DATA = {
  topic: {
    id: "dangers-charts",
    code: "3.5",
    titleEn: "Dangers. Abbreviations. English Charts",
    titleRu: "Опасности. Сокращения. Английские морские карты",
    course: "СГ.02 Иностранный язык в профессиональной деятельности",
    spec: "26.02.03 Судовождение"
  },
  goals: [
    "Узнать опасности на карте и их обозначения.",
    "Освоить 16 новых слов по теме.",
    "Читать английскую морскую карту."
  ],
  vocab: [
    { en: "danger", ru: "опасность", tr: "ДЭЙН-джэр", def: "Something on the chart that can harm a ship.", audio: "audio/vocab/01.mp3" },
    { en: "rock", ru: "скала, камень", tr: "рок", def: "A hard stone in the sea that can damage ships.", audio: "audio/vocab/02.mp3" },
    { en: "reef", ru: "риф", tr: "риф", def: "A long line of rocks near the sea surface.", audio: "audio/vocab/03.mp3" },
    { en: "shoal", ru: "мель, отмель", tr: "шоул", def: "A shallow place where the depth is small.", audio: "audio/vocab/04.mp3" },
    { en: "wreck", ru: "затонувшее судно", tr: "рэк", def: "A sunken ship marked on the chart.", audio: "audio/vocab/05.mp3" },
    { en: "submerged rock", ru: "подводная скала", tr: "саб-МЁРДЖД рок", def: "A rock always under water that never shows.", audio: "audio/vocab/06.mp3" },
    { en: "awash rock", ru: "осыхающая скала", tr: "э-УОШ рок", def: "A rock covered at high water and seen at low water.", audio: "audio/vocab/07.mp3" },
    { en: "chart symbol", ru: "условное обозначение на карте", tr: "чарт СИМ-бэл", def: "A small sign on a chart for a danger.", audio: "audio/vocab/08.mp3" },
    { en: "danger line", ru: "линия опасности", tr: "ДЭЙН-джэр лайн", def: "A line around water that is not safe.", audio: "audio/vocab/09.mp3" },
    { en: "isolated danger", ru: "изолированная опасность", tr: "АЙ-со-лэй-тид ДЭЙН-джэр", def: "A single small danger standing alone in deep water.", audio: "audio/vocab/10.mp3" },
    { en: "caution", ru: "предупреждение (на карте)", tr: "КО-шэн", def: "A printed note on a chart that warns the navigator.", audio: "audio/vocab/11.mp3" },
    { en: "to run aground", ru: "сесть на мель", tr: "ту ран э-ГРАУНД", def: "For a ship to touch the bottom and stop.", audio: "audio/vocab/12.mp3" },
    { en: "grounding", ru: "посадка на мель", tr: "ГРАУН-динг", def: "When a ship touches the bottom and gets stuck.", audio: "audio/vocab/13.mp3" },
    { en: "under-keel clearance", ru: "запас воды под килем", tr: "АН-дэр-кил КЛИ-рэнс", def: "The depth of water under the keel of a ship.", audio: "audio/vocab/14.mp3" },
    { en: "sounding", ru: "промер глубины", tr: "САУН-динг", def: "A measure of the depth of water at a place.", audio: "audio/vocab/15.mp3" },
    { en: "to plot a position", ru: "наносить местоположение на карту", tr: "ту плот э по-ЗИ-шэн", def: "To mark the position of a ship on a chart.", audio: "audio/vocab/16.mp3" },
  ],
  textAudio: { src: "audio/full-text-helio.mp3" },
  text: [
    "A chart shows the sea bottom, the coast and the dangers. Rocks, reefs, shoals and wrecks are dangers for a ship, and every danger has its own chart symbol.",
    "A submerged rock is always under water and does not show. An awash rock is covered at high water and shows at low water. Both are marked on the chart, with the depth over them.",
    "A reef is a long line of rocks near the surface, and a shoal is a shallow place where the depth is less than around it. A wreck is a sunken ship, and it is marked with a cross or a wreck symbol.",
    "Dangers are often ringed by a danger line on the chart. Inside the line, the water is not safe, and the ship must keep clear of it.",
    "An isolated danger is a single small danger standing alone, such as a rock in deep water. It is marked with a special symbol, and the chart gives its depth.",
    "Some charts carry a caution — a printed note that warns the navigator. The caution may say that the depths are not surveyed, or that a wreck moves with the tide.",
    "Before a passage, the officer plots the course on the chart and checks the soundings along it. The depth under the keel must be enough at low water, so the officer works out the under-keel clearance.",
    "If the clearance is too small, the ship may run aground. A grounding can damage the hull and the propeller, and the ship may need a tug to pull her off.",
    "Charts use many abbreviations: Rk for rock, Wk for wreck, and Sh for shoal. The officer must know them to read an English chart."
  ],
  outcomes: [
    { title: "Называть опасности на карте", desc: "rock, reef, shoal, wreck, submerged rock, awash rock." },
    { title: "Объяснять обозначения опасностей", desc: "chart symbol, danger line, isolated danger, caution." },
    { title: "Проверять запас воды под килем", desc: "sounding, under-keel clearance, to plot a position." },
    { title: "Читать сокращения на карте", desc: "Rk, Wk, Sh and other chart abbreviations." },
    { title: "Использовать 16 слов урока", desc: "в речи, в пересказе текста и в ответах на вопросы." }
  ],
  homework: "Пересказ текста «Dangers. Abbreviations. English Charts» с использованием слов урока.",
  discussion: [
    "What is the difference between a submerged rock and an awash rock?",
    "Why is a danger line drawn around a group of dangers?",
    "What is an isolated danger, and how is it marked on the chart?",
    "Why must the officer check the under-keel clearance before a passage?",
    "What can happen if a ship runs aground?"
  ],
  /* Interactive tasks: 36 points total. Grade: 90–100% = 5, 75–89% = 4, 60–74% = 3, <60% = 2.
     Split: True/False 6, Matching 6, Diagram 6, Fill-the-gaps 4, Quiz 4, Logbook cloze 4, Find-the-mistake 3, Listen-and-choose 3. */
  tasks: {
    maxScore: 36,
    trueFalse: [
      { s: "A submerged rock is always under water.", a: true },
      { s: "An awash rock shows at high water.", a: false },
      { s: "A wreck is marked with a cross or a wreck symbol.", a: true },
      { s: "Inside a danger line, the water is safe.", a: false },
      { s: "A caution warns the navigator about the chart.", a: true },
      { s: "A grounding can damage the hull and the propeller.", a: true }
    ],
    matching: [
      { word: "reef", def: "a long line of rocks near the surface of the sea" },
      { word: "shoal", def: "a shallow place where the depth is less than around it" },
      { word: "wreck", def: "a sunken ship marked on the chart" },
      { word: "awash rock", def: "a rock covered at high water and showing at low water" },
      { word: "danger line", def: "a line on the chart around water that is not safe" },
      { word: "under-keel clearance", def: "the depth of water under the keel of a ship" }
    ],
    diagram: {
      title: "Опасности на карте",
      markers: ["rock", "reef", "shoal", "wreck", "danger line", "under-keel clearance"],
      options: ["rock", "reef", "shoal", "wreck", "danger line", "under-keel clearance", "caution", "sounding"]
    },
    gaps: [
      { parts: ["An awash rock is covered at high water and shows at ", "."], options: ["low water", "high water", "slack water"], answer: "low water" },
      { parts: ["Dangers are often ringed by a ", " on the chart."], options: ["danger line", "caution", "shoal"], answer: "danger line" },
      { parts: ["The depth under the keel must be enough at low water, so the officer works out the under-keel ", "."], options: ["clearance", "sounding", "caution"], answer: "clearance" },
      { parts: ["Charts use many abbreviations: Rk for rock, Wk for wreck, and Sh for ", "."], options: ["shoal", "ship", "shore"], answer: "shoal" }
    ],
    quiz: [
      { q: "Which danger is always under water?", options: ["An awash rock", "A submerged rock", "A reef", "A shoal"], answer: 1 },
      { q: "What is a shoal?", options: ["A sunken ship", "A shallow place with less depth than around it", "A line around dangerous water", "A printed warning on a chart"], answer: 1 },
      { q: "What must the officer work out before a passage?", options: ["The under-keel clearance", "The tidal bore", "The fog signal", "The swinging circle"], answer: 0 },
      { q: "What does the abbreviation Wk mean on a chart?", options: ["Rock", "Shoal", "Wreck", "Water"], answer: 2 }
    ],
    logbook: {
      heading: "14:10 UTC — DECK LOGBOOK ENTRY (M/V NORTHERN STAR)",
      parts: ["Vessel approaching the coastal passage. Course plotted on the chart, soundings checked along the track. A reef was sighted to starboard, marked by a ", "{0}", " on the chart. The least depth on the track is 11.5 metres; draft 8.5 metres, so the ", "{1}", " at low water will be 3.0 metres. A ", "{2}", " on the chart warns that the depths in the bay are not fully surveyed, so the Master ordered slow speed and a lookout on the bow. An isolated ", "{3}", " was passed at 14:35, with a depth of 4 metres over it. No grounding, no contact."],
      gaps: [
        { options: ["danger line", "caution", "shoal"], answer: "danger line" },
        { options: ["under-keel clearance", "sounding", "chart symbol"], answer: "under-keel clearance" },
        { options: ["caution", "danger line", "wreck"], answer: "caution" },
        { options: ["rock", "reef", "wreck"], answer: "rock" }
      ]
    },
    findError: [
      { text: "An awash rock is covered at low water.", wrong: "low", options: ["high", "slack", "spring"], answer: 0 },
      { text: "Inside the danger line, the water is safe, and the ship must keep clear of it.", wrong: "safe", options: ["not safe", "deep", "clear"], answer: 0 },
      { text: "A grounding can damage the hull and the propeller, and the ship may need a tug to push her off.", wrong: "push", options: ["pull", "tow", "drag"], answer: 0 }
    ]
  },
  /* Site photos: [file, caption] per slot. Same photos as the presentation. */
  photos: {
    hero: ["chart-table.jpg", "chart table — штурманский стол"],
    spread: ["chart-table-navy.jpg", "chart table — штурманский стол"],
    vocabSide: ["seal-rocks.jpg", "rocks — скалы"],
    s2: [["chart-table.jpg", "chart table — штурманский стол"], ["point-bonita.jpg", "rocks and lighthouse — скалы и маяк"]],
    s3: [["wreck-iredale.jpg", "wreck — затонувшее судно"], ["wreck-cabo.jpg", "wreck — затонувшее судно"]],
    s4: [["chart-table-navy.jpg", "chart table — штурманский стол"], ["seal-rocks.jpg", "rocks — скалы"]],
    s5: [["point-bonita.jpg", "rocks and lighthouse — скалы и маяк"], ["chart-table.jpg", "chart table — штурманский стол"]],
    s6: [["wreck-cabo.jpg", "wreck — затонувшее судно"], ["chart-table-navy.jpg", "chart table — штурманский стол"]]
  },
  pull: "“A chart shows the sea bottom, the coast and the dangers.”",
  slideTitles: {
    s2: "dangers — опасности",
    s3: "chart symbols — обозначения на карте",
    s4: "rocks, reefs and shoals",
    s5: "danger line and caution",
    s6: "under-keel clearance — запас под килем"
  },
  /* Remote copies of the same photos (Wikimedia Commons). */
  photoRemote: {
    "chart-table.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d0/Angoumois_-_Wheelhouse_-_Chart_table.jpg/1920px-Angoumois_-_Wheelhouse_-_Chart_table.jpg",
    "chart-table-navy.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0a/The_navigators_chart_table_%289529141549%29.jpg/1920px-The_navigators_chart_table_%289529141549%29.jpg",
    "seal-rocks.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/56/Seal_Rocks%2C_Ocean_Beach%2C_San_Francisco.jpg/1920px-Seal_Rocks%2C_Ocean_Beach%2C_San_Francisco.jpg",
    "point-bonita.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b9/Seal_Rocks_and_Point_Bonita_Lighthouse.jpg/1920px-Seal_Rocks_and_Point_Bonita_Lighthouse.jpg",
    "wreck-iredale.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ef/A_sunset_over_the_wreck_of_the_Peter_Iredale.jpg/1920px-A_sunset_over_the_wreck_of_the_Peter_Iredale.jpg",
    "wreck-cabo.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/47/Wreck_of_Cabo_de_Santa_Maria%2C_2010_December_-_4.jpg/1920px-Wreck_of_Cabo_de_Santa_Maria%2C_2010_December_-_4.jpg"
  }
};
