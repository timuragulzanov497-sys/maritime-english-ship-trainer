/* Content for the pilot lesson — single source of truth is CONTENT.md.
   Text, vocabulary, tasks and grading scale are copied from it exactly.
   v5 (2026-12-04): text rewritten harder (~B1, exam-calibrated), vocab
   swaps: bulk carrier / forecastle; task set rebuilt to 6 types, 30 pts. */
window.ME_DATA = {
  topic: {
    id: "water-transport",
    code: "1.6",
    titleEn: "Water Transport and Ships",
    titleRu: "Водный транспорт и суда",
    course: "СГ.02 Иностранный язык в профессиональной деятельности",
    spec: "26.02.03 Судовождение"
  },
  goals: [
    "Узнать типы судов, части судна и экипаж.",
    "Освоить 16 новых слов по теме.",
    "Рассказать о трёх департаментах экипажа."
  ],
  vocab: [
    { en: "bulk carrier", ru: "балкер", audio: "audio/vocab/01.mp3" },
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
    { en: "forecastle", ru: "полубак", audio: "audio/vocab/14.mp3" },
    { en: "deck department", ru: "палубная служба", tr: "дек ди-ПАРТ-мэнт", audio: "audio/vocab/15.mp3" },
    { en: "chief engineer", ru: "старший механик", tr: "чиф эн-джи-НИР", audio: "audio/vocab/16.mp3" }
  ],
  textAudio: { src: "audio/full-text-helio.mp3" },
  text: [
    "Water transport remains the backbone of world trade: about 80% of all international cargo is carried by sea. Although aircraft are faster, no other transport can move such volumes of goods so cheaply.",
    "Cargo ships carry dry goods, while bulk carriers transport unpackaged cargo such as grain, coal or iron ore. Container ships carry goods in steel boxes, while tankers carry liquid cargo. Passenger ships and cruise liners carry people, tugboats assist large vessels in port, and icebreakers clear the way through ice.",
    "The main body of a vessel is the hull: the forward part is the bow, the after part the stern, and the raised deck at the bow is the forecastle. The decks are the floors of the ship, and the propeller, driven by the main engine, pushes the vessel forward.",
    "The bridge is where the ship is controlled. From here, the officers navigate, control her speed and watch the radar. Below decks, the engine room houses the main engine, generators and pumps.",
    "Everyone who works on board belongs to the crew, which is divided into three departments: Deck, Engine and Catering.",
    "The Deck Department is responsible for navigation, cargo operations and deck maintenance. The Master is in command of the whole vessel, assisted by the Chief Officer, the head of the department. Navigators, the Bosun and Able Seamen work on deck, and cadets train on the bridge.",
    "The Engine Department looks after the machinery on board. The Chief Engineer is in charge of the department, and the engineers and mechanics maintain the main engine, the generators and the pumps.",
    "The Catering Department provides food for the crew, and the Chief Cook is responsible for preparing the meals.",
    "All three departments work together to keep the vessel and her crew safe."
  ],
  outcomes: [
    { title: "Называть типы судов", desc: "cargo ship, bulk carrier, container ship, tanker, tugboat, icebreaker, passenger ship." },
    { title: "Называть части судна", desc: "hull, bow, stern, forecastle, deck, propeller, bridge, engine room." },
    { title: "Рассказывать о департаментах", desc: "Deck, Engine and Catering Departments: who works there and what they do." },
    { title: "Использовать 16 слов урока", desc: "в речи и в пересказе текста." },
    { title: "Отвечать на вопросы по тексту", desc: "True / False и вопросы для обсуждения." }
  ],
  homework: "Пересказ текста «Water Transport and Ships» с использованием слов урока.",
  discussion: [
    "Why is water transport called the backbone of world trade?",
    "What is the difference between a bulk carrier and a container ship?",
    "What is the most important place on a ship? Why?",
    "Who is in command of the ship?",
    "Why must all three departments work together?"
  ],
  /* Interactive tasks: 36 points total. Grade: 90–100% = 5, 75–89% = 4, 60–74% = 3, <60% = 2.
     Split: True/False 6, Matching 6, Diagram 6, Fill-the-gaps 4, Quiz 4, Logbook cloze 4, Find-the-mistake 3, Listen-and-choose 3. */
  tasks: {
    maxScore: 36,
    trueFalse: [
      { s: "About 80% of all international cargo is carried by sea.", a: true },
      { s: "Bulk carriers transport unpackaged cargo such as grain and coal.", a: true },
      { s: "Tankers carry goods in steel boxes.", a: false },
      { s: "The forecastle is the raised deck at the bow of the vessel.", a: true },
      { s: "The Chief Engineer is the head of the Deck Department.", a: false },
      { s: "Cadets train on the bridge.", a: true }
    ],
    matching: [
      { word: "bulk carrier", def: "a ship that carries unpackaged dry cargo such as grain or coal" },
      { word: "forecastle", def: "the raised deck at the bow of the vessel" },
      { word: "hull", def: "the main body of a vessel" },
      { word: "propeller", def: "it pushes the vessel forward through the water" },
      { word: "bridge", def: "the place from which the ship is controlled" },
      { word: "engine room", def: "the compartment that houses the main engine" }
    ],
    diagram: {
      title: "Схема судна",
      markers: ["bow", "stern", "hull", "deck", "propeller", "bridge"],
      options: ["bow", "stern", "hull", "deck", "propeller", "bridge", "funnel", "anchor"]
    },
    gaps: [
      { parts: ["Bulk carriers transport unpackaged cargo such as grain, coal or ", "."], options: ["iron ore", "steel boxes", "liquid gas"], answer: "iron ore" },
      { parts: ["The decks are the floors of the ship, and the ", ", driven by the main engine, pushes the vessel forward."], options: ["propeller", "forecastle", "bridge"], answer: "propeller" },
      { parts: ["The Master is in command of the whole vessel, assisted by the ", ", the head of the department."], options: ["Chief Officer", "Chief Engineer", "Chief Cook"], answer: "Chief Officer" },
      { parts: ["The Catering Department provides food for the crew, and the ", " is responsible for preparing the meals."], options: ["Chief Cook", "Bosun", "Master"], answer: "Chief Cook" }
    ],
    quiz: [
      { q: "Which vessel carries unpackaged dry cargo such as grain or coal?", options: ["Bulk carrier", "Tanker", "Tugboat", "Passenger ship"], answer: 0 },
      { q: "What is the forecastle?", options: ["The raised deck at the bow", "The lowest deck of the hull", "The place where meals are prepared", "The compartment with the main engine"], answer: 0 },
      { q: "Who assists the Master and heads the Deck Department?", options: ["The Chief Engineer", "The Chief Officer", "The Chief Cook", "The Bosun"], answer: 1 },
      { q: "Which department looks after the main engine, the generators and the pumps?", options: ["The Deck Department", "The Catering Department", "The Engine Department", "The Bridge Department"], answer: 2 }
    ],
    logbook: {
      heading: "08:00 UTC — DECK LOGBOOK ENTRY (M/V NORTHERN STAR)",
      parts: ["Vessel under way at reduced speed in the traffic separation scheme. Bulk carrier sighted ahead, crossing from ", "{0}", ". Master ordered the officer of the watch to monitor the ", "{1}", " and keep clear of the crossing vessel. Deck crew mustered on the ", "{2}", " to prepare the anchors for letting go. Chief Engineer reported the main engine ready for ", "{3}", " on arrival."],
      gaps: [
        { options: ["port", "stern", "funnel"], answer: "port" },
        { options: ["radar", "galley", "propeller"], answer: "radar" },
        { options: ["forecastle", "bridge", "engine room"], answer: "forecastle" },
        { options: ["manoeuvring", "loading", "docking"], answer: "manoeuvring" }
      ]
    },
    findError: [
      { text: "The raised deck at the bow is called the stern, and the crew prepares the anchors there.", wrong: "stern", options: ["bridge", "forecastle", "engine room"], answer: 1 },
      { text: "The tanker carries its cargo in steel boxes stacked on deck.", wrong: "tanker", options: ["bulk carrier", "container ship", "icebreaker"], answer: 1 },
      { text: "The Chief Engineer is the head of the Deck Department and assists the Master with navigation.", wrong: "Engineer", options: ["Cook", "Bosun", "Officer"], answer: 2 }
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
  pull: "“Water transport remains the backbone of world trade: about 80% of all international cargo is carried by sea.”",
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
