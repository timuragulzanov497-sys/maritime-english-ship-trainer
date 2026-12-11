/* Content for lesson 2.4 — Sea Training Practice.
   Single source of truth is CONTENT.md. Text, vocabulary, tasks and
   grading scale are copied from it exactly. */
window.ME_DATA = {
  topic: {
    id: "sea-training",
    code: "2.4",
    titleEn: "Sea Training Practice",
    titleRu: "Плавательная практика",
    course: "ОУД.06 Иностранный язык",
    spec: "26.02.03 Судовождение"
  },
  goals: [
    "Узнать, как проходит плавательная практика курсанта.",
    "Освоить 16 новых слов по теме.",
    "Рассказать об обязанностях курсанта на мостике."
  ],
  vocab: [
    { en: "shipboard training", ru: "практика на борту судна", tr: "ШИП-борд ТРЭЙ-нин", def: "Practice and work on a real ship at sea.", audio: "audio/vocab/01.mp3" },
    { en: "practice", ru: "практика", tr: "ПРЭК-тис", def: "Work that teaches you a real job.", audio: "audio/vocab/02.mp3" },
    { en: "mentor", ru: "наставник", tr: "МЭН-тор", def: "An experienced officer who helps a cadet learn.", audio: "audio/vocab/03.mp3" },
    { en: "watch", ru: "вахта", tr: "уотч", def: "A time when an officer drives the ship alone.", audio: "audio/vocab/04.mp3" },
    { en: "logbook", ru: "судовой журнал", tr: "ЛОГ-бук", def: "A book where officers write about the voyage.", audio: "audio/vocab/05.mp3" },
    { en: "report", ru: "отчёт, доклад", tr: "ри-ПОРТ", def: "A written text about your work and results.", audio: "audio/vocab/06.mp3" },
    { en: "certificate", ru: "свидетельство, сертификат", tr: "сэ-ТИ-фи-кэт", def: "A paper that shows your practice is complete.", audio: "audio/vocab/07.mp3" },
    { en: "sextant", ru: "секстан", tr: "СЭК-стэнт", def: "A tool that finds a ship position by the sun.", audio: "audio/vocab/08.mp3" },
    { en: "weather report", ru: "метеосводка, прогноз погоды", tr: "УЭ-зэ ри-ПОРТ", def: "News about wind, rain and sea for sailors.", audio: "audio/vocab/09.mp3" },
    { en: "wheelhouse", ru: "рулевая рубка", tr: "УИЛ-хаус", def: "The room on the bridge with the ship wheel.", audio: "audio/vocab/10.mp3" },
    { en: "superstructure", ru: "надстройка", tr: "СЬЮ-пэ-СТРАК-чэ", def: "The part of a ship that stands above the deck.", audio: "audio/vocab/11.mp3" },
    { en: "cadet", ru: "курсант", tr: "кэ-ДЭТ", def: "A student who studies to become a ship officer.", audio: "audio/vocab/12.mp3" },
    { en: "to transmit", ru: "передавать (по радио)", tr: "ту трэнз-МИТ", def: "To send a message or signal by radio.", audio: "audio/vocab/13.mp3" },
    { en: "to receive", ru: "принимать, получать", tr: "ту ри-СИВ", def: "To get a message, letter or signal.", audio: "audio/vocab/14.mp3" },
    { en: "duty", ru: "обязанность", tr: "ДЬЮ-ти", def: "A job or task that a person must do.", audio: "audio/vocab/15.mp3" },
    { en: "training record", ru: "журнал подготовки, запись о практике", tr: "ТРЭЙ-нин РЭ-корд", def: "A book with notes about a cadet practice.", audio: "audio/vocab/16.mp3" }
  ],
  textAudio: { src: "audio/full-text-helio.mp3" },
  text: [
    "Every cadet of the navigation department must have sea training practice. This shipboard training is a very important part of his studies. At college he learns theory, and on a real ship he learns real work. He sees how officers and seamen work together during a long voyage.",
    "Before the practice, the cadet gets documents from the college and a training record. On board, the master and the officers meet him and show him his cabin in the superstructure.",
    "A mentor helps the cadet during the practice. The mentor is an experienced officer. He gives the cadet tasks, answers his questions, and checks his training record every week. The cadet must do every task well and write about his work in the record in a clear way.",
    "The cadet keeps watch on the bridge with the officer of the watch. In the wheelhouse he learns to steer the ship, to watch other ships, and to work with the radar and the compass.",
    "Practice teaches a cadet more than any book.",
    "The cadet also learns to handle a sextant and to find the position of the ship. He helps the officer to make entries in the logbook and to receive weather reports by radio.",
    "Sometimes the cadet works on deck with the seamen. He learns about mooring lines, lifeboats and safety rules. Every duty on board teaches him something new and useful.",
    "At the end of the practice, the cadet writes a report about his work. The master signs his training record and gives him a certificate. Then the cadet returns to the college. There he tells his group about the ship and the voyage.",
    "Sea training practice makes a cadet a real seaman, step by step."
  ],
  outcomes: [
    { title: "Рассказывать о плавательной практике", desc: "shipboard training, practice, cadet, mentor." },
    { title: "Называть обязанности на мостике", desc: "watch, wheelhouse, sextant, logbook, weather report." },
    { title: "Называть документы практики", desc: "training record, report, certificate." },
    { title: "Использовать 16 слов урока", desc: "в речи и в пересказе текста." },
    { title: "Отвечать на вопросы по тексту", desc: "True / False и вопросы для обсуждения." }
  ],
  homework: "Пересказ текста «Sea Training Practice» с использованием слов урока.",
  discussion: [
    "Why is sea training practice important for a cadet?",
    "Who helps the cadet during the practice?",
    "What does the cadet learn in the wheelhouse?",
    "What does the cadet do on deck?",
    "What does the cadet get at the end of the practice?"
  ],
  /* Interactive tasks: 36 points total. Grade: 90–100% = 5, 75–89% = 4, 60–74% = 3, <60% = 2.
     Split: True/False 6, Matching 6, Diagram 6, Fill-the-gaps 4, Quiz 4, Logbook cloze 4, Find-the-mistake 3, Listen-and-choose 3. */
  tasks: {
    maxScore: 36,
    trueFalse: [
      { s: "Every cadet must have sea training practice.", a: true },
      { s: "At college the cadet learns real work, and on a ship he learns theory.", a: false },
      { s: "A mentor checks the cadet's training record every week.", a: true },
      { s: "The cadet keeps watch on the bridge with the officer.", a: true },
      { s: "The cadet never works on deck with the seamen.", a: false },
      { s: "At the end of the practice, the cadet writes a report.", a: true }
    ],
    matching: [
      { word: "shipboard training", def: "practice and learning on board a real ship" },
      { word: "mentor", def: "an experienced officer who helps and teaches the cadet" },
      { word: "weather report", def: "information about wind, waves and weather at sea" },
      { word: "training record", def: "a book where the cadet's practice and tasks are written" },
      { word: "certificate", def: "an official document about finished training" },
      { word: "to receive", def: "to get something, for example a radio message" }
    ],
    diagram: {
      title: "Плавательная практика курсанта",
      markers: ["practice", "mentor", "watch", "logbook", "report", "certificate"],
      options: ["practice", "mentor", "watch", "logbook", "report", "certificate", "galley", "cargo"]
    },
    gaps: [
      { parts: ["At college he learns theory, and on a real ship he learns real ", "."], options: ["work", "music", "sport"], answer: "work" },
      { parts: ["The mentor gives the cadet tasks, answers his questions, and checks his training ", " every week."], options: ["record", "cabin", "uniform"], answer: "record" },
      { parts: ["He helps the officer to make entries in the logbook and to receive weather ", " by radio."], options: ["reports", "meals", "letters"], answer: "reports" },
      { parts: ["At the end of the practice, the cadet writes a ", " about his work."], options: ["report", "song", "menu"], answer: "report" }
    ],
    quiz: [
      { q: "Where does a cadet learn real work?", options: ["On a real ship", "In the library only", "At home", "In the galley"], answer: 0 },
      { q: "Who is a mentor?", options: ["An experienced officer who helps the cadet", "A cook", "A passenger", "A port officer"], answer: 0 },
      { q: "What does the cadet learn in the wheelhouse?", options: ["To steer the ship and work with the radar", "To cook dinner", "To load cargo", "To paint the ship"], answer: 0 },
      { q: "What does the master sign at the end?", options: ["The training record", "The menu", "A postcard", "The cargo list"], answer: 0 }
    ],
    logbook: {
      heading: "16:00 UTC — CADET TRAINING RECORD (M/V NORTHERN STAR)",
      parts: ["Cadet Ivanov kept ", "{0}", " on the bridge with the officer of the watch today. He steered the ship and worked with the radar in the ", "{1}", ". In the afternoon he received a weather ", "{2}", " by radio. His ", "{3}", " checked the training record and signed it."],
      gaps: [
        { options: ["watch", "dinner", "rest"], answer: "watch" },
        { options: ["wheelhouse", "galley", "hold"], answer: "wheelhouse" },
        { options: ["report", "letter", "meal"], answer: "report" },
        { options: ["mentor", "cook", "seaman"], answer: "mentor" }
      ]
    },
    findError: [
      { text: "At college the cadet learns theory, and on a real ship he learns real music.", wrong: "music", options: ["work", "sport", "cooking"], answer: 0 },
      { text: "The mentor is a young passenger who helps the cadet.", wrong: "passenger", options: ["officer", "cook", "seaman"], answer: 0 },
      { text: "At the end of the practice, the cadet writes a menu about his work.", wrong: "menu", options: ["report", "song", "letter"], answer: 0 }
    ]
  },
  /* Site photos: [file, caption] per slot. Same photos as the presentation. */
  photos: {
    hero: ["oud24-training-cruise.jpg", "training cruise — учебный рейс"],
    spread: ["oud24-cadet-crew.jpg", "cadet with the crew — курсант с экипажем"],
    vocabSide: ["oud24-bridge-cadets.jpg", "cadets on the bridge — курсанты на мостике"],
    s2: [["oud24-training-cruise.jpg", "training cruise — учебный рейс"], ["oud24-bridge-cadets.jpg", "cadets on the bridge — курсанты на мостике"]],
    s3: [["oud24-sextant.jpg", "sextant work — работа с секстаном"], ["oud24-chart-work.jpg", "chart work — работа с картой"]],
    s4: [["oud24-cadet-crew.jpg", "cadet with the crew — курсант с экипажем"], ["oud24-training-cruise.jpg", "training cruise — учебный рейс"]],
    s5: [["oud24-bridge-cadets.jpg", "cadets on the bridge — курсанты на мостике"], ["oud24-sextant.jpg", "sextant work — работа с секстаном"]],
    s6: [["oud24-chart-work.jpg", "chart work — работа с картой"], ["oud24-graduation.jpg", "cadets at graduation — курсанты на выпуске"]]
  },
  pull: "“Practice teaches a cadet more than any book.”",
  slideTitles: {
    s2: "sea training practice — плавательная практика",
    s3: "duties of a cadet — обязанности курсанта",
    s4: "before the practice",
    s5: "watch on the bridge",
    s6: "sextant, logbook and report — секстан, журнал и отчёт"
  },
  /* Remote copies of the same photos (Wikimedia Commons). */
  photoRemote: {
    "oud24-bridge-cadets.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/66/Cadets_from_the_Indonesian_navy_tour_USS_Fort_Worth._%2820186304840%29.jpg/1920px-Cadets_from_the_Indonesian_navy_tour_USS_Fort_Worth._%2820186304840%29.jpg",
    "oud24-cadet-crew.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3b/Cadet_assists_crew_on_USNS_Mercy_150713-M-DN141-040.jpg/1920px-Cadet_assists_crew_on_USNS_Mercy_150713-M-DN141-040.jpg",
    "oud24-chart-work.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/57/CYA_Coastal_Navigation_With_Dead_Reckoning.JPG/1920px-CYA_Coastal_Navigation_With_Dead_Reckoning.JPG",
    "oud24-graduation.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/38/Warsash_Maritime_Deck_Cadets_at_their_2025_Graduation.jpg/1920px-Warsash_Maritime_Deck_Cadets_at_their_2025_Graduation.jpg",
    "oud24-sextant.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/18/US_Navy_040929-N-7034S-004_An_Officer_assigned_to_the_Royal_Australian_Navy%2C_uses_a_sextant_to_measure_the_distance_between_her_ship%2C_HMAS_Adelaide_%28FFG_01%29%2C_and_the_fast_combat_support_ship_USS_Seattle_%28AOE_3%29.jpg/1920px-thumbnail.jpg",
    "oud24-training-cruise.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e6/CGC_Eagle_summer_training_cruise_120731-G-TG089-057.jpg/1920px-CGC_Eagle_summer_training_cruise_120731-G-TG089-057.jpg"
  }
};
