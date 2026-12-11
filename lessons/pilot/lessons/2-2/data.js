/* Content for lesson 2.2 — Duties of the Navigator and the Engineer.
   Single source of truth is CONTENT.md. Text, vocabulary, tasks and
   grading scale are copied from it exactly. */
window.ME_DATA = {
  topic: {
    id: "duties",
    code: "2.2",
    titleEn: "Duties of the Navigator and the Engineer",
    titleRu: "Должностные обязанности судоводителя и судомеханика",
    course: "СГ.02 Иностранный язык в профессиональной деятельности",
    spec: "26.02.03 Судовождение"
  },
  goals: [
    "Узнать обязанности судоводителя и судомеханика.",
    "Освоить 16 новых слов по теме.",
    "Рассказать о вахте, журнале и сдаче вахты."
  ],
  vocab: [
    { en: "duty", ru: "обязанность", tr: "ДЬЮ-ти", def: "A task an officer must do at work.", audio: "audio/vocab/01.mp3" },
    { en: "responsibility", ru: "ответственность", tr: "рис-пон-си-БИ-ли-ти", def: "The duty to answer for safety and work.", audio: "audio/vocab/02.mp3" },
    { en: "navigator", ru: "судоводитель, штурман", tr: "НЭ-ви-гэй-тэр", def: "An officer who guides the ship safely.", audio: "audio/vocab/03.mp3" },
    { en: "officer of the watch", ru: "вахтенный офицер", tr: "О-фи-сэр оф зэ уотч", def: "The officer keeping watch on the bridge.", audio: "audio/vocab/04.mp3" },
    { en: "standing orders", ru: "постоянные распоряжения", tr: "СТЭН-дин ОР-дэрз", def: "The Master's written rules for officers.", audio: "audio/vocab/05.mp3" },
    { en: "logbook", ru: "судовой журнал", tr: "ЛОГ-бук", def: "A book for recording events on a ship.", audio: "audio/vocab/06.mp3" },
    { en: "COLREGs", ru: "МППСС, правила предупреждения столкновений", tr: "КОЛ-рэгз", def: "The rules that stop ships from colliding.", audio: "audio/vocab/07.mp3" },
    { en: "to keep watch", ru: "нести вахту", tr: "ту кип уотч", def: "To stay on duty and watch the sea.", audio: "audio/vocab/08.mp3" },
    { en: "to plot the position", ru: "наносить местоположение на карту", tr: "ту плот зэ по-ЗИ-шэн", def: "To mark the ship's place on a chart.", audio: "audio/vocab/09.mp3" },
    { en: "to hand over the watch", ru: "сдавать вахту", tr: "ту хэнд ОУ-вэр зэ уотч", def: "To pass the watch to the next officer.", audio: "audio/vocab/10.mp3" },
    { en: "chief officer", ru: "старший помощник капитана", tr: "чиф О-фи-сэр", def: "The head of the Deck Department.", audio: "audio/vocab/11.mp3" },
    { en: "chief engineer", ru: "старший механик", tr: "чиф эн-джи-НИР", def: "The head of the Engine Department.", audio: "audio/vocab/12.mp3" },
    { en: "engine room", ru: "машинное отделение", tr: "ЭН-джин рум", def: "The room with the ship's main engine.", audio: "audio/vocab/13.mp3" },
    { en: "to maintain", ru: "обслуживать, содержать в исправности", tr: "ту мэйн-ТЭЙН", def: "To keep machines in good working order.", audio: "audio/vocab/14.mp3" },
    { en: "repair", ru: "ремонт", tr: "ри-ПЭА", def: "Work that fixes broken machinery.", audio: "audio/vocab/15.mp3" },
    { en: "defect", ru: "неисправность, дефект", tr: "ДИ-фэкт", def: "A fault or damage in a machine.", audio: "audio/vocab/16.mp3" }
  ],
  textAudio: { src: "audio/full-text-helio.mp3" },
  text: [
    "Every officer on a merchant ship holds a rank, and each rank carries clear duties. The Master is in command of the whole vessel, and every other officer works under his orders. He gives the orders, and he answers for the safety of the ship, her cargo and her crew.",
    "On the bridge, the navigator is responsible for safe navigation. The officer of the watch keeps watch, plots the ship's position on the chart, and reports every danger to the Master.",
    "The Chief Officer is the head of the Deck Department and the Master's deputy. He plans cargo operations, checks the mooring lines, and supervises the work of the deck crew.",
    "Below deck, the engineer is responsible for the machinery. The Chief Engineer heads the Engine Department and answers to the Master for the main engine, the generators and the pumps.",
    "The duties of the navigator and the engineer are different, but they serve one aim: the safe voyage of the ship and her crew.",
    "The navigator's main duties are to keep watch on the bridge, to fix the ship's position, and to keep the logbook. He must know the COLREGs, use the radar, and give helm orders in clear SMCP phrases.",
    "The engineer's main duties are to keep watch in the engine room, to maintain the main engine, and to carry out repairs. He checks fuel, oil and cooling water, and records every reading in the engine logbook.",
    "Both officers must follow the standing orders of the Master and the safety rules of the company. They hand over the watch only to a rested officer, and they report every defect without delay.",
    "Clear duties make a strong crew: every officer knows his job, and the ship sails safely."
  ],
  outcomes: [
    { title: "Называть обязанности судоводителя", desc: "navigator, officer of the watch, to keep watch, COLREGs, to plot the position." },
    { title: "Называть обязанности судомеханика", desc: "chief engineer, engine room, to maintain, repair, defect." },
    { title: "Рассказывать о вахте и её сдаче", desc: "standing orders, to hand over the watch, logbook, duty." },
    { title: "Использовать 16 слов урока", desc: "в речи и в пересказе текста." },
    { title: "Отвечать на вопросы по тексту", desc: "True / False и вопросы для обсуждения." }
  ],
  homework: "Пересказ текста «Duties of the Navigator and the Engineer» с использованием слов урока.",
  discussion: [
    "Who is in command of the whole vessel?",
    "What is the officer of the watch responsible for?",
    "What does the Chief Officer plan and supervise?",
    "What must the engineer check in the engine room?",
    "Why must the watch be handed over only to a rested officer?"
  ],
  /* Interactive tasks: 36 points total. Grade: 90–100% = 5, 75–89% = 4, 60–74% = 3, <60% = 2.
     Split: True/False 6, Matching 6, Diagram 6, Fill-the-gaps 4, Quiz 4, Logbook cloze 4, Find-the-mistake 3, Listen-and-choose 3. */
  tasks: {
    maxScore: 36,
    trueFalse: [
      { s: "Every officer on a merchant ship holds a rank.", a: true },
      { s: "The officer of the watch reports every danger to the Chief Engineer.", a: false },
      { s: "The Chief Officer is the head of the Deck Department.", a: true },
      { s: "The Chief Engineer answers to the Master for the main engine.", a: true },
      { s: "The navigator must know the COLREGs and use the radar.", a: true },
      { s: "The watch may be handed over to a tired officer.", a: false }
    ],
    matching: [
      { word: "duty", def: "a task that an officer must do as part of his job" },
      { word: "navigator", def: "an officer responsible for safe navigation of the ship" },
      { word: "standing orders", def: "the Master's permanent written instructions to the officers" },
      { word: "logbook", def: "the book in which the officer records events on the ship" },
      { word: "defect", def: "a fault or damage in machinery or equipment" },
      { word: "to maintain", def: "to keep machinery in good working order" }
    ],
    diagram: {
      title: "Обязанности судоводителя и судомеханика",
      markers: ["duty", "navigation", "cargo operations", "engine room", "to maintain", "logbook"],
      options: ["duty", "navigation", "cargo operations", "engine room", "to maintain", "logbook", "defect", "repair"]
    },
    gaps: [
      { parts: ["The officer of the watch keeps watch, plots the ship's position on the ", ", and reports every danger to the Master."], options: ["chart", "logbook", "radar"], answer: "chart" },
      { parts: ["The Chief Officer is the head of the Deck Department and the Master's ", "."], options: ["deputy", "engineer", "cadet"], answer: "deputy" },
      { parts: ["The engineer checks fuel, oil and cooling water, and records every reading in the engine ", "."], options: ["logbook", "chart", "bridge"], answer: "logbook" },
      { parts: ["They hand over the watch only to a ", " officer, and they report every defect without delay."], options: ["rested", "tired", "young"], answer: "rested" }
    ],
    quiz: [
      { q: "Who is in command of the whole vessel?", options: ["The Master", "The Chief Officer", "The Chief Engineer", "The navigator"], answer: 0 },
      { q: "What does the officer of the watch plot on the chart?", options: ["The ship's position", "The cargo plan", "The engine readings", "The crew list"], answer: 0 },
      { q: "Who heads the Engine Department?", options: ["The Chief Officer", "The Master", "The Chief Engineer", "The Bosun"], answer: 2 },
      { q: "What must both officers follow?", options: ["The standing orders of the Master", "The orders of the cook", "The passenger list", "The tide tables"], answer: 0 }
    ],
    logbook: {
      heading: "08:00 UTC — DECK LOGBOOK ENTRY (M/V NORTHERN STAR)",
      parts: ["Officer of the watch on the bridge. Position plotted on the ", "{0}", ". Chief Officer supervising cargo operations on deck. Chief Engineer reported a ", "{1}", " in the fuel pump and started a ", "{2}", ". Watch will be handed over to the next officer at 12:00, after the ", "{3}", " has been completed."],
      gaps: [
        { options: ["chart", "radar", "logbook"], answer: "chart" },
        { options: ["defect", "repair", "duty"], answer: "defect" },
        { options: ["repair", "watch", "voyage"], answer: "repair" },
        { options: ["handover", "navigation", "maintenance"], answer: "handover" }
      ]
    },
    findError: [
      { text: "The officer of the watch keeps watch, plots the ship's position on the chart, and reports every danger to the Chief Engineer.", wrong: "Engineer", options: ["Master", "Cook", "Bosun"], answer: 0 },
      { text: "The Chief Officer is the head of the Engine Department and the Master's deputy.", wrong: "Engine", options: ["Deck", "Catering", "Bridge"], answer: 0 },
      { text: "The engineer checks fuel, oil and cooling water, and records every reading in the chart.", wrong: "chart", options: ["logbook", "radar", "bridge"], answer: 0 }
    ]
  },
  /* Site photos: [file, caption] per slot. Same photos as the presentation. */
  photos: {
    hero: ["bridge-watch.jpg", "bridge watch — вахта на мостике"],
    spread: ["engine-room.jpg", "engine room — машинное отделение"],
    vocabSide: ["cadets-on-deck.jpg", "cadets on deck — курсанты на палубе"],
    s2: [["chart-work.jpg", "chart work — работа с картой"], ["bridge-watch.jpg", "bridge watch"]],
    s3: [["diesel-engine.jpg", "diesel engine — судовой дизель"], ["engine-room.jpg", "engine room"]],
    s4: [["bridge-watch.jpg", "bridge watch — вахта на мостике"], ["chart-work.jpg", "chart work"]],
    s5: [["engine-room.jpg", "engine room — машинное отделение"], ["diesel-engine.jpg", "diesel engine"]],
    s6: [["ship-at-sea.jpg", "ship at sea — судно в море"], ["cadets-on-deck.jpg", "cadets on deck"]]
  },
  pull: "“Clear duties make a strong crew: every officer knows his job, and the ship sails safely.”",
  slideTitles: {
    s2: "duties on board — обязанности на судне",
    s3: "navigator and engineer — судоводитель и механик",
    s4: "duties on board",
    s5: "navigator and engineer",
    s6: "watchkeeping and handover — вахта и её сдача"
  },
  /* Remote copies of the same photos (Wikimedia Commons). */
  photoRemote: {
    "bridge-watch.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/17/An_officer_stands_bridge_watch_at_sea._%288434693293%29.jpg/1920px-An_officer_stands_bridge_watch_at_sea._%288434693293%29.jpg",
    "cadets-on-deck.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e6/CGC_Eagle_summer_training_cruise_120731-G-TG089-057.jpg/1920px-CGC_Eagle_summer_training_cruise_120731-G-TG089-057.jpg",
    "chart-work.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e1/US_Navy_041207-N-2805L-069_Signalman_2nd_Class_Jessica_Pulido_plots_USS_Harry_S._Truman%27s_%28CVN_75%29_position_on_a_navigation_chart_on_the_bridge.jpg/1920px-US_Navy_041207-N-2805L-069_Signalman_2nd_Class_Jessica_Pulido_plots_USS_Harry_S._Truman%27s_%28CVN_75%29_position_on_a_navigation_chart_on_the_bridge.jpg",
    "diesel-engine.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/53/1973_MTU_ship_diesel_engine_pic3.JPG/1920px-1973_MTU_ship_diesel_engine_pic3.JPG",
    "engine-room.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c1/2026-11-22_Engine_room_of_Gil_Eannes_6.jpg/1920px-2026-11-22_Engine_room_of_Gil_Eannes_6.jpg",
    "ship-at-sea.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5b/Container_ship_Helga_nearing_Greenock_Ocean_Terminal.jpg/1920px-Container_ship_Helga_nearing_Greenock_Ocean_Terminal.jpg"
  }
};
