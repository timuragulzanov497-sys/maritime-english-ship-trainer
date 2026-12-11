/* Content for lesson 2.3 — Visiting a Ship.
   Single source of truth is CONTENT.md. Text, vocabulary, tasks and
   grading scale are copied from it exactly. */
window.ME_DATA = {
  topic: {
    id: "visiting-a-ship",
    code: "2.3",
    titleEn: "Visiting a Ship",
    titleRu: "Посещение судна",
    course: "ОУД.06 Иностранный язык",
    spec: "26.02.03 Судовождение"
  },
  goals: [
    "Узнать, как курсанты посещают судно в порту.",
    "Освоить 16 новых слов по теме.",
    "Рассказать о мостике, машинном отделении и правилах безопасности."
  ],
  vocab: [
    { en: "gangway", ru: "сходня, трап", tr: "ГЭН-уэй", def: "A bridge that leads from the quay onto a ship.", audio: "audio/vocab/01.mp3" },
    { en: "permission", ru: "разрешение", tr: "пэ-МИ-шэн", def: "An answer that says you may come on board.", audio: "audio/vocab/02.mp3" },
    { en: "bridge", ru: "ходовой мостик", tr: "бридж", def: "The place on a ship where officers drive it.", audio: "audio/vocab/03.mp3" },
    { en: "engine room", ru: "машинное отделение", tr: "ЭН-джин рум", def: "The room below deck with the main engine.", audio: "audio/vocab/04.mp3" },
    { en: "hold", ru: "трюм", tr: "хоулд", def: "A big room inside a ship for cargo.", audio: "audio/vocab/05.mp3" },
    { en: "logbook", ru: "судовой журнал", tr: "ЛОГ-бук", def: "A book where officers write about the voyage.", audio: "audio/vocab/06.mp3" },
    { en: "safety", ru: "безопасность", tr: "СЭЙФ-ти", def: "Being safe and free from danger on a ship.", audio: "audio/vocab/07.mp3" },
    { en: "visitor", ru: "посетитель, гость", tr: "ВИ-зи-тэр", def: "A person who comes to see a ship.", audio: "audio/vocab/08.mp3" },
    { en: "deck", ru: "палуба", tr: "дэк", def: "The flat top part of a ship for work.", audio: "audio/vocab/09.mp3" },
    { en: "superstructure", ru: "надстройка", tr: "СЬЮ-пэ-СТРАК-чэ", def: "The part of a ship that stands above the deck.", audio: "audio/vocab/10.mp3" },
    { en: "cabin", ru: "каюта", tr: "КЭ-бин", def: "A small room where a seaman lives on a ship.", audio: "audio/vocab/11.mp3" },
    { en: "mess room", ru: "кают-компания, столовая экипажа", tr: "мэс рум", def: "A room where the crew eats and rests together.", audio: "audio/vocab/12.mp3" },
    { en: "wheelhouse", ru: "рулевая рубка", tr: "УИЛ-хаус", def: "The room on the bridge with the ship wheel.", audio: "audio/vocab/13.mp3" },
    { en: "lifeboat", ru: "спасательная шлюпка", tr: "ЛАЙФ-боут", def: "A small boat that saves people in danger.", audio: "audio/vocab/14.mp3" },
    { en: "to make entries", ru: "делать записи (в журнале)", tr: "ту мэйк ЭН-триз", def: "To write notes in the logbook every hour.", audio: "audio/vocab/15.mp3" },
    { en: "emergency transmitter", ru: "аварийный передатчик", tr: "и-МЁ-джен-си трэнз-МИ-тэр", def: "A device that sends a call for help at sea.", audio: "audio/vocab/16.mp3" }
  ],
  textAudio: { src: "audio/full-text-helio.mp3" },
  text: [
    "Last week our group visited a cargo ship in the port. The ship was big and clean, and her crew was ready to meet us. Our teacher was with us, and we were very glad to see a real ship. For many cadets, it was the first visit to a big sea ship, so we looked at everything with great interest.",
    "First, we asked for permission to come on board. The officer on duty met us at the gangway and wrote our names in a list. Then we walked up the gangway to the main deck.",
    "On deck, the chief officer showed us the holds and the cargo cranes. He told us about the work of the deck crew. We saw the lifeboats and learned the safety rules for visitors.",
    "Then we went to the superstructure. There we saw the cabins of the officers and the mess room, where the crew has meals. Everything was clean and in good order. The officer told us that the crew lives on the ship for many months, so the cabins must be warm and comfortable.",
    "The most interesting place for us was the bridge.",
    "In the wheelhouse, the officer showed us the wheel, the radar and the compass. He explained how the navigator drives the ship and makes entries in the logbook every hour.",
    "After that, we visited the engine room. It was hot and noisy there. The engineer showed us the main engine and told us about his work. We also saw the emergency transmitter.",
    "Our visit lasted two hours. We asked many questions, and the officers answered them in a friendly way. We thanked the crew and went down the gangway to the quay.",
    "That day we understood: a ship is a small town, and every person there has important work."
  ],
  outcomes: [
    { title: "Рассказывать о посещении судна", desc: "visitor, gangway, permission, deck." },
    { title: "Называть помещения судна", desc: "bridge, wheelhouse, engine room, hold, cabin, mess room, superstructure." },
    { title: "Называть журнал и оборудование", desc: "logbook, to make entries, emergency transmitter, lifeboat." },
    { title: "Рассказывать о безопасности", desc: "safety, lifeboat, permission." },
    { title: "Использовать 16 слов урока", desc: "в речи и в пересказе текста." }
  ],
  homework: "Пересказ текста «Visiting a Ship» с использованием слов урока.",
  discussion: [
    "What ship did the group visit?",
    "Who met the cadets at the gangway?",
    "What did the chief officer show on deck?",
    "What did the cadets see in the wheelhouse?",
    "Why is a ship like a small town?"
  ],
  /* Interactive tasks: 36 points total. Grade: 90–100% = 5, 75–89% = 4, 60–74% = 3, <60% = 2.
     Split: True/False 6, Matching 6, Diagram 6, Fill-the-gaps 4, Quiz 4, Logbook cloze 4, Find-the-mistake 3, Listen-and-choose 3. */
  tasks: {
    maxScore: 36,
    trueFalse: [
      { s: "The group visited a cargo ship in the port.", a: true },
      { s: "The cadets came on board without permission.", a: false },
      { s: "The chief officer showed the holds and the cargo cranes.", a: true },
      { s: "The mess room is where the crew has meals.", a: true },
      { s: "The engine room was cold and quiet.", a: false },
      { s: "The visit lasted two hours.", a: true }
    ],
    matching: [
      { word: "gangway", def: "the stairs or bridge from the quay to the ship" },
      { word: "permission", def: "the right to do something, given by a person in charge" },
      { word: "hold", def: "the big space below deck where cargo is kept" },
      { word: "mess room", def: "the room where the crew has meals" },
      { word: "wheelhouse", def: "the room on the bridge with the wheel and navigation instruments" },
      { word: "lifeboat", def: "a boat for saving people in an emergency" }
    ],
    diagram: {
      title: "Посещение судна",
      markers: ["gangway", "permission", "bridge", "engine room", "logbook", "safety"],
      options: ["gangway", "permission", "bridge", "engine room", "logbook", "safety", "tanker", "anchor"]
    },
    gaps: [
      { parts: ["First, we asked for ", " to come on board."], options: ["permission", "dinner", "a ticket"], answer: "permission" },
      { parts: ["On deck, the chief officer showed us the holds and the cargo ", "."], options: ["cranes", "cabins", "meals"], answer: "cranes" },
      { parts: ["He explained how the navigator drives the ship and makes entries in the ", " every hour."], options: ["logbook", "menu", "chart"], answer: "logbook" },
      { parts: ["After that, we visited the engine ", "."], options: ["room", "deck", "bridge"], answer: "room" }
    ],
    quiz: [
      { q: "Where did the group visit a cargo ship?", options: ["In the port", "At sea", "At the college", "In a museum"], answer: 0 },
      { q: "Who met the cadets at the gangway?", options: ["The officer on duty", "The cook", "A passenger", "The pilot"], answer: 0 },
      { q: "What is in the wheelhouse?", options: ["The wheel, the radar and the compass", "The main engine", "The cargo", "The galley"], answer: 0 },
      { q: "How long did the visit last?", options: ["Two hours", "Twenty minutes", "All day", "One week"], answer: 0 }
    ],
    logbook: {
      heading: "10:00 UTC — VISITORS' LOG ENTRY (M/V NORTHERN STAR)",
      parts: ["A group of cadets came on board by the ", "{0}", " with the master's permission. The chief officer showed them the deck, the holds and the ", "{1}", ". Then the visitors saw the ", "{2}", " and the engine room. The officer on duty made an entry about the visit in the ", "{3}", "."],
      gaps: [
        { options: ["gangway", "lifeboat", "ladder"], answer: "gangway" },
        { options: ["lifeboats", "cabins", "meals"], answer: "lifeboats" },
        { options: ["bridge", "galley", "hold"], answer: "bridge" },
        { options: ["logbook", "menu", "list"], answer: "logbook" }
      ]
    },
    findError: [
      { text: "The officer on duty met us at the gangway and wrote our names in a menu.", wrong: "menu", options: ["list", "chart", "ticket"], answer: 0 },
      { text: "In the wheelhouse, the officer showed us the wheel, the radar and the engine.", wrong: "engine", options: ["compass", "cargo", "galley"], answer: 0 },
      { text: "After that, we visited the engine room. It was cold and quiet there.", wrong: "cold", options: ["hot", "clean", "big"], answer: 0 }
    ]
  },
  /* Site photos: [file, caption] per slot. Same photos as the presentation. */
  photos: {
    hero: ["oud23-gangway.jpg", "gangway — сходня"],
    spread: ["oud23-bridge.jpg", "wheelhouse — рулевая рубка"],
    vocabSide: ["oud23-visit.jpg", "cadets visit a ship — курсанты посещают судно"],
    s2: [["oud23-gangway.jpg", "gangway — сходня"], ["oud23-visit.jpg", "cadets visit a ship — курсанты посещают судно"]],
    s3: [["oud23-bridge.jpg", "wheelhouse — рулевая рубка"], ["oud23-engine-room.jpg", "engine room — машинное отделение"]],
    s4: [["oud23-visit.jpg", "cadets visit a ship — курсанты посещают судно"], ["oud23-gangway.jpg", "gangway — сходня"]],
    s5: [["oud23-radar.jpg", "radar monitor — экран радара"], ["oud23-bridge.jpg", "wheelhouse — рулевая рубка"]],
    s6: [["oud23-engine-room.jpg", "engine room — машинное отделение"], ["oud23-logbook.jpg", "ship's logbook — судовой журнал"]]
  },
  pull: "“The most interesting place for us was the bridge.”",
  slideTitles: {
    s2: "coming on board — подъём на борт",
    s3: "bridge and engine room — мостик и машинное отделение",
    s4: "a visit to the port",
    s5: "on deck and in the superstructure",
    s6: "the bridge and the engine room — мостик и машинное отделение"
  },
  /* Remote copies of the same photos (Wikimedia Commons). */
  photoRemote: {
    "oud23-bridge.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/eb/MS_TOWADA_MARU2_wheel_house.jpg/1920px-MS_TOWADA_MARU2_wheel_house.jpg",
    "oud23-engine-room.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/46/NS_Savannah_main_machinery_room_MD4.jpg/1920px-NS_Savannah_main_machinery_room_MD4.jpg",
    "oud23-gangway.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/58/Oosterdam_Gangway_Port_of_Rhodes_24_August_2023.jpg/1920px-Oosterdam_Gangway_Port_of_Rhodes_24_August_2023.jpg",
    "oud23-logbook.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/63/Dziennik_okretowy_Soldka_A_231.jpg/1920px-Dziennik_okretowy_Soldka_A_231.jpg",
    "oud23-radar.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ed/RV_Thomas_G._Thompson_-_radar_monitor_01.jpg/1920px-RV_Thomas_G._Thompson_-_radar_monitor_01.jpg",
    "oud23-visit.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f5/ROTC_cadets_visit_PCU_San_Antonio._%288619239905%29.jpg/1920px-ROTC_cadets_visit_PCU_San_Antonio._%288619239905%29.jpg"
  }
};
