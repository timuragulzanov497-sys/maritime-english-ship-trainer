/* Content for lesson 2.4 — Helm and Engine Orders.
   Single source of truth is CONTENT.md. Text, vocabulary, tasks and
   grading scale are copied from it exactly. */
window.ME_DATA = {
  topic: {
    id: "helm-orders",
    code: "2.4",
    titleEn: "Helm and Engine Orders",
    titleRu: "Команды на руль. Команды в машину",
    course: "СГ.02 Иностранный язык в профессиональной деятельности",
    spec: "26.02.03 Судовождение"
  },
  goals: [
    "Узнать команды на руль и в машину.",
    "Освоить 16 новых слов по теме.",
    "Отдавать и повторять команды по SMCP."
  ],
  vocab: [
    { en: "helm order", ru: "команда на руль", tr: "хелм ОР-дэр", def: "An order from the officer that tells the helmsman how to steer.", audio: "audio/vocab/01.mp3" },
    { en: "helmsman", ru: "рулевой", tr: "ХЕЛМЗ-мэн", def: "The seaman who steers the ship by the wheel.", audio: "audio/vocab/02.mp3" },
    { en: "to repeat", ru: "повторять", tr: "ту ри-ПИТ", def: "To say an order again so the officer knows it was heard.", audio: "audio/vocab/03.mp3" },
    { en: "starboard", ru: "правый борт", tr: "СТАР-борд", def: "The right side of the ship when you face the bow.", audio: "audio/vocab/04.mp3" },
    { en: "port", ru: "левый борт", tr: "порт", def: "The left side of the ship when you face the bow.", audio: "audio/vocab/05.mp3" },
    { en: "hard a-starboard", ru: "право на борт", tr: "хард э-СТАР-борд", def: "Turn the wheel as far as it goes to starboard.", audio: "audio/vocab/06.mp3" },
    { en: "midships", ru: "прямо руль", tr: "МИД-шипс", def: "Bring the rudder back to the centre position.", audio: "audio/vocab/07.mp3" },
    { en: "steady", ru: "так держать", tr: "СТЭ-ди", def: "Steer the course the ship is on right now.", audio: "audio/vocab/08.mp3" },
    { en: "rudder", ru: "руль, рулевое перо", tr: "РА-дэр", def: "The flat plate at the stern that steers the ship.", audio: "audio/vocab/09.mp3" },
    { en: "engine order", ru: "команда в машину", tr: "ЭН-джин ОР-дэр", def: "An order from the bridge that sets the engine speed.", audio: "audio/vocab/10.mp3" },
    { en: "telegraph", ru: "машинный телеграф", tr: "ТЭ-ли-граф", def: "The instrument that sends engine orders to the engine room.", audio: "audio/vocab/11.mp3" },
    { en: "dead slow ahead", ru: "самый малый вперёд", tr: "дэд слоу э-ХЭД", def: "The slowest speed ahead on the engine telegraph.", audio: "audio/vocab/12.mp3" },
    { en: "full ahead", ru: "полный вперёд", tr: "фул э-ХЭД", def: "The fastest speed ahead on the engine telegraph.", audio: "audio/vocab/13.mp3" },
    { en: "stop engines", ru: "стоп машина", tr: "стоп ЭН-джинз", def: "Stop the propeller and bring the ship to rest.", audio: "audio/vocab/14.mp3" },
    { en: "astern", ru: "назад, задний ход", tr: "э-СТЁН", def: "Backwards, in the direction of the stern.", audio: "audio/vocab/15.mp3" },
    { en: "SMCP", ru: "стандартные фразы ИМО", tr: "эс-эм-си-ПИ", def: "Standard phrases that give the same orders on every ship.", audio: "audio/vocab/16.mp3" }
  ],
  textAudio: { src: "audio/full-text-helio.mp3" },
  text: [
    "On the bridge, the officer of the watch gives helm orders, and the helmsman repeats each order before he carries it out. Clear orders and clear replies keep the ship safe. The officer speaks slowly and loudly, so that every word is heard on the bridge and in the engine room.",
    "The basic helm orders are simple. 'Starboard ten' means turn ten degrees to starboard, and 'port ten' means turn ten degrees to port. 'Hard a-starboard' means turn the wheel as far as it will go to starboard.",
    "'Midships' means bring the rudder to the centre, and 'steady' means steer the course the ship is on now. The helmsman answers 'Steady on course two seven zero' and holds that course.",
    "Engine orders are given by the telegraph or by voice. 'Dead slow ahead' is the slowest speed ahead, and 'slow ahead', 'half ahead' and 'full ahead' are faster steps.",
    "'Stop engines' means stop the propeller, and 'dead slow astern' means move slowly backwards. Every engine order must be repeated by the engine room and written in the logbook.",
    "In an emergency, the orders must be short and exact. 'Hard a-port' and 'full astern' can stop a collision, but only if the helmsman and the engineer understand them at once.",
    "SMCP, the Standard Marine Communication Phrases, gives the same orders in the same words on every ship. An officer from any country can give and understand them.",
    "A good officer practises helm and engine orders on the simulator before he uses them at sea. Mistakes in training cost nothing; mistakes at sea can cost a ship.",
    "Clear orders, clear replies, and a steady hand on the wheel: that is the language of the bridge. It is the same on every ship."
  ],
  outcomes: [
    { title: "Называть команды на руль", desc: "helm order, starboard, port, hard a-starboard, midships, steady." },
    { title: "Называть команды в машину", desc: "engine order, telegraph, dead slow ahead, full ahead, stop engines, astern." },
    { title: "Рассказывать о SMCP", desc: "SMCP, to repeat, rudder, helmsman." },
    { title: "Использовать 16 слов урока", desc: "в речи и в пересказе текста." },
    { title: "Отвечать на вопросы по тексту", desc: "True / False и вопросы для обсуждения." }
  ],
  homework: "Пересказ текста «Helm and Engine Orders» с использованием слов урока.",
  discussion: [
    "Why must the helmsman repeat each helm order?",
    "What does 'hard a-starboard' mean?",
    "What does 'steady' mean, and how does the helmsman answer?",
    "What are the four speeds ahead on the telegraph?",
    "Why does SMCP use the same words on every ship?"
  ],
  /* Interactive tasks: 36 points total. Grade: 90–100% = 5, 75–89% = 4, 60–74% = 3, <60% = 2.
     Split: True/False 6, Matching 6, Diagram 6, Fill-the-gaps 4, Quiz 4, Logbook cloze 4, Find-the-mistake 3, Listen-and-choose 3. */
  tasks: {
    maxScore: 36,
    trueFalse: [
      { s: "The helmsman repeats each order before he carries it out.", a: true },
      { s: "'Starboard ten' means turn ten degrees to port.", a: false },
      { s: "'Midships' means bring the rudder to the centre.", a: true },
      { s: "'Dead slow ahead' is the fastest speed ahead.", a: false },
      { s: "Every engine order must be repeated by the engine room.", a: true },
      { s: "SMCP gives the same orders in the same words on every ship.", a: true }
    ],
    matching: [
      { word: "helmsman", def: "the seaman who steers the ship by the wheel" },
      { word: "telegraph", def: "the instrument that sends engine orders to the engine room" },
      { word: "rudder", def: "the flat plate at the stern that steers the ship" },
      { word: "steady", def: "the order to steer the course the ship is on now" },
      { word: "astern", def: "backwards, in the direction of the stern" },
      { word: "SMCP", def: "the Standard Marine Communication Phrases used on all ships" }
    ],
    diagram: {
      title: "Команды на руль и в машину",
      markers: ["hard a-starboard", "steady", "midships", "dead slow ahead", "full ahead", "stop engines"],
      options: ["hard a-starboard", "steady", "midships", "dead slow ahead", "full ahead", "stop engines", "port", "astern"]
    },
    gaps: [
      { parts: ["'Starboard ten' means turn ten degrees to ", ", and 'port ten' means turn ten degrees to port."], options: ["starboard", "ahead", "astern"], answer: "starboard" },
      { parts: ["'Midships' means bring the ", " to the centre, and 'steady' means steer the course the ship is on now."], options: ["rudder", "wheel", "telegraph"], answer: "rudder" },
      { parts: ["'Dead slow ahead' is the slowest speed ahead, and 'slow ahead', 'half ahead' and '", "' are faster steps."], options: ["full ahead", "stop engines", "hard a-starboard"], answer: "full ahead" },
      { parts: ["Every engine order must be repeated by the engine room and written in the ", "."], options: ["logbook", "chart", "manual"], answer: "logbook" }
    ],
    quiz: [
      { q: "What must the helmsman do before he carries out an order?", options: ["Repeat it", "Write it in the logbook", "Call the Master", "Stop the engines"], answer: 0 },
      { q: "What does 'hard a-starboard' mean?", options: ["Turn the wheel as far as it will go to starboard", "Turn ten degrees to starboard", "Bring the rudder to the centre", "Stop the propeller"], answer: 0 },
      { q: "Which is the slowest speed ahead?", options: ["Full ahead", "Half ahead", "Dead slow ahead", "Slow ahead"], answer: 2 },
      { q: "What does 'stop engines' mean?", options: ["Stop the propeller", "Turn to port", "Go full ahead", "Bring the rudder to the centre"], answer: 0 }
    ],
    logbook: {
      heading: "14:30 UTC — BRIDGE LOGBOOK ENTRY (M/V NORTHERN STAR)",
      parts: ["Pilot on the bridge. Officer ordered '", "{0}", "' and the helmsman repeated the order. Course steadied on 270 degrees. Engine room answered '", "{1}", "' on the telegraph. Speed reduced for the fairway. At 14:45 the Master ordered '", "{2}", "' and the vessel stopped. All orders were repeated and entered in the ", "{3}", "."],
      gaps: [
        { options: ["hard a-starboard", "midships", "steady"], answer: "hard a-starboard" },
        { options: ["dead slow ahead", "full ahead", "stop engines"], answer: "dead slow ahead" },
        { options: ["stop engines", "full ahead", "steady"], answer: "stop engines" },
        { options: ["logbook", "chart", "manual"], answer: "logbook" }
      ]
    },
    findError: [
      { text: "The basic engine orders are simple.", wrong: "engine", options: ["helm", "rudder", "telegraph"], answer: 0 },
      { text: "'Midships' means bring the telegraph to the centre, and 'steady' means steer the course the ship is on now.", wrong: "telegraph", options: ["rudder", "wheel", "helm"], answer: 0 },
      { text: "'Stop engines' means stop the rudder, and 'dead slow astern' means move slowly backwards.", wrong: "rudder", options: ["propeller", "telegraph", "wheel"], answer: 0 }
    ]
  },
  /* Site photos: [file, caption] per slot. Same photos as the presentation. */
  photos: {
    hero: ["helm-wheel.jpg", "helm wheel — штурвал"],
    spread: ["engine-telegraph.jpg", "engine order telegraph — машинный телеграф"],
    vocabSide: ["bridge.jpg", "bridge — ходовой мостик"],
    s2: [["helm-wheel.jpg", "helm wheel — штурвал"], ["bridge.jpg", "bridge"]],
    s3: [["engine-telegraph.jpg", "engine order telegraph"], ["engine-room.jpg", "engine room"]],
    s4: [["bridge-watch.jpg", "bridge watch — вахта на мостике"], ["helm-wheel.jpg", "helm wheel"]],
    s5: [["engine-room.jpg", "engine room — машинное отделение"], ["engine-telegraph.jpg", "engine order telegraph"]],
    s6: [["ship-at-sea.jpg", "ship at sea — судно в море"], ["bridge.jpg", "bridge"]]
  },
  pull: "“Clear orders, clear replies, and a steady hand on the wheel: that is the language of the bridge.”",
  slideTitles: {
    s2: "helm orders — команды на руль",
    s3: "engine orders — команды в машину",
    s4: "helm orders",
    s5: "engine orders",
    s6: "SMCP and practice — SMCP и тренировка"
  },
  /* Remote copies of the same photos (Wikimedia Commons). */
  photoRemote: {
    "bridge-watch.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/17/An_officer_stands_bridge_watch_at_sea._%288434693293%29.jpg/1920px-An_officer_stands_bridge_watch_at_sea._%288434693293%29.jpg",
    "bridge.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d2/2026-11-22_Navigation_bridge_of_Gil_Eannes_1.jpg/1920px-2026-11-22_Navigation_bridge_of_Gil_Eannes_1.jpg",
    "engine-room.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c1/2026-11-22_Engine_room_of_Gil_Eannes_6.jpg/1920px-2026-11-22_Engine_room_of_Gil_Eannes_6.jpg",
    "engine-telegraph.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/35/Engine_Order_Telegraph_of_the_Dredge_McFarland.jpg/1920px-Engine_Order_Telegraph_of_the_Dredge_McFarland.jpg",
    "helm-wheel.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2f/US_Navy_101028-N-8590G-005_Katy_Jo_Muncie%2C_a_law_student%2C_holds_the_ship%27s_wheel_at_the_helm_aboard_the_guided-missile_destroyer_USS_The_Sullivans%27.jpg/1920px-US_Navy_101028-N-8590G-005_Katy_Jo_Muncie%2C_a_law_student%2C_holds_the_ship%27s_wheel_at_the_helm_aboard_the_guided-missile_destroyer_USS_The_Sullivans%27.jpg",
    "ship-at-sea.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5b/Container_ship_Helga_nearing_Greenock_Ocean_Terminal.jpg/1920px-Container_ship_Helga_nearing_Greenock_Ocean_Terminal.jpg"
  }
};
