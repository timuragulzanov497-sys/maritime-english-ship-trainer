/* Content for lesson 3.4 — Tidal Streams.
   Single source of truth is CONTENT.md. Text, vocabulary, tasks and
   grading scale are copied from it exactly. */
window.ME_DATA = {
  topic: {
    id: "tides",
    code: "3.4",
    titleEn: "Tidal Streams",
    titleRu: "Приливо-отливные течения",
    course: "СГ.02 Иностранный язык в профессиональной деятельности",
    spec: "26.02.03 Судовождение"
  },
  goals: [
    "Узнать приливы, отливы и приливные течения.",
    "Освоить 16 новых слов по теме.",
    "Читать таблицу приливов и атлас течений."
  ],
  vocab: [
    { en: "tide", ru: "прилив, отлив", tr: "тайд", def: "The rise and fall of the sea each day.", audio: "audio/vocab/01.mp3" },
    { en: "high water", ru: "полная вода", tr: "хай УО-тэр", def: "The highest level of the sea at high tide.", audio: "audio/vocab/02.mp3" },
    { en: "low water", ru: "малая вода", tr: "лоу УО-тэр", def: "The lowest level of the sea at low tide.", audio: "audio/vocab/03.mp3" },
    { en: "tidal stream", ru: "приливо-отливное течение", tr: "ТАЙ-дэл стрим", def: "The water that moves with the rising tide.", audio: "audio/vocab/04.mp3" },
    { en: "flood tide", ru: "прилив (поток)", tr: "флад тайд", def: "The stream that runs in when the tide rises.", audio: "audio/vocab/05.mp3" },
    { en: "ebb tide", ru: "отлив (поток)", tr: "эб тайд", def: "The stream that runs out to sea at low tide.", audio: "audio/vocab/06.mp3" },
    { en: "slack water", ru: "смена течений, стоячая вода", tr: "слэк УО-тэр", def: "The short time when the tidal stream is still.", audio: "audio/vocab/07.mp3" },
    { en: "spring tide", ru: "сизигийный прилив", tr: "спринг тайд", def: "A tide with a large range near new moon.", audio: "audio/vocab/08.mp3" },
    { en: "neap tide", ru: "квадратурный прилив", tr: "нип тайд", def: "A tide with a small tidal range each month.", audio: "audio/vocab/09.mp3" },
    { en: "tidal range", ru: "величина прилива", tr: "ТАЙ-дэл рэйндж", def: "The difference between high water and low water.", audio: "audio/vocab/10.mp3" },
    { en: "tidal current", ru: "приливное течение", tr: "ТАЙ-дэл КА-рэнт", def: "The flow of water caused by the rising tide.", audio: "audio/vocab/11.mp3" },
    { en: "tidal atlas", ru: "атлас приливных течений", tr: "ТАЙ-дэл ЭТ-лэс", def: "A book of charts showing tidal streams each hour.", audio: "audio/vocab/12.mp3" },
    { en: "tide table", ru: "таблица приливов", tr: "тайд ТЭЙ-бэл", def: "A table giving high and low water times daily.", audio: "audio/vocab/13.mp3" },
    { en: "chart datum", ru: "нуль глубин", tr: "чарт ДЭЙ-тэм", def: "The low level used for depths on a chart.", audio: "audio/vocab/14.mp3" },
    { en: "tidal height", ru: "высота прилива", tr: "ТАЙ-дэл хайт", def: "The height of the tide above chart datum.", audio: "audio/vocab/15.mp3" },
    { en: "tidal bore", ru: "приливная волна (бор)", tr: "ТАЙ-дэл бор", def: "A wall of water running fast up a river.", audio: "audio/vocab/16.mp3" },
  ],
  textAudio: { src: "audio/full-text-helio.mp3" },
  text: [
    "The tide is the rise and fall of the sea, caused by the Moon and the Sun. Twice a day, the water rises to high water and falls to low water.",
    "The water that moves with the tide is called the tidal stream. When the tide rises, the flood tide runs into a harbour or up a river; when the tide falls, the ebb tide runs out to sea.",
    "Between flood and ebb, there is a short time of slack water, when the stream is weak or still. Then the stream turns and runs in the opposite direction.",
    "The tidal range is the difference in height between high water and low water. At spring tides, near new moon and full moon, the range is large; at neap tides, the range is small.",
    "A strong tidal stream can carry a ship off her course, so the navigator must know its direction and rate. The tidal atlas shows the streams for every hour of the tide, with arrows and figures.",
    "The tide table gives the times and heights of high water and low water for a port. The heights are measured from chart datum — the low level used on the chart for depths.",
    "Before entering a shallow harbour, the officer checks the tidal height. The depth of water is the charted depth plus the height of tide, and it must be more than the draft of the ship.",
    "In some rivers, the flood tide comes as a wall of water called a tidal bore. It runs fast up the river, and small boats must keep clear of it.",
    "Tides and tidal streams change every day, so the navigator checks the tide table and the tidal atlas for every passage — and the ship stays in deep water."
  ],
  outcomes: [
    { title: "Называть приливы и течения", desc: "tide, high water, low water, tidal stream, flood tide, ebb tide." },
    { title: "Объяснять сизигийные и квадратурные приливы", desc: "spring tide, neap tide, tidal range, slack water." },
    { title: "Читать таблицу приливов", desc: "tide table, tidal height, chart datum." },
    { title: "Читать атлас приливных течений", desc: "tidal atlas, direction and rate of the stream." },
    { title: "Использовать 16 слов урока", desc: "в речи, в пересказе текста и в ответах на вопросы." }
  ],
  homework: "Пересказ текста «Tidal Streams» с использованием слов урока.",
  discussion: [
    "What causes the tide, and how often does the water rise and fall?",
    "What is the difference between the flood tide and the ebb tide?",
    "When is the tidal range large, and when is it small?",
    "Why must a navigator know the direction and rate of a tidal stream?",
    "How does the officer check that there is enough water to enter a harbour?"
  ],
  /* Interactive tasks: 36 points total. Grade: 90–100% = 5, 75–89% = 4, 60–74% = 3, <60% = 2.
     Split: True/False 6, Matching 6, Diagram 6, Fill-the-gaps 4, Quiz 4, Logbook cloze 4, Find-the-mistake 3, Listen-and-choose 3. */
  tasks: {
    maxScore: 36,
    trueFalse: [
      { s: "The tide is caused by the Moon and the Sun.", a: true },
      { s: "The flood tide runs out to sea.", a: false },
      { s: "At slack water, the stream is weak or still.", a: true },
      { s: "At spring tides, the tidal range is small.", a: false },
      { s: "Tidal heights are measured from chart datum.", a: true },
      { s: "A tidal bore runs slowly up a river.", a: false }
    ],
    matching: [
      { word: "tide", def: "the rise and fall of the sea, caused by the Moon and the Sun" },
      { word: "flood tide", def: "the stream that runs in when the tide rises" },
      { word: "ebb tide", def: "the stream that runs out to sea when the tide falls" },
      { word: "slack water", def: "the short time between flood and ebb, when the stream is still" },
      { word: "spring tide", def: "a tide with a large range, near new moon and full moon" },
      { word: "chart datum", def: "the low level used on the chart for depths" }
    ],
    diagram: {
      title: "Прилив и течение",
      markers: ["tide", "flood tide", "ebb tide", "slack water", "spring tide", "tide table"],
      options: ["tide", "flood tide", "ebb tide", "slack water", "spring tide", "tide table", "tidal bore", "chart datum"]
    },
    gaps: [
      { parts: ["When the tide rises, the ", " runs into a harbour or up a river."], options: ["flood tide", "ebb tide", "slack water"], answer: "flood tide" },
      { parts: ["Between flood and ebb, there is a short time of ", ", when the stream is weak or still."], options: ["slack water", "spring tide", "tidal bore"], answer: "slack water" },
      { parts: ["At spring tides, near new moon and full moon, the ", " is large."], options: ["range", "bore", "height"], answer: "range" },
      { parts: ["The depth of water is the charted depth plus the height of tide, and it must be more than the ", " of the ship."], options: ["draft", "beam", "range"], answer: "draft" }
    ],
    quiz: [
      { q: "How often does the water rise to high water?", options: ["Once a week", "Twice a day", "Once a month", "Once an hour"], answer: 1 },
      { q: "What does the tidal atlas show?", options: ["The streams for every hour of the tide", "The depths on the chart", "The times of high water only", "The names of the ports"], answer: 0 },
      { q: "When is the tidal range small?", options: ["At spring tides", "At neap tides", "At high water", "At slack water"], answer: 1 },
      { q: "What is a tidal bore?", options: ["A wall of water that runs fast up a river", "A slow stream at slack water", "A table of tides", "A low level on the chart"], answer: 0 }
    ],
    logbook: {
      heading: "11:20 UTC — DECK LOGBOOK ENTRY (M/V NORTHERN STAR)",
      parts: ["Vessel at anchor in the river mouth, waiting for the tide. High water is predicted at 13:05, with a tidal height of 4.2 metres above ", "{0}", ". The charted depth at the berth is 6.0 metres, so the depth at high water will be 10.2 metres — enough for the draft of 8.5 metres. The ", "{1}", " is now running out to sea at 2 knots, and the ship is swinging to it. Slack water is expected at about 13:30, and then the ", "{2}", " will run in. The tidal ", "{3}", " was checked for the passage, and the Master approved the plan to enter at 14:00."],
      gaps: [
        { options: ["chart datum", "slack water", "spring tide"], answer: "chart datum" },
        { options: ["ebb tide", "flood tide", "tidal bore"], answer: "ebb tide" },
        { options: ["flood tide", "ebb tide", "tidal bore"], answer: "flood tide" },
        { options: ["atlas", "table", "range"], answer: "atlas" }
      ]
    },
    findError: [
      { text: "Between flood and ebb, there is a short time of spring tide, when the stream is weak or still.", wrong: "spring", options: ["slack water", "neap tide", "tidal bore"], answer: 0 },
      { text: "At spring tides, near new moon and full moon, the tidal range is small.", wrong: "small", options: ["large", "weak", "low"], answer: 0 },
      { text: "The depth of water is the charted depth minus the height of tide, and it must be more than the draft of the ship.", wrong: "minus", options: ["plus", "times", "over"], answer: 0 }
    ]
  },
  /* Site photos: [file, caption] per slot. Same photos as the presentation. */
  photos: {
    hero: ["low-tide-tenby.jpg", "low tide — малая вода"],
    spread: ["mont-st-michel.jpg", "low tide at Mont Saint-Michel — отлив"],
    vocabSide: ["mud-flats.jpg", "mud flats at low tide — илистые отмели"],
    s2: [["low-tide-tenby.jpg", "low tide — малая вода"], ["tide-gauge.jpg", "tide gauge house — пост наблюдения за приливом"]],
    s3: [["severn-bore.jpg", "tidal bore — приливная волна"], ["pegel-bensersiel.jpg", "tide gauge — уровнемер прилива"]],
    s4: [["mont-st-michel.jpg", "low tide at Mont Saint-Michel — отлив"], ["mud-flats.jpg", "mud flats at low tide — илистые отмели"]],
    s5: [["tide-gauge.jpg", "tide gauge house — пост наблюдения за приливом"], ["low-tide-tenby.jpg", "low tide — малая вода"]],
    s6: [["pegel-bensersiel.jpg", "tide gauge — уровнемер прилива"], ["mont-st-michel.jpg", "low tide at Mont Saint-Michel — отлив"]]
  },
  pull: "“A strong tidal stream can carry a ship off her course, so the navigator must know its direction and rate.”",
  slideTitles: {
    s2: "tides — приливы",
    s3: "spring and neap tides — сизигии и квадратуры",
    s4: "flood and ebb",
    s5: "tide table and chart datum",
    s6: "tidal bore — приливная волна"
  },
  /* Remote copies of the same photos (Wikimedia Commons). */
  photoRemote: {
    "low-tide-tenby.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d5/Low_tide_at_Tenby%2C_United_Kingdom.jpg/1920px-Low_tide_at_Tenby%2C_United_Kingdom.jpg",
    "mont-st-michel.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a1/Mont_St_Michel_during_low_tide.jpg/1920px-Mont_St_Michel_during_low_tide.jpg",
    "mud-flats.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e8/Mud_flats_at_low_tide_-_geograph.org.uk_-_4122343.jpg/1920px-Mud_flats_at_low_tide_-_geograph.org.uk_-_4122343.jpg",
    "tide-gauge.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8e/Ordnance_Survey_Tide_Gauge_House%2C_Dunbar_Harbour%2C_East_Lothian.jpg/1920px-Ordnance_Survey_Tide_Gauge_House%2C_Dunbar_Harbour%2C_East_Lothian.jpg",
    "severn-bore.jpg": "https://upload.wikimedia.org/wikipedia/commons/e/ee/Severn_Bore_looking_SW_from_Garden_Cliff_01.jpg",
    "pegel-bensersiel.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3a/Pegel_Bensersiel_1988.jpg/1920px-Pegel_Bensersiel_1988.jpg"
  }
};
