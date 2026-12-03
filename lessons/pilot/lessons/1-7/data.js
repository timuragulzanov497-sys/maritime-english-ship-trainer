/* Content for lesson 1.7 — single source of truth is CONTENT.md.
   Text, vocabulary, tasks and grading scale are copied from it exactly. */
window.ME_DATA = {
  topic: {
    id: "crew-visit",
    code: "1.7",
    titleEn: "Ship's Crew. Visiting a Ship",
    titleRu: "Экипаж судна. Посещение судна",
    course: "СГ.02 Иностранный язык в профессиональной деятельности",
    spec: "26.02.03 Судовождение",
    level: "A2"
  },
  goals: [
    "Узнать экипаж: звания и три департамента.",
    "Освоить 16 новых слов по теме.",
    "Рассказать о посещении судна."
  ],
  vocab: [
    { en: "crew member", ru: "член экипажа", audio: "audio/vocab/01.mp3" },
    { en: "rank", ru: "звание; должность", audio: "audio/vocab/02.mp3" },
    { en: "gangway", ru: "трап, сходня", audio: "audio/vocab/03.mp3" },
    { en: "to go on board", ru: "подниматься на борт", audio: "audio/vocab/04.mp3" },
    { en: "safety helmet", ru: "защитная каска", audio: "audio/vocab/05.mp3" },
    { en: "lifejacket", ru: "спасательный жилет", audio: "audio/vocab/06.mp3" },
    { en: "messroom", ru: "столовая экипажа", audio: "audio/vocab/07.mp3" },
    { en: "cabin", ru: "каюта", audio: "audio/vocab/08.mp3" },
    { en: "galley", ru: "камбуз", audio: "audio/vocab/09.mp3" },
    { en: "watch", ru: "вахта", audio: "audio/vocab/10.mp3" },
    { en: "duty", ru: "обязанность; дежурство", audio: "audio/vocab/11.mp3" },
    { en: "logbook", ru: "судовой журнал", audio: "audio/vocab/12.mp3" },
    { en: "visitor", ru: "посетитель, гость судна", audio: "audio/vocab/13.mp3" },
    { en: "uniform", ru: "форма (форменная одежда)", audio: "audio/vocab/14.mp3" },
    { en: "to sign on", ru: "подписать контракт; приступить к работе на судне", audio: "audio/vocab/15.mp3" },
    { en: "to show around", ru: "показывать судно; проводить экскурсию", audio: "audio/vocab/16.mp3" }
  ],
  textAudio: { src: "audio/full-text-helio.mp3" },
  text: [
    "A ship cannot sail without its crew — the people who work on the ship. Every crew member has a rank and a duty. The Master is the captain.",
    "There are three departments on a ship. The Deck Department works on the bridge and on deck. The Chief Officer is its head. The Second and Third Officers keep watch on the bridge. The Bosun and Able Seamen work on the deck.",
    "The Engine Department works in the engine room. Its head is the Chief Engineer. The engineers look after the main engine and the pumps.",
    "The Catering Department works in the galley and the messroom. The cook prepares meals, and the steward serves them. Every crew member has a small cabin.",
    "A cadet is a young crew member. He learns the work of the officers on the ship. A new crew member must sign on for six months. He wears the company uniform.",
    "People often visit a ship, but a visitor must ask for permission first. Then visitors go on board by the gangway, and a crew member meets them there.",
    "Before the visit, the visitor gets a safety briefing and puts on a safety helmet and a lifejacket. They keep the visitor safe.",
    "The Chief Officer shows the visitor around the ship: first the bridge, then the engine room. On the bridge, the visitor can see the logbook. He writes the visit in the logbook.",
    "Then the visitor goes down the gangway and leaves the ship. A visit is a good way to learn about life at sea."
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
    "Who is the head of the Deck Department?",
    "What does the Chief Engineer do?",
    "What does a cadet do on the ship?",
    "What must a visitor do before going on board?",
    "What can a visitor see on the bridge?"
  ],
  /* Interactive tasks: 30 points total. Grade: 90–100% = 5, 75–89% = 4, 60–74% = 3, <60% = 2. */
  tasks: {
    maxScore: 30,
    trueFalse: [
      { s: "The Master is the captain of the ship.", a: true },
      { s: "The Chief Officer is the head of the Engine Department.", a: false },
      { s: "The Second and Third Officers keep watch on the bridge.", a: true },
      { s: "The cook works in the engine room.", a: false },
      { s: "A visitor can go on board without permission.", a: false },
      { s: "The Chief Officer writes the visit in the logbook.", a: true }
    ],
    matching: [
      { word: "crew member", def: "a person who works on a ship" },
      { word: "rank", def: "the position of a crew member on a ship" },
      { word: "gangway", def: "the stairs from the quay to the ship" },
      { word: "safety helmet", def: "it protects your head on the ship" },
      { word: "lifejacket", def: "it keeps you afloat in the water" },
      { word: "messroom", def: "the room where the crew eats" },
      { word: "galley", def: "the kitchen on a ship" },
      { word: "logbook", def: "the book where the officer writes about the ship and the visit" }
    ],
    diagramTerms: ["bridge", "funnel", "bow", "deck", "hull", "propeller", "stern", "anchor"],
    gaps: [
      { parts: ["Every crew member has a ", " and a duty."], options: ["rank", "cabin", "watch"], answer: "rank" },
      { parts: ["The Second and Third Officers keep ", " on the bridge."], options: ["watch", "duty", "rank"], answer: "watch" },
      { parts: ["The visitor puts on a safety helmet and a ", "."], options: ["lifejacket", "uniform", "logbook"], answer: "lifejacket" },
      { parts: ["The Chief Officer writes the visit in the ", "."], options: ["logbook", "gangway", "messroom"], answer: "logbook" }
    ],
    quiz: [
      { q: "Who is in command of the whole ship?", options: ["The Master (Captain)", "The Chief Officer", "The Bosun", "The Chief Engineer"], answer: 0 },
      { q: "Where does the cook work?", options: ["In the engine room", "In the galley", "On the bridge", "In the cabin"], answer: 1 },
      { q: "What must a visitor ask for before the visit?", options: ["Permission to go on board", "A lifejacket", "A cabin", "A uniform"], answer: 0 },
      { q: "Where does the visitor go first on the tour?", options: ["To the engine room", "To the galley", "To the bridge", "To the messroom"], answer: 2 }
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
  pull: "“A ship cannot sail without its crew.”",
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
