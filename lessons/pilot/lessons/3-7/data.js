/* Content for lesson 3.7 — Mooring.
   Single source of truth is CONTENT.md. Text, vocabulary, tasks and
   grading scale are copied from it exactly. */
window.ME_DATA = {
  topic: {
    id: "mooring",
    code: "3.7",
    titleEn: "Mooring",
    titleRu: "Швартовка",
    course: "СГ.02 Иностранный язык в профессиональной деятельности",
    spec: "26.02.03 Судовождение"
  },
  goals: [
    "Узнать, как судно швартуется к причалу.",
    "Освоить 16 новых слов по теме.",
    "Рассказать о швартовных концах и командах."
  ],
  vocab: [
    { en: "mooring", ru: "швартовка", tr: "МУ-ринг", def: "The work of securing a ship to a berth.", audio: "audio/vocab/01.mp3" },
    { en: "mooring line", ru: "швартовный конец", tr: "МУ-ринг лайн", def: "A rope that holds a ship to the quay.", audio: "audio/vocab/02.mp3" },
    { en: "head line", ru: "носовой швартов", tr: "хед лайн", def: "A mooring line that runs from the bow.", audio: "audio/vocab/03.mp3" },
    { en: "stern line", ru: "кормовой швартов", tr: "стён лайн", def: "A mooring line that runs from the stern.", audio: "audio/vocab/04.mp3" },
    { en: "breast line", ru: "прижимной швартов", tr: "брест лайн", def: "A line that holds the ship close to the quay.", audio: "audio/vocab/05.mp3" },
    { en: "spring", ru: "шпринг", tr: "спринг", def: "A line that stops the ship moving ahead or astern.", audio: "audio/vocab/06.mp3" },
    { en: "bollard", ru: "швартовная тумба, кнехт", tr: "БО-лард", def: "A strong steel post for mooring lines on the quay.", audio: "audio/vocab/07.mp3" },
    { en: "fender", ru: "кранец", tr: "ФЭН-дэр", def: "A cushion that protects the hull from the quay.", audio: "audio/vocab/08.mp3" },
    { en: "to make fast", ru: "крепить (швартовы)", tr: "ту мэйк фаст", def: "To fix a mooring line firmly to a bollard.", audio: "audio/vocab/09.mp3" },
    { en: "to let go", ru: "отдавать (швартовы)", tr: "ту лет гоу", def: "To release a mooring line from the bollard.", audio: "audio/vocab/10.mp3" },
    { en: "to heave in", ru: "выбирать (швартов)", tr: "ту хив ин", def: "To pull a mooring line in with a winch.", audio: "audio/vocab/11.mp3" },
    { en: "berth", ru: "причал, место у причала", tr: "бёс", def: "A place at a quay where a ship moors.", audio: "audio/vocab/12.mp3" },
    { en: "quay", ru: "причальная стенка", tr: "ки", def: "A stone wall where ships moor to load cargo.", audio: "audio/vocab/13.mp3" },
    { en: "tug assistance", ru: "помощь буксира", tr: "таг э-СИС-тэнс", def: "Help from a tug when mooring in strong wind.", audio: "audio/vocab/14.mp3" },
    { en: "all fast", ru: "«всё закреплено»", tr: "ол фаст", def: "The report that all mooring lines are secured.", audio: "audio/vocab/15.mp3" },
    { en: "mooring station", ru: "швартовная станция", tr: "МУ-ринг СТЭЙ-шэн", def: "The place fore or aft where the mooring party works.", audio: "audio/vocab/16.mp3" },
  ],
  textAudio: { src: "audio/full-text-helio.mp3" },
  text: [
    "Mooring is the work of securing a ship to a berth. Mooring is done at every port call. The ship comes alongside the quay, and the crew sends the mooring lines ashore.",
    "Each mooring line has its own name and its own job. The head line runs from the bow, the stern line runs from the stern, and the breast lines hold the ship close to the quay.",
    "The springs stop the ship from moving ahead or astern. A forward spring runs from the bow aft, and an aft spring runs from the stern forward.",
    "On the quay, the lines are made fast to bollards — strong steel posts. On board, the lines run through fairleads and are held on the mooring winch.",
    "Fenders hang on the side of the ship and protect her hull from the quay. The fenders are made of rope or rubber. Without fenders, the steel hull would strike the concrete wall.",
    "The mooring party works at the mooring stations, fore and aft. On the order 'Heave in!', the winch heaves in the line; on the order 'Let go!', the line is let go.",
    "The officer of the watch directs the mooring from the bridge, and the Master gives the orders by radio. Tug assistance is used when the wind is strong or the berth is tight.",
    "When all lines are fast and the ship does not move, the officer reports 'All fast fore and aft'. The gangway is rigged. Then the engine is stopped, and the ship is ready for cargo work.",
    "A good mooring keeps the ship safe in wind and tide. The crew checks the lines often, because the tide changes the tension in them. In a strong wind, the crew puts out extra lines."
  ],
  outcomes: [
    { title: "Называть швартовные концы", desc: "head line, stern line, breast line, spring, mooring line." },
    { title: "Рассказывать о швартовке", desc: "mooring, berth, quay, bollard, fender, mooring station." },
    { title: "Называть команды швартовки", desc: "to heave in, to let go, to make fast, all fast." },
    { title: "Объяснять роль буксира", desc: "tug assistance in strong wind or at a tight berth." },
    { title: "Использовать 16 слов урока", desc: "в речи, в пересказе текста и в ответах на вопросы." }
  ],
  homework: "Пересказ текста «Mooring» с использованием слов урока.",
  discussion: [
    "What is mooring, and where does a ship moor?",
    "What is the job of the head line, the stern line and the breast lines?",
    "What do the springs stop the ship from doing?",
    "Why are fenders hung on the side of the ship?",
    "When does the officer report 'All fast fore and aft'?"
  ],
  /* Interactive tasks: 36 points total. Grade: 90–100% = 5, 75–89% = 4, 60–74% = 3, <60% = 2.
     Split: True/False 6, Matching 6, Diagram 6, Fill-the-gaps 4, Quiz 4, Logbook cloze 4, Find-the-mistake 3, Listen-and-choose 3. */
  tasks: {
    maxScore: 36,
    trueFalse: [
      { s: "Mooring is the work of securing a ship to a berth.", a: true },
      { s: "The head line runs from the stern.", a: false },
      { s: "The springs stop the ship from moving ahead or astern.", a: true },
      { s: "Mooring lines are made fast to bollards on the quay.", a: true },
      { s: "Fenders protect the hull from the quay.", a: true },
      { s: "'All fast fore and aft' is reported before the lines are fast.", a: false }
    ],
    matching: [
      { word: "head line", def: "a mooring line that runs from the bow of the ship" },
      { word: "stern line", def: "a mooring line that runs from the stern of the ship" },
      { word: "spring", def: "a mooring line that stops the ship from moving ahead or astern" },
      { word: "bollard", def: "a strong steel post on the quay for mooring lines" },
      { word: "fender", def: "a cushion that protects the hull from the quay" },
      { word: "mooring station", def: "the place fore or aft where the mooring party works" }
    ],
    diagram: {
      title: "Швартовка к причалу",
      markers: ["mooring", "head line", "stern line", "spring", "bollard", "fender"],
      options: ["mooring", "head line", "stern line", "spring", "bollard", "fender", "quay", "berth"]
    },
    gaps: [
      { parts: ["The head line runs from the bow, the stern line runs from the stern, and the ", " hold the ship close to the quay."], options: ["breast lines", "springs", "fenders"], answer: "breast lines" },
      { parts: ["A forward spring runs from the bow aft, and an aft spring runs from the stern ", "."], options: ["forward", "ashore", "astern"], answer: "forward" },
      { parts: ["On the quay, the lines are made fast to ", " — strong steel posts."], options: ["bollards", "fenders", "winches"], answer: "bollards" },
      { parts: ["When all lines are fast and the ship does not move, the officer reports '", " fore and aft'."], options: ["All fast", "Let go", "Heave in"], answer: "All fast" }
    ],
    quiz: [
      { q: "What do the breast lines do?", options: ["They hold the ship close to the quay", "They stop the ship from moving ahead", "They lift the gangway", "They protect the hull"], answer: 0 },
      { q: "Where are mooring lines made fast ashore?", options: ["To bollards", "To fenders", "To the gangway", "To the winch"], answer: 0 },
      { q: "What does the order 'Heave in!' mean?", options: ["Let the line go", "Pull the line in", "Make the line fast", "Rig the gangway"], answer: 1 },
      { q: "When is tug assistance used?", options: ["When the wind is strong or the berth is tight", "When the tide is slack", "When the lines are fast", "When the gangway is rigged"], answer: 0 }
    ],
    logbook: {
      heading: "16:40 UTC — DECK LOGBOOK ENTRY (M/V NORTHERN STAR)",
      parts: ["Vessel alongside berth 4 at 16:20, with tug assistance in a strong wind. Head line and stern line sent ashore first, then the breast lines and the ", "{0}", ". Fenders rigged on the starboard side before coming alongside. At 16:40 the officer reported '", "{1}", "' — all lines fast fore and aft. The gangway was rigged at 16:50, and cargo work began at 17:00. The crew was ordered to check the ", "{2}", " every hour, because the tide was falling and the tension in the lines was changing. The Master was informed that the ship was secure at the ", "{3}", "."],
      gaps: [
        { options: ["springs", "bollards", "fenders"], answer: "springs" },
        { options: ["All fast", "Let go", "Heave in"], answer: "All fast" },
        { options: ["mooring lines", "breast lines", "gangway"], answer: "mooring lines" },
        { options: ["berth", "quay", "lock"], answer: "berth" }
      ]
    },
    findError: [
      { text: "The head line runs from the stern.", wrong: "stern", options: ["bow", "quay", "winch"], answer: 0 },
      { text: "Fenders hang on the deck of the ship and protect her hull from the quay.", wrong: "deck", options: ["side", "bow", "bridge"], answer: 0 },
      { text: "The springs stop the ship from moving ashore or astern.", wrong: "ashore", options: ["ahead", "aloft", "abeam"], answer: 0 }
    ]
  },
  /* Site photos: [file, caption] per slot. Same photos as the presentation. */
  photos: {
    hero: ["mooring-freedom.jpg", "mooring lines — швартовные концы"],
    spread: ["apl-turkey.jpg", "ship at berth — судно у причала"],
    vocabSide: ["brilliant-ace.jpg", "ship at berth — судно у причала"],
    s2: [["mooring-freedom.jpg", "mooring lines — швартовные концы"], ["bollard-rotterdam.jpg", "mooring bollard — швартовная тумба"]],
    s3: [["bollard-sunset.jpg", "mooring bollard — швартовная тумба"], ["kv-bergen.jpg", "ship moored — судно на швартовах"]],
    s4: [["apl-turkey.jpg", "ship at berth — судно у причала"], ["brilliant-ace.jpg", "ship at berth — судно у причала"]],
    s5: [["bollard-rotterdam.jpg", "mooring bollard — швартовная тумба"], ["mooring-freedom.jpg", "mooring lines — швартовные концы"]],
    s6: [["kv-bergen.jpg", "ship moored — судно на швартовах"], ["apl-turkey.jpg", "ship at berth — судно у причала"]]
  },
  pull: "“A good mooring keeps the ship safe in wind and tide.”",
  slideTitles: {
    s2: "mooring lines — швартовные концы",
    s3: "bollards and fenders — тумбы и кранцы",
    s4: "lines and springs",
    s5: "mooring party and tugs",
    s6: "all fast — швартовка окончена"
  },
  /* Remote copies of the same photos (Wikimedia Commons). */
  photoRemote: {
    "mooring-freedom.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/83/US_Navy_081121-N-5549O-252_The_crew_of_the_littoral_combat_ship_USS_Freedom_%28LCS_1%29_prepare_mooring_lines_as_the_ship_positions_to_berth_along_the_St._Lawrence_River_in_Quebec_City.jpg/1920px-thumbnail.jpg",
    "apl-turkey.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e1/APL_Turkey%2C_Fremantle%2C_2019_%2801%29.jpg/1920px-APL_Turkey%2C_Fremantle%2C_2019_%2801%29.jpg",
    "brilliant-ace.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f1/Brilliant_Ace%2C_Fremantle%2C_2017_%2801%29.jpg/1920px-Brilliant_Ace%2C_Fremantle%2C_2017_%2801%29.jpg",
    "bollard-rotterdam.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/62/Mooring_bollard_-_Merwehaven_-_Nieuw-Mathenesse_-_Rotterdam.jpg/1920px-Mooring_bollard_-_Merwehaven_-_Nieuw-Mathenesse_-_Rotterdam.jpg",
    "bollard-sunset.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/82/Mooring_bollard_at_sunset%2C_Lyme_Regis.jpg/1920px-Mooring_bollard_at_sunset%2C_Lyme_Regis.jpg",
    "kv-bergen.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1e/KV_Bergen_W341_moored_in_Lysekil.jpg/1920px-KV_Bergen_W341_moored_in_Lysekil.jpg"
  }
};
