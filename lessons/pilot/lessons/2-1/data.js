/* Content for lesson 2.1 — Sea Practice. Single source of truth is CONTENT.md.
   Text, vocabulary, tasks and grading scale are copied from it exactly. */
window.ME_DATA = {
  topic: {
    id: "sea-practice",
    code: "2.1",
    titleEn: "Sea Practice",
    titleRu: "Плавательная практика",
    course: "СГ.02 Иностранный язык в профессиональной деятельности",
    spec: "26.02.03 Судовождение"
  },
  goals: [
    "Узнать, что такое плавательная практика.",
    "Освоить 16 новых слов по теме.",
    "Рассказать о вахте и швартовке."
  ],
  vocab: [
    { en: "sea practice", ru: "плавательная практика", tr: "СИ ПРЭК-тис", def: "A cadet's first real voyage at sea.", audio: "audio/vocab/01.mp3" },
    { en: "cadet", ru: "курсант", tr: "кэ-ДЭТ", def: "A young seafarer learning the officer's job.", audio: "audio/vocab/02.mp3" },
    { en: "training record book", ru: "книжка регистрации подготовки", tr: "ТРЭЙ-нин РЭ-корд бук", def: "A book where a cadet's tasks are signed.", audio: "audio/vocab/03.mp3" },
    { en: "mentor", ru: "наставник", tr: "МЭН-тор", def: "An officer who guides a young cadet.", audio: "audio/vocab/04.mp3" },
    { en: "watchkeeping", ru: "несение вахты", tr: "УОТЧ-ки-пин", def: "The duty of keeping watch on a ship.", audio: "audio/vocab/05.mp3" },
    { en: "to keep watch", ru: "нести вахту", tr: "ту кип уотч", def: "To stay on duty and watch the sea.", audio: "audio/vocab/06.mp3" },
    { en: "mooring", ru: "швартовка", tr: "МУ-рин", def: "Tying a ship to the quay with lines.", audio: "audio/vocab/07.mp3" },
    { en: "safety drill", ru: "учебная тревога, тренировка по безопасности", tr: "СЭЙФ-ти дрил", def: "A practice for actions in an emergency.", audio: "audio/vocab/08.mp3" },
    { en: "fire drill", ru: "учебная пожарная тревога", tr: "ФАЙ-эр дрил", def: "A practice for a fire on board.", audio: "audio/vocab/09.mp3" },
    { en: "logbook", ru: "судовой журнал", tr: "ЛОГ-бук", def: "A book for recording events on a ship.", audio: "audio/vocab/10.mp3" },
    { en: "muster station", ru: "место сбора по тревоге", tr: "МАС-тэр СТЭЙ-шэн", def: "The place where crew gathers in danger.", audio: "audio/vocab/11.mp3" },
    { en: "duty", ru: "дежурство, обязанность", tr: "ДЬЮ-ти", def: "A task an officer must do at work.", audio: "audio/vocab/12.mp3" },
    { en: "to take bearings", ru: "брать пеленги", tr: "ту тэйк БЭА-ринз", def: "To find a ship's direction to objects.", audio: "audio/vocab/13.mp3" },
    { en: "chart", ru: "морская карта", tr: "чарт", def: "A map used for sailing at sea.", audio: "audio/vocab/14.mp3" },
    { en: "seasickness", ru: "морская болезнь", tr: "СИ-сик-нэс", def: "Feeling ill from the motion of waves.", audio: "audio/vocab/15.mp3" },
    { en: "bridge team", ru: "вахтенная команда мостика", tr: "бридж тим", def: "The team keeping watch on the bridge.", audio: "audio/vocab/16.mp3" }
  ],
  textAudio: { src: "audio/full-text-helio.mp3" },
  text: [
    "Sea practice is the first real voyage of a cadet, when classroom theory is tested at sea. For several weeks the cadet lives and works aboard a merchant vessel as a member of the crew.",
    "Before the voyage, every cadet is issued a training record book, in which each task is signed by the mentor — an experienced officer responsible for the cadet's progress.",
    "The main duty of a cadet is watchkeeping. On the bridge, the cadet keeps watch as part of the bridge team under the officer of the watch: he takes bearings, plots the position on the chart, and reports contacts to the officer.",
    "Cadets also take part in mooring operations, among the most demanding duties on deck. As the vessel approaches the berth, the cadet handles mooring lines under the bosun's orders, until 'All fast fore and aft' confirms the ship is secured to the quay.",
    "Safety is the first rule at sea, so every week the crew holds a safety drill. During a fire drill, cadets must reach their muster station and know where the lifeboats are and how to put on a life jacket.",
    "Every day the cadet makes entries in the logbook and prepares the handover of the watch. In the logbook he records the vessel's position, the weather, and the main events of the day, which the officer of the watch then signs.",
    "Life on board is not easy. Many cadets suffer from seasickness in the first days at sea, although most recover quickly and soon begin to enjoy life on board.",
    "At the end of sea practice, the mentor signs the training record book and the cadet sits an examination on his work. If the result is satisfactory, the practice is completed.",
    "Sea practice turns a cadet into a real seaman."
  ],
  outcomes: [
    { title: "Рассказывать о плавательной практике", desc: "sea practice, cadet, mentor, training record book." },
    { title: "Называть обязанности курсанта", desc: "watchkeeping, bridge team, to keep watch, mooring, duty." },
    { title: "Рассказывать о безопасности на судне", desc: "safety drill, fire drill, muster station, lifeboat, life jacket." },
    { title: "Использовать 16 слов урока", desc: "в речи и в пересказе текста." },
    { title: "Отвечать на вопросы по тексту", desc: "True / False и вопросы для обсуждения." }
  ],
  homework: "Пересказ текста «Sea Practice» с использованием слов урока.",
  discussion: [
    "What does a cadet learn during sea practice?",
    "Who is responsible for a cadet's progress on board?",
    "What does the bridge team do during a watch?",
    "What happens during a fire drill?",
    "Why is the logbook signed by the officer of the watch?"
  ],
  /* Interactive tasks: 36 points total. Grade: 90–100% = 5, 75–89% = 4, 60–74% = 3, <60% = 2.
     Split: True/False 6, Matching 6, Diagram 6, Fill-the-gaps 4, Quiz 4, Logbook cloze 4, Find-the-mistake 3, Listen-and-choose 3. */
  tasks: {
    maxScore: 36,
    trueFalse: [
      { s: "Sea practice is the first real voyage of a cadet, when classroom theory is tested at sea.", a: true },
      { s: "The mentor is an experienced officer responsible for the cadet's progress.", a: true },
      { s: "A cadet keeps watch on the bridge alone, without an officer.", a: false },
      { s: "During a fire drill, cadets must reach their muster station.", a: true },
      { s: "The logbook is signed by the cadet himself.", a: false },
      { s: "At the end of sea practice, the mentor signs the training record book.", a: true }
    ],
    matching: [
      { word: "sea practice", def: "the first real voyage of a cadet, when theory is tested at sea" },
      { word: "mentor", def: "an experienced officer responsible for a cadet's progress" },
      { word: "watchkeeping", def: "the duty of keeping watch on the bridge" },
      { word: "muster station", def: "the place where the crew gathers during a drill" },
      { word: "bridge team", def: "the team that keeps the navigational watch on the bridge" },
      { word: "logbook", def: "the book where the vessel's position, weather and events are recorded" }
    ],
    diagram: {
      title: "Плавательная практика: ключевые этапы",
      markers: ["training record book", "mentor", "bridge team", "chart", "mooring", "muster station"],
      options: ["training record book", "mentor", "bridge team", "chart", "mooring", "muster station", "seasickness", "cabin"]
    },
    gaps: [
      { parts: ["Before the voyage, every cadet is issued a training ", " book."], options: ["record", "log", "diary"], answer: "record" },
      { parts: ["On the bridge, the cadet keeps watch as part of the ", " under the officer of the watch."], options: ["bridge team", "safety drill", "muster station"], answer: "bridge team" },
      { parts: ["During a fire drill, cadets must reach their ", " and know where the lifeboats are."], options: ["muster station", "berth", "quay"], answer: "muster station" },
      { parts: ["In the logbook he records the vessel's ", ", the weather, and the main events of the day."], options: ["position", "seasickness", "duty"], answer: "position" }
    ],
    quiz: [
      { q: "Who is responsible for a cadet's progress during sea practice?", options: ["The bosun", "The mentor", "The pilot", "The cook"], answer: 1 },
      { q: "What does the cadet do on the bridge?", options: ["He cooks for the crew", "He takes bearings and plots the position", "He paints the hull", "He repairs the propeller"], answer: 1 },
      { q: "What does the report 'All fast fore and aft' mean?", options: ["The anchors are ready", "The ship is secured to the quay", "The fire drill has started", "The watch is over"], answer: 1 },
      { q: "What happens at the end of sea practice?", options: ["The cadet sits an examination and the mentor signs the training record book", "The logbook is thrown away", "The cadet becomes the captain", "The vessel is sold"], answer: 0 }
    ],
    logbook: {
      heading: "08:00 UTC — DECK LOGBOOK ENTRY (M/V ASTRAKHAN)",
      parts: ["08:00 — The cadet reported to the bridge for his first watch. The officer of the watch briefed him on the duties of the ", "{0}", " and the standing orders. At 09:30 the crew carried out a fire drill: all hands mustered at their ", "{1}", " and the lifeboats were checked. The cadet plotted the vessel's position on the ", "{2}", " and recorded the weather in the ", "{3}", ". The watch was handed over at 12:00, nothing to report."],
      gaps: [
        { options: ["bridge team", "galley", "engine room"], answer: "bridge team" },
        { options: ["muster stations", "cabins", "berths"], answer: "muster stations" },
        { options: ["chart", "diary", "funnel"], answer: "chart" },
        { options: ["logbook", "menu", "radar"], answer: "logbook" }
      ]
    },
    findError: [
      { text: "On the bridge, the cadet takes bearings, plots the position on the logbook, and reports contacts to the officer.", wrong: "logbook", options: ["mentor", "chart", "muster station"], answer: 1 },
      { text: "Before the voyage, every cadet is issued a training record book, in which each task is signed by the officer of the watch.", wrong: "officer of the watch", options: ["mentor", "bosun", "cadet"], answer: 0 },
      { text: "Cadets also take part in watchkeeping operations, among the most demanding duties on deck.", wrong: "watchkeeping", options: ["seasickness", "chart", "mooring"], answer: 2 }
    ]
  },
  /* Site photos: [file, caption] per slot. Same photos as the presentation. */
  photos: {
    hero: ["ship-at-sea.jpg", "ship at sea"],
    spread: ["cadets-on-deck.jpg", "cadets on deck — курсанты на палубе"],
    vocabSide: ["lifeboat-drill.jpg", "lifeboat drill"],
    s2: [["cadets-on-deck.jpg", "cadets on deck — курсанты на палубе"], ["mooring.jpg", "mooring"]],
    s3: [["mooring.jpg", "mooring"], ["lifeboat-drill.jpg", "lifeboat drill"]],
    s4: [["bridge-watch.jpg", "on watch — на вахте"], ["chart-work.jpg", "chart work — работа с картой"]],
    s5: [["chart-work.jpg", "chart work — работа с картой"], ["bridge-watch.jpg", "on watch — на вахте"]],
    s6: [["lifeboat-drill.jpg", "lifeboat drill"], ["abandon-ship-drill.jpg", "abandon ship drill"]]
  },
  pull: "“Sea practice is the first real voyage of a cadet, when classroom theory is tested at sea.”",
  slideTitles: {
    s2: "sea practice — плавательная практика",
    s3: "duties and safety — обязанности и безопасность",
    s4: "the first voyage",
    s5: "watchkeeping and mooring",
    s6: "safety and life on board — безопасность и жизнь на борту"
  },
  /* Remote copies of the same photos (Wikimedia Commons). Used only when the
     site runs on *.vercel.app, where local assets/ are not deployed yet. */
  photoRemote: {
    "ship-at-sea.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5b/Container_ship_Helga_nearing_Greenock_Ocean_Terminal.jpg/1920px-Container_ship_Helga_nearing_Greenock_Ocean_Terminal.jpg",
    "cadets-on-deck.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e6/CGC_Eagle_summer_training_cruise_120731-G-TG089-057.jpg/1920px-CGC_Eagle_summer_training_cruise_120731-G-TG089-057.jpg",
    "bridge-watch.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/17/An_officer_stands_bridge_watch_at_sea._%288434693293%29.jpg/1920px-An_officer_stands_bridge_watch_at_sea._%288434693293%29.jpg",
    "mooring.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1f/Sailors_Participate_In_Line_Handling_Evolution_%288845687%29.jpg/1920px-Sailors_Participate_In_Line_Handling_Evolution_%288845687%29.jpg",
    "lifeboat-drill.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1a/Lifeboat_drill_%281%29.jpg/1920px-Lifeboat_drill_%281%29.jpg",
    "chart-work.jpg": "https://upload.wikimedia.org/wikipedia/commons/e/e1/US_Navy_041207-N-2805L-069_Signalman_2nd_Class_Jessica_Pulido_plots_USS_Harry_S._Truman%27s_%28CVN_75%29_position_on_a_navigation_chart_on_the_bridge.jpg",
    "abandon-ship-drill.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ac/US_Navy_050909-N-9866B-012_Intelligence_Specialist_1st_Class_Lance_Howell%2C_center%2C_musters_Operations_Department_Sailors_at_their_lifeboat_station_during_an_abandon_ship_drill.jpg/1920px-thumbnail.jpg"
  }
};
