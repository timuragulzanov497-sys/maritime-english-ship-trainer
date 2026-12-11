/* Content for lesson 3.6 — Narrow Channels and Canals.
   Single source of truth is CONTENT.md. Text, vocabulary, tasks and
   grading scale are copied from it exactly. */
window.ME_DATA = {
  topic: {
    id: "narrow-channels",
    code: "3.6",
    titleEn: "Narrow Channels and Canals",
    titleRu: "Прохождение узкостей и каналов",
    course: "СГ.02 Иностранный язык в профессиональной деятельности",
    spec: "26.02.03 Судовождение"
  },
  goals: [
    "Узнать, как судно проходит узкости и каналы.",
    "Освоить 16 новых слов по теме.",
    "Рассказать о шлюзах и лоцманской проводке."
  ],
  vocab: [
    { en: "narrow channel", ru: "узкость", tr: "НЭ-роу ЧЭ-нэл", def: "A place where the water is narrow and shallow.", audio: "audio/vocab/01.mp3" },
    { en: "canal", ru: "канал", tr: "кэ-НЭЛ", def: "A narrow channel made by people between two seas.", audio: "audio/vocab/02.mp3" },
    { en: "lock", ru: "шлюз", tr: "лок", def: "A chamber with gates that lifts or lowers a ship.", audio: "audio/vocab/03.mp3" },
    { en: "transit", ru: "проход, транзит", tr: "ТРЭН-зит", def: "The passage of a ship through a canal or channel.", audio: "audio/vocab/04.mp3" },
    { en: "convoy", ru: "конвой, караван", tr: "КОН-вой", def: "Ships moving one after another at low speed.", audio: "audio/vocab/05.mp3" },
    { en: "to transit a canal", ru: "проходить канал", tr: "ту ТРЭН-зит э кэ-НЭЛ", def: "To pass through a canal from one end.", audio: "audio/vocab/06.mp3" },
    { en: "pilotage", ru: "лоцманская проводка", tr: "ПАЙ-лэ-тидж", def: "Guiding a ship by a pilot who knows local waters.", audio: "audio/vocab/07.mp3" },
    { en: "compulsory pilotage", ru: "обязательная лоцманская проводка", tr: "кэм-ПАЛ-сэ-ри ПАЙ-лэ-тидж", def: "Pilotage that a ship must take by law.", audio: "audio/vocab/08.mp3" },
    { en: "draft", ru: "осадка", tr: "драфт", def: "How deep a ship sits in the water.", audio: "audio/vocab/09.mp3" },
    { en: "air draft", ru: "высота над водой", tr: "эр драфт", def: "The height of a ship above the water.", audio: "audio/vocab/10.mp3" },
    { en: "beam", ru: "ширина судна", tr: "бим", def: "The greatest width of a ship.", audio: "audio/vocab/11.mp3" },
    { en: "speed limit", ru: "ограничение скорости", tr: "спид ЛИ-мит", def: "The fastest speed allowed in a canal.", audio: "audio/vocab/12.mp3" },
    { en: "passing", ru: "расхождение судов", tr: "ПА-син", def: "When two ships go past each other in a channel.", audio: "audio/vocab/13.mp3" },
    { en: "overtaking", ru: "обгон", tr: "оу-вэр-ТЭЙ-кинг", def: "When one ship passes another from behind.", audio: "audio/vocab/14.mp3" },
    { en: "traffic separation scheme", ru: "схема разделения движения", tr: "ТРЭ-фик се-пэ-РЭЙ-шэн ским", def: "Lanes that keep ships moving in safe directions.", audio: "audio/vocab/15.mp3" },
    { en: "bank effect", ru: "эффект берега", tr: "бэнк и-ФЭКТ", def: "The push of water that turns a ship near a bank.", audio: "audio/vocab/16.mp3" },
  ],
  textAudio: { src: "audio/full-text-helio.mp3" },
  text: [
    "A narrow channel is a place where the water is narrow and shallow, and ships must pass it with care. Canals are narrow channels made by people, and they join two seas or a sea and a lake.",
    "Before a transit, the Master checks the draft, the beam and the air draft of the ship. The canal has limits: a ship that is too deep, too wide or too high cannot pass.",
    "Many canals use locks — chambers with gates that lift a ship up or let her down. The ship enters the lock, the gates close, and the water rises or falls until the ship is at the level of the next reach.",
    "In a canal, ships often move in a convoy, one after another, at a low speed. The speed limit is low, because the wash of a fast ship can damage the banks.",
    "Pilotage is compulsory in most canals and narrow channels. The pilot comes on board, takes the conn and guides the ship through, while the Master stays in command.",
    "Passing and overtaking are limited in a narrow channel. A ship may pass another only where the channel is wide enough, and overtaking is often forbidden.",
    "Near the bank, a ship feels the bank effect: the water pushes her stern away from the bank and her bow towards it. The officer must keep the ship in the middle of the channel.",
    "The traffic separation scheme helps ships in busy narrow waters. Ships keep to the right side of the lane, and crossing ships give way.",
    "A good passage plan for a canal lists the locks, the convoy time, the pilot station and the speed limits — and the ship transits safely."
  ],
  outcomes: [
    { title: "Называть элементы канала", desc: "canal, lock, convoy, transit, narrow channel." },
    { title: "Рассказывать о шлюзах", desc: "lock: gates, water rises or falls, level of the next reach." },
    { title: "Рассказывать о лоцманской проводке", desc: "pilotage, compulsory pilotage, pilot station." },
    { title: "Объяснять правила в узкости", desc: "speed limit, passing, overtaking, bank effect." },
    { title: "Использовать 16 слов урока", desc: "в речи, в пересказе текста и в ответах на вопросы." }
  ],
  homework: "Пересказ текста «Narrow Channels and Canals» с использованием слов урока.",
  discussion: [
    "Why must a ship check her draft, beam and air draft before a canal transit?",
    "How does a lock lift a ship up or let her down?",
    "Why do ships move in a convoy in a canal?",
    "What is the bank effect, and why is it dangerous?",
    "Why is pilotage compulsory in most canals and narrow channels?"
  ],
  /* Interactive tasks: 36 points total. Grade: 90–100% = 5, 75–89% = 4, 60–74% = 3, <60% = 2.
     Split: True/False 6, Matching 6, Diagram 6, Fill-the-gaps 4, Quiz 4, Logbook cloze 4, Find-the-mistake 3, Listen-and-choose 3. */
  tasks: {
    maxScore: 36,
    trueFalse: [
      { s: "A canal joins two seas or a sea and a lake.", a: true },
      { s: "A ship that is too deep for a canal can still pass.", a: false },
      { s: "In a lock, the water rises or falls to the level of the next reach.", a: true },
      { s: "The speed limit in a canal is high.", a: false },
      { s: "The pilot takes the conn in a canal, while the Master stays in command.", a: true },
      { s: "Overtaking is always allowed in a narrow channel.", a: false }
    ],
    matching: [
      { word: "lock", def: "a chamber with gates that lifts a ship up or lets her down" },
      { word: "convoy", def: "a group of ships moving one after another" },
      { word: "pilotage", def: "guiding a ship by a pilot who knows the local waters" },
      { word: "bank effect", def: "the push of the water that turns a ship near a bank" },
      { word: "draft", def: "how deep a ship sits in the water" },
      { word: "air draft", def: "the height of a ship above the water" }
    ],
    diagram: {
      title: "Проход канала",
      markers: ["canal", "lock", "convoy", "pilotage", "speed limit", "bank effect"],
      options: ["canal", "lock", "convoy", "pilotage", "speed limit", "bank effect", "transit", "draft"]
    },
    gaps: [
      { parts: ["Before a transit, the Master checks the draft, the beam and the ", " of the ship."], options: ["air draft", "speed limit", "bank effect"], answer: "air draft" },
      { parts: ["The ship enters the lock, the gates close, and the water rises or falls until the ship is at the ", " of the next reach."], options: ["level", "bank", "beam"], answer: "level" },
      { parts: ["The speed limit is low, because the wash of a fast ship can ", " the banks."], options: ["damage", "guide", "lift"], answer: "damage" },
      { parts: ["Near the bank, a ship feels the ", ": the water pushes her stern away from the bank."], options: ["bank effect", "traffic separation", "pilotage"], answer: "bank effect" }
    ],
    quiz: [
      { q: "What does a lock do?", options: ["It lifts a ship up or lets her down", "It joins two seas", "It measures the draft", "It stops the tide"], answer: 0 },
      { q: "Why do ships move in a convoy in a canal?", options: ["To pass at low speed, one after another", "To overtake each other", "To save fuel", "To avoid the pilot"], answer: 0 },
      { q: "Who takes the conn during pilotage in a canal?", options: ["The Master", "The pilot", "The Chief Officer", "The tug master"], answer: 1 },
      { q: "Where must a ship keep in a narrow channel?", options: ["Near the bank", "In the middle of the channel", "On the left side", "At the lock gates"], answer: 1 }
    ],
    logbook: {
      heading: "08:00 UTC — DECK LOGBOOK ENTRY (M/V NORTHERN STAR)",
      parts: ["Vessel at the pilot station at the canal entrance. Draft 9.8 metres, beam 32 metres, air draft 45 metres — all within the canal limits. Pilot embarked at 08:20 and took the conn. Convoy formed: our vessel is third in the ", "{0}", ". Speed limit in the canal is 8 knots; engine set to slow ahead. At 09:10 the vessel entered the first ", "{1}", "; the gates closed and the water fell 6 metres to the level of the next reach. The pilot warned of the ", "{2}", " near the bank and ordered the ship to the middle of the channel. No ", "{3}", " was attempted in the narrow reach. Transit continues as planned."],
      gaps: [
        { options: ["convoy", "lock", "canal"], answer: "convoy" },
        { options: ["lock", "canal", "berth"], answer: "lock" },
        { options: ["bank effect", "speed limit", "pilotage"], answer: "bank effect" },
        { options: ["overtaking", "passing", "transit"], answer: "overtaking" }
      ]
    },
    findError: [
      { text: "A ship that is too deep, too wide or too high can pass a canal.", wrong: "can", options: ["cannot", "must", "will"], answer: 0 },
      { text: "The speed limit in a canal is high, because the wash of a fast ship can damage the banks.", wrong: "high", options: ["low", "fast", "wide"], answer: 0 },
      { text: "Ships keep to the left side of the lane in a traffic separation scheme, and crossing ships give way.", wrong: "left", options: ["right", "middle", "far"], answer: 0 }
    ]
  },
  /* Site photos: [file, caption] per slot. Same photos as the presentation. */
  photos: {
    hero: ["ever-given-suez.jpg", "container ship in the Suez Canal — контейнеровоз в Суэцком канале"],
    spread: ["suez-obstructed.jpg", "Suez Canal — Суэцкий канал"],
    vocabSide: ["panama-lock.jpg", "ship in a Panama Canal lock — судно в шлюзе Панамского канала"],
    s2: [["ever-given-suez.jpg", "container ship in the Suez Canal — контейнеровоз в Суэцком канале"], ["panama-lock-2016.jpg", "Panama Canal lock — шлюз Панамского канала"]],
    s3: [["kiel-canal.jpg", "Kiel Canal — Кильский канал"], ["kiel-friendland.jpg", "ship in the Kiel Canal — судно в Кильском канале"]],
    s4: [["suez-obstructed.jpg", "Suez Canal — Суэцкий канал"], ["panama-lock.jpg", "ship in a Panama Canal lock — судно в шлюзе Панамского канала"]],
    s5: [["panama-lock-2016.jpg", "Panama Canal lock — шлюз Панамского канала"], ["ever-given-suez.jpg", "container ship in the Suez Canal — контейнеровоз в Суэцком канале"]],
    s6: [["kiel-friendland.jpg", "ship in the Kiel Canal — судно в Кильском канале"], ["suez-obstructed.jpg", "Suez Canal — Суэцкий канал"]]
  },
  pull: "“A narrow channel is a place where the water is narrow and shallow, and ships must pass it with care.”",
  slideTitles: {
    s2: "canals — каналы",
    s3: "locks and convoys — шлюзы и конвои",
    s4: "limits before transit",
    s5: "pilotage and passing",
    s6: "bank effect — эффект берега"
  },
  /* Remote copies of the same photos (Wikimedia Commons). */
  photoRemote: {
    "ever-given-suez.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1f/Container_Ship_%27Ever_Given%27_stuck_in_the_Suez_Canal%2C_Egypt_-_March_24th%2C_2021_%2851070311183%29.jpg/1920px-Container_Ship_%27Ever_Given%27_stuck_in_the_Suez_Canal%2C_Egypt_-_March_24th%2C_2021_%2851070311183%29.jpg",
    "suez-obstructed.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/58/Suez_Canal_waterway_obstructed_by_a_container_ship%2C_Egypt.jpg/1920px-Suez_Canal_waterway_obstructed_by_a_container_ship%2C_Egypt.jpg",
    "panama-lock.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/48/Cruise_ship_locking_westbound_thru_Panama_Canal_2016.jpg/1920px-Cruise_ship_locking_westbound_thru_Panama_Canal_2016.jpg",
    "panama-lock-2016.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6a/Panama_Canal_Lock_2016.jpg/1920px-Panama_Canal_Lock_2016.jpg",
    "kiel-canal.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/28/Canal_de_navegaci%C3%B3n_Kiel-Holtenau%2C_Kiel%2C_Alemania%2C_2019-09-10%2C_DD_04.jpg/1920px-Canal_de_navegaci%C3%B3n_Kiel-Holtenau%2C_Kiel%2C_Alemania%2C_2019-09-10%2C_DD_04.jpg",
    "kiel-friendland.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/60/Friendland_in_the_Kiel_Canal_01.jpg/1920px-Friendland_in_the_Kiel_Canal_01.jpg"
  }
};
