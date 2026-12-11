/* Content for lesson 2.6 — Anchoring and Mooring Orders.
   Single source of truth is CONTENT.md. Text, vocabulary, tasks and
   grading scale are copied from it exactly. */
window.ME_DATA = {
  topic: {
    id: "anchoring-orders",
    code: "2.6",
    titleEn: "Anchoring and Mooring Orders",
    titleRu: "Команды у якоря. Команды швартовки",
    course: "СГ.02 Иностранный язык в профессиональной деятельности",
    spec: "26.02.03 Судовождение"
  },
  goals: [
    "Узнать команды у якоря и при швартовке.",
    "Освоить 16 новых слов по теме.",
    "Отдавать команды на баке и у причала."
  ],
  vocab: [
    { en: "to let go the anchor", ru: "отдавать якорь", tr: "ту лет гоу зэ ЭН-кэр", def: "To drop the anchor to the sea bottom.", audio: "audio/vocab/01.mp3" },
    { en: "anchor", ru: "якорь", tr: "ЭН-кэр", def: "A heavy iron hook that holds a ship in place.", audio: "audio/vocab/02.mp3" },
    { en: "anchor chain", ru: "якорная цепь", tr: "ЭН-кэр чэйн", def: "The chain that joins the anchor to the ship.", audio: "audio/vocab/03.mp3" },
    { en: "windlass", ru: "якорный шпиль, брашпиль", tr: "УИНД-лэс", def: "The machine that lowers and heaves up the anchor.", audio: "audio/vocab/04.mp3" },
    { en: "to heave up", ru: "выбирать, поднимать", tr: "ту хив ап", def: "To raise the anchor from the sea bottom.", audio: "audio/vocab/05.mp3" },
    { en: "anchor aweigh", ru: "якорь чист", tr: "ЭН-кэр э-УЭЙ", def: "The report that the anchor is off the bottom.", audio: "audio/vocab/06.mp3" },
    { en: "mooring line", ru: "швартовный конец", tr: "МУ-рин лайн", def: "A rope that secures a ship to the quay.", audio: "audio/vocab/07.mp3" },
    { en: "forecastle", ru: "полубак", tr: "ФО-касл", def: "The forward part of the deck where mooring is done.", audio: "audio/vocab/08.mp3" },
    { en: "headline", ru: "носовой швартов", tr: "ХЭД-лайн", def: "The first mooring line sent ashore from the bow.", audio: "audio/vocab/09.mp3" },
    { en: "bollard", ru: "кнехт, пал", tr: "БО-лард", def: "A strong post on the quay for making lines fast.", audio: "audio/vocab/10.mp3" },
    { en: "to make fast", ru: "пришвартовать, закрепить", tr: "ту мэйк фаст", def: "To secure a mooring line on a bollard.", audio: "audio/vocab/11.mp3" },
    { en: "all fast fore and aft", ru: "всё закреплено", tr: "ол фаст фор энд афт", def: "The report that all lines are secured at both ends.", audio: "audio/vocab/12.mp3" },
    { en: "to single up", ru: "оставлять по одному концу", tr: "ту СИН-гэл ап", def: "To leave only one line at each end before sailing.", audio: "audio/vocab/13.mp3" },
    { en: "tension", ru: "натяжение", tr: "ТЭН-шэн", def: "The force that pulls a mooring line tight.", audio: "audio/vocab/14.mp3" },
    { en: "to snap", ru: "лопнуть, оборваться", tr: "ту снэп", def: "To break suddenly when the pull is too strong.", audio: "audio/vocab/15.mp3" },
    { en: "quay", ru: "причал", tr: "ки", def: "A stone platform where ships moor in a port.", audio: "audio/vocab/16.mp3" }
  ],
  textAudio: { src: "audio/full-text-helio.mp3" },
  text: [
    "Before a ship enters a port, she often waits at anchor. The officer of the watch orders 'Let go the anchor', and the anchor falls to the sea bottom and holds the ship. In bad weather, the anchor and the chain must hold the ship against wind and current.",
    "The anchor is joined to the ship by the anchor chain, which runs through the windlass. The windlass lowers the anchor and heaves it up again when the ship sails.",
    "The anchoring orders are short. 'Let go the starboard anchor' means drop the right anchor, and 'heave up the anchor' means raise it. 'Anchor aweigh' means the anchor is off the bottom.",
    "In port, the ship is made fast to the quay with mooring lines. The mooring orders are given by the officer on the forecastle, and the crew handles the lines.",
    "'Send out the headline' means pass the first line ashore, and 'heave in the line' means pull it tight. 'Make fast' means secure the line on the bollard.",
    "When all lines are fast, the officer reports 'All fast fore and aft'. The Master is told that the ship is secured, and the engines may be stopped.",
    "Mooring is hard and dangerous work: the lines are heavy, and a line under tension can snap. The crew must wear helmets and gloves and stand clear of the lines.",
    "Before departure, the orders are given in reverse: 'Let go the lines', 'single up' and 'heave away'. The tugs pull the ship from the quay, and she sails out to sea. The officer on the forecastle watches the lines, and the Master watches the tugs and the quay.",
    "Good anchoring and mooring need clear orders, a strong crew and a careful watch."
  ],
  outcomes: [
    { title: "Называть команды у якоря", desc: "to let go the anchor, anchor, windlass, to heave up, anchor aweigh." },
    { title: "Называть команды швартовки", desc: "mooring line, headline, bollard, to make fast, to single up." },
    { title: "Рассказывать о безопасности при швартовке", desc: "tension, to snap, forecastle, quay." },
    { title: "Использовать 16 слов урока", desc: "в речи и в пересказе текста." },
    { title: "Отвечать на вопросы по тексту", desc: "True / False и вопросы для обсуждения." }
  ],
  homework: "Пересказ текста «Anchoring and Mooring Orders» с использованием слов урока.",
  discussion: [
    "Why does a ship wait at anchor before entering a port?",
    "What does 'let go the anchor' mean?",
    "What is the windlass used for?",
    "What does 'all fast fore and aft' mean?",
    "Why is mooring dangerous work?"
  ],
  /* Interactive tasks: 36 points total. Grade: 90–100% = 5, 75–89% = 4, 60–74% = 3, <60% = 2.
     Split: True/False 6, Matching 6, Diagram 6, Fill-the-gaps 4, Quiz 4, Logbook cloze 4, Find-the-mistake 3, Listen-and-choose 3. */
  tasks: {
    maxScore: 36,
    trueFalse: [
      { s: "The anchor holds the ship to the sea bottom.", a: true },
      { s: "The windlass lowers the anchor and heaves it up again.", a: true },
      { s: "'Anchor aweigh' means the anchor is on the bottom.", a: false },
      { s: "Mooring lines are handled by the officer on the forecastle.", a: false },
      { s: "A line under tension can snap.", a: true },
      { s: "Before departure, the lines are let go and the tugs pull the ship from the quay.", a: true }
    ],
    matching: [
      { word: "windlass", def: "the machine that lowers and heaves up the anchor" },
      { word: "anchor aweigh", def: "the report that the anchor is off the bottom" },
      { word: "headline", def: "the first mooring line sent ashore from the bow" },
      { word: "bollard", def: "a strong post on the quay for making fast a line" },
      { word: "tension", def: "the force that pulls a line tight" },
      { word: "to single up", def: "to leave only one line at each end before departure" }
    ],
    diagram: {
      title: "Якорь и швартовка",
      markers: ["anchor", "windlass", "anchor chain", "headline", "bollard", "all fast fore and aft"],
      options: ["anchor", "windlass", "anchor chain", "headline", "bollard", "all fast fore and aft", "quay", "tension"]
    },
    gaps: [
      { parts: ["The officer of the watch orders 'Let go the anchor', and the anchor falls to the sea bottom and ", " the ship."], options: ["holds", "pushes", "stops"], answer: "holds" },
      { parts: ["The anchor is joined to the ship by the anchor chain, which runs through the ", "."], options: ["windlass", "bollard", "quay"], answer: "windlass" },
      { parts: ["'Send out the headline' means pass the first line ashore, and 'heave in the line' means pull it ", "."], options: ["tight", "fast", "slow"], answer: "tight" },
      { parts: ["When all lines are fast, the officer reports 'All fast fore and ", "'."], options: ["aft", "ahead", "astern"], answer: "aft" }
    ],
    quiz: [
      { q: "What holds the ship at anchor?", options: ["The anchor on the sea bottom", "The mooring lines", "The windlass", "The tugs"], answer: 0 },
      { q: "What does 'anchor aweigh' mean?", options: ["The anchor is off the bottom", "The anchor is on the bottom", "The anchor is lost", "The anchor chain is broken"], answer: 0 },
      { q: "What is a bollard?", options: ["A strong post on the quay for making fast a line", "A mooring line from the bow", "The machine that heaves up the anchor", "A safety helmet"], answer: 0 },
      { q: "Why must the crew wear helmets and gloves?", options: ["A line under tension can snap", "The wind is strong", "The anchor is heavy", "The quay is wet"], answer: 0 }
    ],
    logbook: {
      heading: "10:00 UTC — DECK LOGBOOK ENTRY (M/V NORTHERN STAR)",
      parts: ["Vessel at anchor in the roads. At 09:15 the officer ordered 'let go the anchor' and the ", "{0}", " held the ship. At 10:00 the windlass began to ", "{1}", " the anchor for entering port. Mooring party mustered on the ", "{2}", ". Headline and stern line ready. The Master ordered all hands to wear helmets, because a line under ", "{3}", " can snap."],
      gaps: [
        { options: ["anchor", "windlass", "quay"], answer: "anchor" },
        { options: ["heave up", "let go", "make fast"], answer: "heave up" },
        { options: ["forecastle", "bridge", "engine room"], answer: "forecastle" },
        { options: ["tension", "tide", "fog"], answer: "tension" }
      ]
    },
    findError: [
      { text: "The anchor is joined to the ship by the anchor chain, which runs through the bollard.", wrong: "bollard", options: ["windlass", "quay", "tug"], answer: 0 },
      { text: "'Let go the starboard anchor' means drop the left anchor, and 'heave up the anchor' means raise it.", wrong: "left", options: ["right", "heavy", "first"], answer: 0 },
      { text: "When all lines are fast, the officer reports 'All fast fore and ahead'.", wrong: "ahead", options: ["aft", "astern", "aloft"], answer: 0 }
    ]
  },
  /* Site photos: [file, caption] per slot. Same photos as the presentation. */
  photos: {
    hero: ["anchor.jpg", "anchor — якорь"],
    spread: ["windlass.jpg", "anchor windlass — брашпиль"],
    vocabSide: ["mooring.jpg", "mooring — швартовка"],
    s2: [["anchor.jpg", "anchor — якорь"], ["mooring.jpg", "mooring"]],
    s3: [["windlass.jpg", "anchor windlass"], ["cadets-on-deck.jpg", "cadets on deck"]],
    s4: [["mooring.jpg", "mooring — швартовка"], ["tugboat.jpg", "tugboat"]],
    s5: [["anchor.jpg", "anchor — якорь"], ["windlass.jpg", "anchor windlass"]],
    s6: [["ship-at-sea.jpg", "ship at sea — судно в море"], ["cadets-on-deck.jpg", "cadets on deck"]]
  },
  pull: "“Good anchoring and mooring need clear orders, a strong crew and a careful watch.”",
  slideTitles: {
    s2: "anchoring — постановка на якорь",
    s3: "mooring — швартовка",
    s4: "at anchor",
    s5: "mooring lines",
    s6: "safety and departure — безопасность"
  },
  /* Remote copies of the same photos (Wikimedia Commons). */
  photoRemote: {
    "anchor.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2d/Stockless_Anchor_without_Chain_Sadama_tn_Tallinn_10_June_2017.jpg/1920px-Stockless_Anchor_without_Chain_Sadama_tn_Tallinn_10_June_2017.jpg",
    "cadets-on-deck.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e6/CGC_Eagle_summer_training_cruise_120731-G-TG089-057.jpg/1920px-CGC_Eagle_summer_training_cruise_120731-G-TG089-057.jpg",
    "mooring.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1f/Sailors_Participate_In_Line_Handling_Evolution_%288845687%29.jpg/1920px-Sailors_Participate_In_Line_Handling_Evolution_%288845687%29.jpg",
    "ship-at-sea.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5b/Container_ship_Helga_nearing_Greenock_Ocean_Terminal.jpg/1920px-Container_ship_Helga_nearing_Greenock_Ocean_Terminal.jpg",
    "tugboat.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1b/2025-05-24_01_Tugboat%2C_CHARLES_H._CATES_IV_-_MMSI_316005724.jpg/1920px-2025-05-24_01_Tugboat%2C_CHARLES_H._CATES_IV_-_MMSI_316005724.jpg",
    "windlass.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dc/Anchor_Windlass_on_SS_Shieldhall.JPG/1920px-Anchor_Windlass_on_SS_Shieldhall.JPG"
  }
};
