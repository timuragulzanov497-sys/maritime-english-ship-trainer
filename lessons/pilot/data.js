/* Content for the pilot lesson — single source of truth is CONTENT.md.
   Text, vocabulary, tasks and grading scale are copied from it exactly. */
window.ME_DATA = {
  topic: {
    id: "water-transport",
    code: "1.6",
    titleEn: "Water Transport and Ships",
    titleRu: "Водный транспорт и суда",
    course: "СГ.02 Иностранный язык в профессиональной деятельности",
    spec: "26.02.03 Судовождение",
    level: "A2"
  },
  goals: [
    "Узнать типы судов, части судна и экипаж.",
    "Освоить 16 новых слов по теме.",
    "Рассказать о трёх департаментах экипажа."
  ],
  vocab: [
    { en: "water transport", ru: "водный транспорт", tr: "УО-тэр ТРЭН-спорт", audio: "audio/vocab/01.mp3" },
    { en: "cargo ship", ru: "грузовое судно", tr: "КАР-гоу шип", audio: "audio/vocab/02.mp3" },
    { en: "container ship", ru: "контейнеровоз", tr: "кэн-ТЭЙ-нэр шип", audio: "audio/vocab/03.mp3" },
    { en: "tanker", ru: "танкер", tr: "ТЭН-кэр", audio: "audio/vocab/04.mp3" },
    { en: "tugboat", ru: "буксир", tr: "ТАГ-боут", audio: "audio/vocab/05.mp3" },
    { en: "icebreaker", ru: "ледокол", tr: "АЙС-брэй-кэр", audio: "audio/vocab/06.mp3" },
    { en: "hull", ru: "корпус судна", tr: "хал", audio: "audio/vocab/07.mp3" },
    { en: "bow", ru: "нос судна", tr: "бау", audio: "audio/vocab/08.mp3" },
    { en: "stern", ru: "корма", tr: "стён", audio: "audio/vocab/09.mp3" },
    { en: "deck", ru: "палуба", tr: "дек", audio: "audio/vocab/10.mp3" },
    { en: "propeller", ru: "винт, гребной винт", tr: "про-ПЭ-лэр", audio: "audio/vocab/11.mp3" },
    { en: "bridge", ru: "мостик, ходовой мостик", tr: "бридж", audio: "audio/vocab/12.mp3" },
    { en: "engine room", ru: "машинное отделение", tr: "ЭН-джин рум", audio: "audio/vocab/13.mp3" },
    { en: "crew", ru: "экипаж", tr: "кру", audio: "audio/vocab/14.mp3" },
    { en: "deck department", ru: "палубная служба", tr: "дек ди-ПАРТ-мэнт", audio: "audio/vocab/15.mp3" },
    { en: "chief engineer", ru: "старший механик", tr: "чиф эн-джи-НИР", audio: "audio/vocab/16.mp3" }
  ],
  vocabExtra: "Также в тексте: passenger ship — пассажирское судно, cruise liner — круизный лайнер. " +
    "Master / Captain — капитан; Chief Officer — старший помощник капитана; Chief Cook — старший повар; " +
    "Bosun — боцман; Able Seaman — матрос 1-го класса.",
  textAudio: { src: "audio/full-text-helio.mp3", voice: "Helio", speed: 90, note: "Полная озвучка текста — голос Helio, скорость 90." },
  text: [
    "Water transport is very important for the world economy. Ships carry about 80% of all international trade goods. There are many types of water transport.",
    "Cargo ships carry dry goods. For example, container ships transport goods in large metal boxes. Tankers carry liquid cargo, such as oil, gas, or chemicals. Passenger ships and cruise liners carry people. There are also special ships. Tugboats help big ships to dock in the port. Icebreakers clear the way for other ships in icy waters.",
    "Every ship has specific parts. The main body of the ship is the hull. The front part is the bow, and the back part is the stern. The floors on the ship are called decks. The ship moves through the water using a propeller.",
    "The most important place for navigation is the bridge. Here, the officers navigate the ship, control the speed, and watch the radar. The engine room is located in the lower part of the ship. It has the main engine, which gives power to the propeller.",
    "The people who work on a ship are the crew. The crew is divided into three main departments: the Deck Department, the Engine Department, and the Catering Department.",
    "The Deck Department is responsible for navigation and cargo operations. The head of the ship is the Master, or Captain. He is in command of the whole vessel. The Chief Officer is the head of the Deck Department. Navigators, the Bosun, and Able Seamen also work in this department. Cadets study on the bridge and learn how to navigate the ship.",
    "The Engine Department is responsible for the ship’s machinery. The Chief Engineer is the head of this department. Engineers and mechanics work in the engine room. They maintain the main engine, generators, and pumps.",
    "The Catering Department provides food and services. The Chief Cook prepares meals for the crew.",
    "All departments work together to keep the ship safe."
  ],
  outcomes: [
    { title: "Называть типы судов", desc: "cargo ship, container ship, tanker, tugboat, icebreaker, passenger ship." },
    { title: "Называть части судна", desc: "hull, bow, stern, deck, propeller, bridge, engine room." },
    { title: "Рассказывать о департаментах", desc: "Deck, Engine and Catering Departments: who works there and what they do." },
    { title: "Использовать 16 слов урока", desc: "в речи и в пересказе текста." },
    { title: "Отвечать на вопросы по тексту", desc: "True / False и вопросы для обсуждения." }
  ],
  homework: "Пересказ текста «Water Transport and Ships» с использованием слов урока.",
  discussion: [
    "What types of ships do you know?",
    "What is the most important place on a ship? Why?",
    "Who is in command of the ship?",
    "What does the Engine Department do?",
    "Why do all departments work together?"
  ],
  /* Interactive tasks: 30 points total. Grade: 90–100% = 5, 75–89% = 4, 60–74% = 3, <60% = 2. */
  tasks: {
    maxScore: 30,
    trueFalse: [
      { s: "Tankers transport goods in large metal boxes.", a: false },
      { s: "The bow is the front part of the ship.", a: true },
      { s: "The bridge is located in the lower part of the ship.", a: false },
      { s: "Tugboats help big ships to dock in the port.", a: true },
      { s: "The Chief Engineer is the head of the Deck Department.", a: false },
      { s: "Cadets study on the bridge and learn to navigate.", a: true }
    ],
    matching: [
      { word: "hull", def: "the main body of the ship" },
      { word: "bow", def: "the front part of the ship" },
      { word: "stern", def: "the back part of the ship" },
      { word: "deck", def: "a floor on a ship" },
      { word: "propeller", def: "it moves the ship through the water" },
      { word: "bridge", def: "the place for navigation" },
      { word: "engine room", def: "the place with the main engine" },
      { word: "crew", def: "the people who work on a ship" }
    ],
    diagramTerms: ["bow", "stern", "hull", "deck", "propeller", "bridge", "funnel", "anchor"],
    gaps: [
      { parts: ["Container ships transport goods in large metal ", "."], options: ["boxes", "ships", "waters"], answer: "boxes" },
      { parts: ["The ", " is the front part of the ship."], options: ["bow", "stern", "hull"], answer: "bow" },
      { parts: ["The Chief ", " is the head of the Engine Department."], options: ["Engineer", "Officer", "Cook"], answer: "Engineer" },
      { parts: ["The ", " Department provides food and services."], options: ["Catering", "Deck", "Engine"], answer: "Catering" }
    ],
    quiz: [
      { q: "Which ship carries oil, gas, or chemicals?", options: ["Tanker", "Tugboat", "Icebreaker", "Container ship"], answer: 0 },
      { q: "Who is in command of the whole vessel?", options: ["The Chief Officer", "The Master (Captain)", "The Bosun", "The Chief Engineer"], answer: 1 },
      { q: "Where do officers navigate the ship?", options: ["In the engine room", "On the deck", "On the bridge", "In the galley"], answer: 2 },
      { q: "Which department maintains the main engine?", options: ["The Deck Department", "The Catering Department", "The Engine Department", "The Bridge Department"], answer: 2 }
    ]
  },
  /* Site photos: [file, caption] per slot. Same photos as the presentation. */
  photos: {
    hero: ["container-ship.jpg", "container ship — контейнеровоз"],
    spread: ["bulk-carrier.jpg", "bulk carrier — балкер"],
    vocabSide: ["icebreaker.jpg", "icebreaker — ледокол"],
    s2: [["container-ship.jpg", "Container ship — контейнеровоз"], ["tugboat.jpg", "Tugboat"]],
    s3: [["propeller.jpg", "Propeller"], ["bridge.jpg", "Bridge"]],
    s4: [["cargo-deck.jpg", "Cargo on deck"], ["cruise-liner.jpg", "Cruise liner"]],
    s5: [["bridge.jpg", "Bridge — ходовой мостик"], ["engine-room.jpg", "Engine room"]],
    s6: [["bulk-carrier.jpg", "Crew at work — bulk carrier"], ["tanker.jpg", "Tanker"]]
  },
  pull: "“Ships carry about 80% of all international trade goods.”",
  slideTitles: {
    s2: "types of ships — типы судов",
    s3: "parts of the ship — части судна и экипаж",
    s4: "types of ships",
    s5: "parts of the ship",
    s6: "crew and departments — экипаж"
  },
  /* Remote copies of the same photos (Wikimedia Commons). Used only when the
     site runs on *.vercel.app, where local assets/ are not deployed yet. */
  photoRemote: {
    "container-ship.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c9/Container_ship_Express_Black_Sea_in_Fremantle_Harbour%2C_April_2026_01.jpg/1920px-Container_ship_Express_Black_Sea_in_Fremantle_Harbour%2C_April_2026_01.jpg",
    "tanker.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3f/2022-09-04_01_ACADIAN_-_IMO_9298715_tanker_%E2%80%93_St._John%E2%80%99s_NL_Canada.jpg/1920px-2022-09-04_01_ACADIAN_-_IMO_9298715_tanker_%E2%80%93_St._John%E2%80%99s_NL_Canada.jpg",
    "tugboat.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1b/2025-05-24_01_Tugboat%2C_CHARLES_H._CATES_IV_-_MMSI_316005724.jpg/1920px-2025-05-24_01_Tugboat%2C_CHARLES_H._CATES_IV_-_MMSI_316005724.jpg",
    "icebreaker.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ee/Icebreaker_Stephan_Jantzen_in_Stadthafen_Rostock_2010-12-28_perspective_correction-GD.jpg/1920px-Icebreaker_Stephan_Jantzen_in_Stadthafen_Rostock_2010-12-28_perspective_correction-GD.jpg",
    "cruise-liner.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ee/03613_ISL_Akureyri_cruise_vessel_vapors_V_P.jpg/1920px-03613_ISL_Akureyri_cruise_vessel_vapors_V_P.jpg",
    "cargo-deck.jpg": "https://upload.wikimedia.org/wikipedia/commons/1/14/Container_ship_MV_Strong_Virginian_transports_four_174_foot_LCU_2000_as_deck_cargo.jpg",
    "bridge.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d2/2026-11-22_Navigation_bridge_of_Gil_Eannes_1.jpg/1920px-2026-11-22_Navigation_bridge_of_Gil_Eannes_1.jpg",
    "engine-room.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c1/2026-11-22_Engine_room_of_Gil_Eannes_6.jpg/1920px-2026-11-22_Engine_room_of_Gil_Eannes_6.jpg",
    "propeller.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9f/1940s_warship_propeller.jpg/1920px-1940s_warship_propeller.jpg",
    "bulk-carrier.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/15/2024-09-11_HAPPINESS_BULKER_-_IMO_9919515_%E2%80%93_Port_Angeles_WA_USA.jpg/1920px-2024-09-11_HAPPINESS_BULKER_-_IMO_9919515_%E2%80%93_Port_Angeles_WA_USA.jpg",
    "diesel-engine.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/53/1973_MTU_ship_diesel_engine_pic3.JPG/1920px-1973_MTU_ship_diesel_engine_pic3.JPG"
  },
  topicsSoon: [
    { sem: "3 семестр", items: ["1.1 Образование", "1.2 Российская Федерация. Города", "1.3 Страны изучаемого языка: Великобритания, США", "1.4 Основы делового общения", "1.5 Рейс. Случай в море"] },
    { sem: "4 семестр", items: ["2.2 Должностные обязанности судоводителя и судомеханика", "2.3 Саморазвитие в профессии", "2.4 Команды на руль. Команды в машину", "2.5 Приём лоцмана на борт", "2.6 Команды у якоря. Команды швартовки", "2.7 Защита окружающей среды. MARPOL 73/78"] },
    { sem: "5 семестр", items: ["3.1 Огни. Сокращения. Английские лоции", "3.2 Якорные стоянки. Общие сокращения", "3.3 Буи и береговые знаки. Сокращения", "3.4 Приливо-отливные течения", "3.5 Опасности. Сокращения. Английские морские карты", "3.6 Прохождение узкостей и каналов", "3.7 Швартовка", "3.8 Буксировка"] },
    { sem: "6 семестр", items: ["3.9 Грузовые работы. Приём и сдача груза. Иски и претензии", "3.10 Санитарный осмотр судна", "3.11 Таможенный досмотр судна", "3.12 Достижения и инновации в науке и технике", "3.13 Техника безопасности и охрана труда", "3.14 Двигатели внутреннего сгорания"] },
    { sem: "8 семестр", items: ["3.16 Стандартный морской навигационный словарь-разговорник", "3.17 Метеосводки", "3.18 Деловое общение в порту", "3.19 Ведение деловой переписки. Техническая документация"] }
  ]
};
