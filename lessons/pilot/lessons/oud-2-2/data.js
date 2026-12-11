/* Content for lesson 2.2 — The Ship's Crew.
   Single source of truth is CONTENT.md. Text, vocabulary, tasks and
   grading scale are copied from it exactly. */
window.ME_DATA = {
  topic: {
    id: "ships-crew",
    code: "2.2",
    titleEn: "The Ship's Crew",
    titleRu: "Экипаж судна",
    course: "ОУД.06 Иностранный язык",
    spec: "26.02.03 Судовождение"
  },
  goals: [
    "Узнать, кто входит в экипаж судна.",
    "Освоить 16 новых слов по теме.",
    "Рассказать о палубной и машинной службах."
  ],
  vocab: [
    { en: "crew", ru: "экипаж", tr: "кру", def: "All the people who work together on a ship.", audio: "audio/vocab/01.mp3" },
    { en: "master", ru: "капитан судна", tr: "МАС-тэр", def: "The captain who is in command of the ship.", audio: "audio/vocab/02.mp3" },
    { en: "chief officer", ru: "старший помощник капитана", tr: "чиф О-фи-сэр", def: "The captain's first helper who plans deck work.", audio: "audio/vocab/03.mp3" },
    { en: "chief engineer", ru: "старший механик", tr: "чиф эн-джи-НИР", def: "The head of the engine department below deck.", audio: "audio/vocab/04.mp3" },
    { en: "boatswain", ru: "боцман", tr: "БОУ-сэн", def: "The head of the seamen who work on deck.", audio: "audio/vocab/05.mp3" },
    { en: "cook", ru: "повар, кок", tr: "кук", def: "The person who makes food for the whole crew.", audio: "audio/vocab/06.mp3" },
    { en: "deck department", ru: "палубная служба", tr: "дэк ди-ПАРТ-мэнт", def: "The part of the crew that works on deck.", audio: "audio/vocab/07.mp3" },
    { en: "engine department", ru: "машинная служба", tr: "ЭН-джин ди-ПАРТ-мэнт", def: "The part of the crew that works with machines.", audio: "audio/vocab/08.mp3" },
    { en: "watch", ru: "вахта", tr: "уотч", def: "A time when an officer drives the ship alone.", audio: "audio/vocab/09.mp3" },
    { en: "officer", ru: "офицер, помощник капитана", tr: "О-фи-сэр", def: "A trained seaman with a rank on a ship.", audio: "audio/vocab/10.mp3" },
    { en: "engineer", ru: "механик", tr: "эн-джи-НИР", def: "A person who looks after the ship machines.", audio: "audio/vocab/11.mp3" },
    { en: "seaman", ru: "матрос, моряк", tr: "СИ-мэн", def: "A sailor who works on deck of a ship.", audio: "audio/vocab/12.mp3" },
    { en: "duty", ru: "обязанность", tr: "ДЬЮ-ти", def: "A job or task that a person must do.", audio: "audio/vocab/13.mp3" },
    { en: "galley", ru: "камбуз, судовая кухня", tr: "ГЭ-ли", def: "The kitchen on a ship where food is made.", audio: "audio/vocab/14.mp3" },
    { en: "deck", ru: "палуба", tr: "дэк", def: "The flat top part of a ship for work.", audio: "audio/vocab/15.mp3" },
    { en: "engine room", ru: "машинное отделение", tr: "ЭН-джин рум", def: "The room below deck with the main engine.", audio: "audio/vocab/16.mp3" }
  ],
  textAudio: { src: "audio/full-text-helio.mp3" },
  text: [
    "Every ship has a crew. The crew is a team of officers and seamen who work together at sea and in port. Each person on board has his own duty, and all of them must help each other. A seaman works on deck, an officer works on the bridge, and an engineer works with the machines below deck.",
    "The master is the head of the crew. He is in command of the ship, her cargo and her people. The master must know the ship well and make good decisions in bad weather. He also speaks with the port and with the company, and he answers for the safety of everybody on board.",
    "The deck department works on deck and on the bridge. The chief officer is the master's first helper. He plans the work of the deck crew and looks after the cargo and the mooring lines.",
    "Other officers keep watch on the bridge. They drive the ship, watch the sea around her, and write the ship's logbook. The boatswain is the head of the seamen on deck.",
    "The engine department works below deck, in the engine room.",
    "The chief engineer is the head of this department. Engineers and motormen look after the main engine and other machines. They must keep the machines in good order at all times.",
    "The cook works in the galley. He makes breakfast, dinner and supper for the whole crew. Good food is important at sea, because the crew works hard and needs strength.",
    "A crew can be big or small. On a small ship, ten or fifteen people may work together. On a big passenger ship, the crew is much bigger, with many officers and seamen.",
    "A good crew works as one team, and the ship sails safely."
  ],
  outcomes: [
    { title: "Называть членов экипажа", desc: "master, chief officer, chief engineer, boatswain, cook." },
    { title: "Называть судовые службы", desc: "deck department, engine department, crew." },
    { title: "Рассказывать о работе на судне", desc: "watch, duty, deck, engine room, galley." },
    { title: "Использовать 16 слов урока", desc: "в речи и в пересказе текста." },
    { title: "Отвечать на вопросы по тексту", desc: "True / False и вопросы для обсуждения." }
  ],
  homework: "Пересказ текста «The Ship's Crew» с использованием слов урока.",
  discussion: [
    "Who is the head of the crew?",
    "What does the chief officer plan and look after?",
    "Where does the engine department work?",
    "What does the cook do in the galley?",
    "Why must the crew work as one team?"
  ],
  /* Interactive tasks: 36 points total. Grade: 90–100% = 5, 75–89% = 4, 60–74% = 3, <60% = 2.
     Split: True/False 6, Matching 6, Diagram 6, Fill-the-gaps 4, Quiz 4, Logbook cloze 4, Find-the-mistake 3, Listen-and-choose 3. */
  tasks: {
    maxScore: 36,
    trueFalse: [
      { s: "Every ship has a crew.", a: true },
      { s: "The cook is in command of the ship.", a: false },
      { s: "The chief officer is the master's first helper.", a: true },
      { s: "The engine department works in the engine room.", a: true },
      { s: "The boatswain makes dinner for the crew.", a: false },
      { s: "Good food is important at sea.", a: true }
    ],
    matching: [
      { word: "crew", def: "all the officers and seamen who work on a ship" },
      { word: "master", def: "the captain who is in command of the ship" },
      { word: "boatswain", def: "the head of the seamen who work on deck" },
      { word: "galley", def: "the kitchen on a ship where the cook works" },
      { word: "watch", def: "a period of duty on the bridge or in the engine room" },
      { word: "seaman", def: "a sailor who works on deck" }
    ],
    diagram: {
      title: "Экипаж судна",
      markers: ["master", "chief officer", "engineer", "cook", "bosun", "crew"],
      options: ["master", "chief officer", "engineer", "cook", "bosun", "crew", "passenger", "pilot"]
    },
    gaps: [
      { parts: ["The master is the head of the ", "."], options: ["crew", "galley", "deck"], answer: "crew" },
      { parts: ["The chief officer plans the work of the deck crew and looks after the cargo and the mooring ", "."], options: ["lines", "meals", "books"], answer: "lines" },
      { parts: ["Engineers and motormen look after the main ", " and other machines."], options: ["engine", "bridge", "chart"], answer: "engine" },
      { parts: ["The cook works in the ", "."], options: ["galley", "engine room", "hold"], answer: "galley" }
    ],
    quiz: [
      { q: "Who is in command of the ship?", options: ["The master", "The cook", "The boatswain", "A seaman"], answer: 0 },
      { q: "Who is the master's first helper?", options: ["The chief officer", "The cook", "A passenger", "The chief engineer"], answer: 0 },
      { q: "Where does the engine department work?", options: ["In the engine room", "In the galley", "On the bridge", "In the hold"], answer: 0 },
      { q: "Who makes meals for the crew?", options: ["The cook", "The master", "The boatswain", "An officer"], answer: 0 }
    ],
    logbook: {
      heading: "12:00 UTC — DECK LOGBOOK ENTRY (M/V NORTHERN STAR)",
      parts: ["The ", "{0}", " inspected the ship in the morning. The chief officer and the boatswain checked the mooring lines on ", "{1}", ". The chief engineer reported that the main engine is in good order. The ", "{2}", " prepared dinner for the whole ", "{3}", " in the galley."],
      gaps: [
        { options: ["master", "cook", "seaman"], answer: "master" },
        { options: ["deck", "galley", "bridge"], answer: "deck" },
        { options: ["cook", "engineer", "officer"], answer: "cook" },
        { options: ["crew", "cargo", "ship"], answer: "crew" }
      ]
    },
    findError: [
      { text: "The cook is the head of the crew and is in command of the ship.", wrong: "cook", options: ["master", "seaman", "passenger"], answer: 0 },
      { text: "The chief officer is the head of the engine department.", wrong: "engine", options: ["deck", "galley", "cargo"], answer: 0 },
      { text: "The cook works in the engine room and makes dinner for the crew.", wrong: "engine", options: ["galley", "deck", "bridge"], answer: 0 }
    ]
  },
  /* Site photos: [file, caption] per slot. Same photos as the presentation. */
  photos: {
    hero: ["oud22-crew-deck.jpg", "crew at work — экипаж за работой"],
    spread: ["oud22-master.jpg", "master on the bridge — капитан на мостике"],
    vocabSide: ["oud22-deck-work.jpg", "deck work — работа на палубе"],
    s2: [["oud22-master.jpg", "master on the bridge — капитан на мостике"], ["oud22-crew-deck.jpg", "crew at work — экипаж за работой"]],
    s3: [["oud22-engineer.jpg", "engineer's console — пульт механика"], ["oud22-cook.jpg", "cook in the galley — повар на камбузе"]],
    s4: [["oud22-crew-deck.jpg", "crew at work — экипаж за работой"], ["oud22-cargo-crew.jpg", "crew member with cargo — член экипажа с грузом"]],
    s5: [["oud22-deck-work.jpg", "deck work — работа на палубе"], ["oud22-engineer.jpg", "engineer's console — пульт механика"]],
    s6: [["oud22-cook.jpg", "cook in the galley — повар на камбузе"], ["oud22-cargo-crew.jpg", "crew member with cargo — член экипажа с грузом"]]
  },
  pull: "“A good crew works as one team, and the ship sails safely.”",
  slideTitles: {
    s2: "the ship's crew — экипаж судна",
    s3: "deck and engine departments — палубная и машинная службы",
    s4: "master and officers",
    s5: "deck department",
    s6: "engine department and galley — машинная служба и камбуз"
  },
  /* Remote copies of the same photos (Wikimedia Commons). */
  photoRemote: {
    "oud22-cargo-crew.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d4/US_Navy_110322-N-SF508-093_A_crew_member_of_the_Military_Sealift_Command_dry_cargo_and_ammunition_ship_USNS_Matthew_Perry_%28T-AKE_9%29_attaches_cargo.jpg/1920px-US_Navy_110322-N-SF508-093_A_crew_member_of_the_Military_Sealift_Command_dry_cargo_and_ammunition_ship_USNS_Matthew_Perry_%28T-AKE_9%29_attaches_cargo.jpg",
    "oud22-cook.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/89/Culinary_Specialists_measure_and_prepare_bread_dough_in_the_galley_aboard_USS_Theodore_Roosevelt._%2834158828655%29.jpg/1920px-Culinary_Specialists_measure_and_prepare_bread_dough_in_the_galley_aboard_USS_Theodore_Roosevelt._%2834158828655%29.jpg",
    "oud22-crew-deck.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/38/Fugro_Discovery_crew_members_working_with_the_search_equipment_%283%29.jpg/1920px-Fugro_Discovery_crew_members_working_with_the_search_equipment_%283%29.jpg",
    "oud22-deck-work.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/02/Anchors_Away_%289552702%29.jpg/1920px-Anchors_Away_%289552702%29.jpg",
    "oud22-engineer.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/05/Engineer%27s_console_in_Fireboat_Firefighter_%27s_Engine_Room%2C_used_to_control_almost_the_entirety_of_the_ship..jpg/1920px-Engineer%27s_console_in_Fireboat_Firefighter_%27s_Engine_Room%2C_used_to_control_almost_the_entirety_of_the_ship..jpg",
    "oud22-master.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ea/US_Navy_021220-N-3235P-514_Captain_John_C._Mackercher%2C_Commanding_Officer_of_USS_San_Jacinto_%28CG-56%29%2C_observes_operations_from_the_bridge.jpg/1920px-US_Navy_021220-N-3235P-514_Captain_John_C._Mackercher%2C_Commanding_Officer_of_USS_San_Jacinto_%28CG-56%29%2C_observes_operations_from_the_bridge.jpg"
  }
};
