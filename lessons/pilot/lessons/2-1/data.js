/* Content for lesson 2.1 — Sea Practice. Single source of truth is CONTENT.md.
   Text, vocabulary, tasks and grading scale are copied from it exactly. */
window.ME_DATA = {
  topic: {
    id: "sea-practice",
    code: "2.1",
    titleEn: "Sea Practice",
    titleRu: "Плавательная практика",
    course: "СГ.02 Иностранный язык в профессиональной деятельности",
    spec: "26.02.03 Судовождение",
    level: "A2"
  },
  goals: [
    "Узнать, что такое плавательная практика.",
    "Освоить 16 новых слов по теме.",
    "Рассказать о вахте и швартовке."
  ],
  vocab: [
    { en: "sea practice", ru: "плавательная практика", audio: "audio/vocab/01.mp3" },
    { en: "cadet", ru: "курсант", audio: "audio/vocab/02.mp3" },
    { en: "training record book", ru: "книжка регистрации подготовки", audio: "audio/vocab/03.mp3" },
    { en: "mentor", ru: "наставник", audio: "audio/vocab/04.mp3" },
    { en: "watchkeeping", ru: "несение вахты", audio: "audio/vocab/05.mp3" },
    { en: "to keep watch", ru: "нести вахту", audio: "audio/vocab/06.mp3" },
    { en: "mooring", ru: "швартовка", audio: "audio/vocab/07.mp3" },
    { en: "safety drill", ru: "учебная тревога, тренировка по безопасности", audio: "audio/vocab/08.mp3" },
    { en: "fire drill", ru: "учебная пожарная тревога", audio: "audio/vocab/09.mp3" },
    { en: "logbook", ru: "судовой журнал", audio: "audio/vocab/10.mp3" },
    { en: "diary", ru: "дневник", audio: "audio/vocab/11.mp3" },
    { en: "duty", ru: "дежурство, обязанность", audio: "audio/vocab/12.mp3" },
    { en: "to take bearings", ru: "брать пеленги", audio: "audio/vocab/13.mp3" },
    { en: "chart", ru: "морская карта", audio: "audio/vocab/14.mp3" },
    { en: "seasickness", ru: "морская болезнь", audio: "audio/vocab/15.mp3" },
    { en: "life at sea", ru: "жизнь в море", audio: "audio/vocab/16.mp3" }
  ],
  textAudio: { src: "audio/full-text-helio.mp3" },
  text: [
    "Sea practice is the first real voyage of a cadet. It is a very important part of training for a future officer. During sea practice, a cadet works on a real ship and learns life at sea.",
    "Every cadet has a training record book. In this book, the cadet writes all tasks and skills. A mentor helps the cadet. The mentor is an experienced officer.",
    "The main duty of a cadet is watchkeeping. A cadet learns to keep watch on the bridge with an officer. He watches the sea, the radar, and other ships. He also learns to take bearings and to work with a chart.",
    "Cadets also take part in mooring. They help to tie the ship to the quay with ropes. It is hard work, but it is very important.",
    "Safety is the first rule at sea. Every week, the crew has a safety drill. The fire drill is very important. Cadets learn where the lifeboats are and how to use a life jacket.",
    "Every day, a cadet writes in his diary and in the logbook. In the diary, he writes about his work. In the logbook, he writes the position of the ship, the weather, and the events of the day.",
    "Life at sea is not easy. Many cadets have seasickness in the first days. But after some days, they feel better and enjoy the sea.",
    "At the end of sea practice, the mentor signs the training record book. The cadet takes an exam for his work.",
    "Sea practice makes a cadet a real seaman."
  ],
  outcomes: [
    { title: "Рассказывать о плавательной практике", desc: "sea practice, cadet, mentor, training record book." },
    { title: "Называть обязанности курсанта", desc: "watchkeeping, to keep watch, mooring, duty." },
    { title: "Рассказывать о безопасности на судне", desc: "safety drill, fire drill, lifeboat, life jacket." },
    { title: "Использовать 16 слов урока", desc: "в речи и в пересказе текста." },
    { title: "Отвечать на вопросы по тексту", desc: "True / False и вопросы для обсуждения." }
  ],
  homework: "Пересказ текста «Sea Practice» с использованием слов урока.",
  discussion: [
    "What is sea practice?",
    "Who helps a cadet on the ship?",
    "What is the main duty of a cadet?",
    "What do cadets do during mooring?",
    "Why is safety the first rule at sea?"
  ],
  /* Interactive tasks: 30 points total. Grade: 90–100% = 5, 75–89% = 4, 60–74% = 3, <60% = 2. */
  tasks: {
    maxScore: 30,
    trueFalse: [
      { s: "Sea practice is the first real voyage of a cadet.", a: true },
      { s: "The mentor is a young cadet.", a: false },
      { s: "A cadet learns to keep watch on the bridge.", a: true },
      { s: "Mooring is a safety drill.", a: false },
      { s: "A cadet writes in his diary every day.", a: true },
      { s: "The mentor signs the training record book at the end of sea practice.", a: true }
    ],
    matching: [
      { word: "sea practice", def: "the first real voyage of a cadet" },
      { word: "mentor", def: "an experienced officer who helps a cadet" },
      { word: "watchkeeping", def: "the duty on the bridge" },
      { word: "mooring", def: "tying the ship to the quay" },
      { word: "safety drill", def: "training for an emergency at sea" },
      { word: "logbook", def: "the book with the position of the ship and the weather" },
      { word: "diary", def: "a book about your work and feelings" },
      { word: "chart", def: "a map of the sea" }
    ],
    diagramTerms: ["bow", "stern", "hull", "deck", "propeller", "bridge", "funnel", "anchor"],
    gaps: [
      { parts: ["Every cadet has a training ", " book."], options: ["record", "diary", "chart"], answer: "record" },
      { parts: ["A cadet learns to ", " watch on the bridge."], options: ["keep", "take", "make"], answer: "keep" },
      { parts: ["Cadets help to tie the ship to the quay. This is ", "."], options: ["mooring", "seasickness", "diary"], answer: "mooring" },
      { parts: ["In the ", ", a cadet writes the position of the ship and the weather."], options: ["logbook", "diary", "chart"], answer: "logbook" }
    ],
    quiz: [
      { q: "Who helps a cadet during sea practice?", options: ["A passenger", "The mentor", "The cook", "A tourist"], answer: 1 },
      { q: "What is the main duty of a cadet?", options: ["Cooking meals", "Painting the hull", "Watchkeeping", "Selling tickets"], answer: 2 },
      { q: "What do cadets do during mooring?", options: ["Tie the ship to the quay", "Take bearings", "Write in the diary", "Sleep in the cabin"], answer: 0 },
      { q: "What happens at the end of sea practice?", options: ["The ship stops forever", "The diary is lost", "The cadet goes home without an exam", "The mentor signs the training record book"], answer: 3 }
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
  pull: "“Sea practice is the first real voyage of a cadet.”",
  slideTitles: {
    s2: "sea practice — плавательная практика",
    s3: "duties and safety — обязанности и безопасность",
    s4: "the first voyage",
    s5: "watchkeeping and mooring",
    s6: "safety and life at sea — безопасность и жизнь в море"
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
