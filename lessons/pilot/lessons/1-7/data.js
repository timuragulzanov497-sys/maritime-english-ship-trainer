/* Content for lesson 1.7 — single source of truth is CONTENT.md.
   Text, vocabulary, tasks and grading scale are copied from it exactly. */
window.ME_DATA = {
  topic: {
    id: "crew-visit",
    code: "1.7",
    titleEn: "Ship's Crew. Visiting a Ship",
    titleRu: "Экипаж судна. Посещение судна",
    course: "СГ.02 Иностранный язык в профессиональной деятельности",
    spec: "26.02.03 Судовождение"
  },
  goals: [
    "Узнать экипаж: звания и три департамента.",
    "Освоить 16 новых слов по теме.",
    "Рассказать о посещении судна."
  ],
  vocab: [
    { en: "crew member", ru: "член экипажа", tr: "КРЮ МЭМ-бэр", def: "A person who works on a ship.", audio: "audio/vocab/01.mp3" },
    { en: "rank", ru: "звание; должность", tr: "РЭНК", def: "An officer's job level on a ship.", audio: "audio/vocab/02.mp3" },
    { en: "gangway", ru: "трап, сходня", tr: "ГЭНГ-уэй", def: "The stairs from the quay onto a ship.", audio: "audio/vocab/03.mp3" },
    { en: "to go on board", ru: "подниматься на борт", tr: "ту гоу он борд", def: "To step onto a ship from the quay.", audio: "audio/vocab/04.mp3" },
    { en: "safety helmet", ru: "защитная каска", tr: "СЭЙФ-ти ХЭЛ-мэт", def: "A hard hat that protects your head.", audio: "audio/vocab/05.mp3" },
    { en: "lifejacket", ru: "спасательный жилет", tr: "ЛАЙФ-джэ-кит", def: "A vest that keeps you afloat in water.", audio: "audio/vocab/06.mp3" },
    { en: "messroom", ru: "столовая экипажа", tr: "МЭС-рум", def: "The room where the crew eats meals.", audio: "audio/vocab/07.mp3" },
    { en: "cabin", ru: "каюта", tr: "КЭ-бин", def: "A small room where a seafarer sleeps.", audio: "audio/vocab/08.mp3" },
    { en: "galley", ru: "камбуз", tr: "ГЭ-ли", def: "The kitchen on a ship.", audio: "audio/vocab/09.mp3" },
    { en: "watch", ru: "вахта", tr: "УОТЧ", def: "A period of duty on the bridge.", audio: "audio/vocab/10.mp3" },
    { en: "watchkeeping", ru: "несение вахты", tr: "УОТЧ-ки-пин", def: "The work of keeping watch on a ship.", audio: "audio/vocab/11.mp3" },
    { en: "logbook", ru: "судовой журнал", tr: "ЛОГ-бук", def: "A book for recording events on a ship.", audio: "audio/vocab/12.mp3" },
    { en: "seafarer", ru: "моряк", tr: "СИ-фэ-рэр", def: "A person who lives and works at sea.", audio: "audio/vocab/13.mp3" },
    { en: "safety briefing", ru: "инструктаж по безопасности", tr: "СЭЙФ-ти БРИ-фин", def: "Short safety instructions before a tour.", audio: "audio/vocab/14.mp3" },
    { en: "to sign on", ru: "подписать контракт; приступить к работе на судне", tr: "ту сайн он", def: "To start work on a ship by contract.", audio: "audio/vocab/15.mp3" },
    { en: "to show around", ru: "показывать судно; проводить экскурсию", tr: "ту ШОУ э-РАУНД", def: "To guide visitors around a ship.", audio: "audio/vocab/16.mp3" }
  ],
  textAudio: { src: "audio/full-text-helio.mp3" },
  text: [
    "No ship can sail without her crew — the seafarers on board. Every crew member holds a rank, and each rank has its duties, from the Master, who commands the ship, to the youngest cadet.",
    "The crew is divided into three departments. The Deck Department, headed by the Chief Officer, works on the bridge and on deck, where the Second and Third Officers keep watch and the Bosun's team handles the anchors.",
    "Below deck, the Engine Department looks after the main engine and pumps. It is headed by the Chief Engineer, whose engineers stand watchkeeping duty in the engine room day and night.",
    "The Catering Department looks after life on board: the cook prepares meals in the galley and the steward serves them in the messroom, and every seafarer returns after watch to his cabin.",
    "A cadet is a young seafarer who is still learning the officer's job. Before he signs on for his first six-month contract, he is shown around the ship and told where his cabin is.",
    "Ships are often visited in port, but no visitor may go on board without the Master's permission. Then visitors come up the gangway and are met by a crew member.",
    "Before the tour begins, every visitor must attend a safety briefing and put on a safety helmet and a lifejacket. Visitors must stay with their guide and keep clear of moving machinery.",
    "The Chief Officer usually shows visitors around the ship: first the bridge, where the logbook is kept and the visit is recorded, and then the engine room, where the duty engineer explains how the main engine is started.",
    "When the tour is over, the visitors go down the gangway and the visit is entered in the logbook. For a cadet, it is the first look at life at sea."
  ],
  outcomes: [
    { title: "Называть звания экипажа", desc: "Master, Chief Officer, Second/Third Officer, Chief Engineer, Bosun, Able Seaman, cook, steward, cadet." },
    { title: "Рассказывать о трёх департаментах", desc: "Deck, Engine and Catering Departments: who works there and what they do." },
    { title: "Рассказывать о посещении судна", desc: "permission, gangway, safety briefing, helmet, lifejacket, bridge, engine room, logbook." },
    { title: "Использовать 16 слов урока", desc: "в речи и в пересказе текста." },
    { title: "Отвечать на вопросы по тексту", desc: "True / False и вопросы для обсуждения." }
  ],
  homework: "Пересказ текста «Ship's Crew. Visiting a Ship» с использованием слов урока.",
  discussion: [
    "Who is in command of the whole ship, and who heads the Deck Department?",
    "What is the Engine Department responsible for?",
    "What must visitors do before they go on board?",
    "What does the Chief Officer show visitors on the tour?",
    "What is written in the logbook after a visit?"
  ],
  /* Interactive tasks: 36 points total. Grade: 90–100% = 5, 75–89% = 4, 60–74% = 3, <60% = 2.
     Split: True/False 6, Matching 6, Diagram 6, Fill-the-gaps 4, Quiz 4, Logbook cloze 4, Find-the-mistake 3, Listen-and-choose 3. */
  tasks: {
    maxScore: 36,
    trueFalse: [
      { s: "The Master is in command of the whole ship.", a: true },
      { s: "The Deck Department is headed by the Chief Engineer.", a: false },
      { s: "The Chief Engineer's engineers stand watchkeeping duty in the engine room.", a: true },
      { s: "A visitor may go on board without the Master's permission.", a: false },
      { s: "The visit is recorded in the logbook.", a: true },
      { s: "The steward prepares meals in the galley.", a: false }
    ],
    matching: [
      { word: "crew member", def: "a person who works on a ship" },
      { word: "gangway", def: "the stairs from the quay to the ship" },
      { word: "safety briefing", def: "instructions that tell visitors how to stay safe on board" },
      { word: "seafarer", def: "a person who lives and works at sea" },
      { word: "watchkeeping", def: "the work of keeping watch on the bridge or in the engine room" },
      { word: "logbook", def: "the book in which the officer records events on the ship" }
    ],
    diagram: {
      title: "Маршрут посещения судна",
      markers: ["permission", "gangway", "safety briefing", "bridge", "engine room", "logbook"],
      options: ["permission", "gangway", "safety briefing", "bridge", "engine room", "logbook", "cabin", "messroom"]
    },
    gaps: [
      { parts: ["Every crew member holds a ", ", and each rank has its duties, from the Master, who commands the ship, to the youngest cadet."], options: ["rank", "cabin", "watch"], answer: "rank" },
      { parts: ["It is headed by the Chief Engineer, whose engineers stand ", " duty in the engine room day and night."], options: ["watchkeeping", "safety", "catering"], answer: "watchkeeping" },
      { parts: ["Before the tour begins, every visitor must attend a ", " and put on a safety helmet and a lifejacket."], options: ["safety briefing", "muster station", "watchkeeping"], answer: "safety briefing" },
      { parts: ["The Chief Officer usually shows visitors around the ship: first the bridge, where the logbook is kept and the visit is recorded, and then the engine room, where the duty engineer explains how the main engine is ", "."], options: ["started", "stopped", "painted"], answer: "started" }
    ],
    quiz: [
      { q: "Who is in command of the whole ship?", options: ["The Master", "The Chief Officer", "The Bosun", "The Chief Engineer"], answer: 0 },
      { q: "Which department looks after the main engine and pumps?", options: ["The Deck Department", "The Catering Department", "The Engine Department", "The Bridge Department"], answer: 2 },
      { q: "What must every visitor attend before the tour begins?", options: ["A safety briefing", "A watch", "A muster drill", "A medical check"], answer: 0 },
      { q: "Where is the visit recorded?", options: ["In the visitor list", "In the muster list", "On the gangway", "In the logbook"], answer: 3 }
    ],
    logbook: {
      heading: "08:00 UTC — DECK LOGBOOK ENTRY (M/V CAPE RAY)",
      parts: ["Visitors came on board by the gangway at 08:00. Safety briefing given by the ", "{0}", "; helmets and lifejackets issued to all guests. Party shown around the ship: bridge first, where the visit was recorded in the ", "{1}", ", then the engine room. The duty engineer explained how the main engine is started. At 10:30 the visitors went down the ", "{2}", " and left the ship. The Master was informed that the visit had finished ", "{3}", "."],
      gaps: [
        { options: ["Chief Officer", "Chief Engineer", "Bosun"], answer: "Chief Officer" },
        { options: ["logbook", "messroom", "galley"], answer: "logbook" },
        { options: ["gangway", "forecastle", "funnel"], answer: "gangway" },
        { options: ["without incident", "without permission", "without delay"], answer: "without incident" }
      ]
    },
    findError: [
      { text: "The cook prepares the meals in the messroom and the steward serves them to the crew.", wrong: "messroom", options: ["galley", "cabin", "bridge"], answer: 0 },
      { text: "The Engine Department is headed by the Chief Officer, whose engineers stand watch in the engine room.", wrong: "Officer", options: ["Cook", "Engineer", "Bosun"], answer: 1 },
      { text: "Before the tour begins, every visitor must attend a watch and put on a safety helmet and a lifejacket.", wrong: "watch", options: ["gangway", "logbook", "safety briefing"], answer: 2 }
    ]
  },
  /* Site photos: [file, caption] per slot. Same photos as the presentation. */
  photos: {
    hero: ["crew-on-deck.jpg", "crew on deck — экипаж на палубе"],
    spread: ["gangway.jpg", "gangway — трап"],
    vocabSide: ["lifejacket.jpg", "lifejacket — спасательный жилет"],
    s2: [["cabin.jpg", "cabin — каюта"], ["galley.jpg", "galley — камбуз"]],
    s3: [["gangway.jpg", "gangway"], ["lifejacket.jpg", "lifejacket"]],
    s4: [["crew-on-deck.jpg", "crew on deck — экипаж на палубе"], ["bridge.jpg", "bridge — ходовой мостик"]],
    s5: [["galley.jpg", "galley — камбуз"], ["cabin.jpg", "cabin — каюта"]],
    s6: [["engine-room.jpg", "engine room — машинное отделение"], ["lifejacket.jpg", "lifejacket — спасательный жилет"]]
  },
  pull: "“No ship can sail without her crew.”",
  slideTitles: {
    s2: "crew and boarding — экипаж и посадка",
    s3: "life on board — жизнь на судне",
    s4: "crew and departments",
    s5: "catering and cadet",
    s6: "visiting a ship — посещение судна"
  },
  /* Remote copies of the same photos (Wikimedia Commons). Used only when the
     site runs on *.vercel.app, where local assets/ are not deployed yet. */
  photoRemote: {
    "crew-on-deck.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9d/Line_handlers_aboard_the_roll-on-roll-off_and_container_ship_MV_Cape_Ray_%28T-AKR_9679%29_work_with_an_Italian_tugboat_to_moor_the_ship_upon_arriving_at_the_Medcenter_Container_Terminal_in_Gioia_Tauro%2C_Italy_140701-N-XB010-003.jpg/1920px-thumbnail.jpg",
    "gangway.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1f/2016-06-13_MV-LISA_119_Gangway.jpg/1920px-2016-06-13_MV-LISA_119_Gangway.jpg",
    "lifejacket.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e1/K%C3%BChlungsborn%2C_Marina%2C_Rettungswesten_--_2024_--_5224.jpg/1920px-K%C3%BChlungsborn%2C_Marina%2C_Rettungswesten_--_2024_--_5224.jpg",
    "galley.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/91/2026-11-22_Kitchen_of_Gil_Eannes_1.jpg/1920px-2026-11-22_Kitchen_of_Gil_Eannes_1.jpg",
    "cabin.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/19/Tallink-Interior-Cabin_2_persons.JPG/1920px-Tallink-Interior-Cabin_2_persons.JPG",
    "bridge.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d2/2026-11-22_Navigation_bridge_of_Gil_Eannes_1.jpg/1920px-2026-11-22_Navigation_bridge_of_Gil_Eannes_1.jpg",
    "engine-room.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c1/2026-11-22_Engine_room_of_Gil_Eannes_6.jpg/1920px-2026-11-22_Engine_room_of_Gil_Eannes_6.jpg"
  }
};
