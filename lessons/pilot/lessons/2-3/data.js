/* Content for lesson 2.3 — Professional Self-Development.
   Single source of truth is CONTENT.md. Text, vocabulary, tasks and
   grading scale are copied from it exactly. */
window.ME_DATA = {
  topic: {
    id: "self-development",
    code: "2.3",
    titleEn: "Professional Self-Development",
    titleRu: "Саморазвитие в профессии",
    course: "СГ.02 Иностранный язык в профессиональной деятельности",
    spec: "26.02.03 Судовождение"
  },
  goals: [
    "Узнать, как моряк развивает себя в профессии.",
    "Освоить 16 новых слов по теме.",
    "Рассказать о тренажёрах, целях и самооценке."
  ],
  vocab: [
    { en: "self-development", ru: "саморазвитие", tr: "сэлф-ди-ВЭ-лоп-мэнт", def: "Learning and growing through your whole career.", audio: "audio/vocab/01.mp3" },
    { en: "skill", ru: "навык, умение", tr: "скил", def: "Something you learn to do well.", audio: "audio/vocab/02.mp3" },
    { en: "to develop", ru: "развивать", tr: "ту ди-ВЭ-лоп", def: "To grow a skill over time.", audio: "audio/vocab/03.mp3" },
    { en: "mentor", ru: "наставник", tr: "МЭН-тор", def: "An officer who guides a younger seafarer.", audio: "audio/vocab/04.mp3" },
    { en: "simulator", ru: "тренажёр", tr: "СИ-мью-лэй-тэр", def: "A machine for safe training without real risk.", audio: "audio/vocab/05.mp3" },
    { en: "emergency", ru: "чрезвычайная ситуация, авария", tr: "и-МЁ-джен-си", def: "A sudden dangerous event on a ship.", audio: "audio/vocab/06.mp3" },
    { en: "certificate", ru: "свидетельство, сертификат", tr: "сэ-ТИ-фи-кэт", def: "A paper that proves your training or rank.", audio: "audio/vocab/07.mp3" },
    { en: "to keep up to date", ru: "поддерживать в актуальном состоянии", tr: "ту кип ап ту дэйт", def: "To stay current with new rules.", audio: "audio/vocab/08.mp3" },
    { en: "goal", ru: "цель", tr: "гоул", def: "Something you plan to reach in future.", audio: "audio/vocab/09.mp3" },
    { en: "timetable", ru: "расписание, график", tr: "ТАЙМ-тэй-бл", def: "A plan showing when each task is done.", audio: "audio/vocab/10.mp3" },
    { en: "self-assessment", ru: "самооценка", tr: "сэлф-э-СЭС-мэнт", def: "An honest look at your own work.", audio: "audio/vocab/11.mp3" },
    { en: "to improve", ru: "улучшать, совершенствовать", tr: "ту им-ПРУВ", def: "To make your work or skill better.", audio: "audio/vocab/12.mp3" },
    { en: "habit", ru: "привычка", tr: "ХЭ-бит", def: "Something you do often without thinking.", audio: "audio/vocab/13.mp3" },
    { en: "manual", ru: "руководство, инструкция", tr: "МЭНЬ-ю-эл", def: "A book with rules for using equipment.", audio: "audio/vocab/14.mp3" },
    { en: "rank", ru: "звание; должность", tr: "рэнк", def: "An officer's job level on a ship.", audio: "audio/vocab/15.mp3" },
    { en: "career", ru: "карьера", tr: "кэ-РИА", def: "Your working life in one profession.", audio: "audio/vocab/16.mp3" }
  ],
  textAudio: { src: "audio/full-text-helio.mp3" },
  text: [
    "A seafarer never stops learning. Ships, rules and equipment change every year, so every officer must develop his professional skills all through his career. New rules, new ships and new technology appear all the time, and only a seafarer who keeps learning can work with them.",
    "Self-development begins at the maritime academy, where cadets study navigation, English and safety. But the academy gives only the base: real learning continues at sea, on a real ship. At the academy, cadets also learn discipline, teamwork and the habit of study, which stay with them at sea.",
    "On board, a young officer learns from his mentor and from the bridge team. He watches experienced officers, asks questions, and practises every new skill until it becomes habit.",
    "Modern ships also offer simulators, where officers train for storms, engine failures and emergencies without any risk. In the simulator, a mistake costs nothing, but teaches a lot.",
    "Reading is another part of self-development. Officers study new editions of the COLREGs, safety bulletins and professional journals, and they keep their certificates up to date.",
    "English is a key skill for self-development. Most manuals, courses and examinations are in English, so an officer who reads English well learns faster than others.",
    "Every officer should set clear goals: a new certificate, a higher rank, or a new skill such as working with ECDIS. A written plan and a timetable make the goal real.",
    "Self-assessment helps too: after each voyage, the officer asks himself what went well and what must improve. Honest answers show the next step in his development.",
    "A seafarer who learns all his life stays safe, keeps his job, and grows in his profession. That is why the best officers are the best students: they never stop learning."
  ],
  outcomes: [
    { title: "Рассказывать о саморазвитии моряка", desc: "self-development, skill, mentor, habit." },
    { title: "Называть способы развития", desc: "simulator, manual, certificate, to keep up to date." },
    { title: "Рассказывать о целях и самооценке", desc: "goal, timetable, self-assessment, to improve." },
    { title: "Использовать 16 слов урока", desc: "в речи и в пересказе текста." },
    { title: "Отвечать на вопросы по тексту", desc: "True / False и вопросы для обсуждения." }
  ],
  homework: "Пересказ текста «Professional Self-Development» с использованием слов урока.",
  discussion: [
    "Why must a seafarer never stop learning?",
    "What can a young officer learn from his mentor?",
    "Why is a simulator a good place to train for emergencies?",
    "Why is English important for self-development?",
    "What helps an officer assess his own progress?"
  ],
  /* Interactive tasks: 36 points total. Grade: 90–100% = 5, 75–89% = 4, 60–74% = 3, <60% = 2.
     Split: True/False 6, Matching 6, Diagram 6, Fill-the-gaps 4, Quiz 4, Logbook cloze 4, Find-the-mistake 3, Listen-and-choose 3. */
  tasks: {
    maxScore: 36,
    trueFalse: [
      { s: "A seafarer never stops learning.", a: true },
      { s: "The academy gives an officer everything he will ever need.", a: false },
      { s: "In the simulator, a mistake costs nothing but teaches a lot.", a: true },
      { s: "Most manuals, courses and examinations are in English.", a: true },
      { s: "A written plan and a timetable make the goal real.", a: true },
      { s: "Self-assessment is done only by the mentor.", a: false }
    ],
    matching: [
      { word: "self-development", def: "the process of learning and improving through your whole career" },
      { word: "simulator", def: "a machine that copies real conditions for training without risk" },
      { word: "mentor", def: "an experienced officer who teaches and guides a younger one" },
      { word: "timetable", def: "a plan that shows when each task must be done" },
      { word: "self-assessment", def: "an honest judgement of your own work and progress" },
      { word: "habit", def: "something you do often and without thinking" }
    ],
    diagram: {
      title: "Путь саморазвития моряка",
      markers: ["skill", "mentor", "simulator", "manual", "goal", "self-assessment"],
      options: ["skill", "mentor", "simulator", "manual", "goal", "self-assessment", "certificate", "rank"]
    },
    gaps: [
      { parts: ["On board, a young officer learns from his ", " and from the bridge team."], options: ["mentor", "cadet", "cook"], answer: "mentor" },
      { parts: ["In the simulator, a mistake costs nothing, but teaches ", "."], options: ["a lot", "nothing", "a little"], answer: "a lot" },
      { parts: ["Most manuals, courses and examinations are in English, so an officer who reads English well learns ", " than others."], options: ["faster", "slower", "worse"], answer: "faster" },
      { parts: ["A written plan and a ", " make the goal real."], options: ["timetable", "habit", "manual"], answer: "timetable" }
    ],
    quiz: [
      { q: "Where does self-development begin?", options: ["At the maritime academy", "On the simulator", "In the engine room", "At the muster station"], answer: 0 },
      { q: "What is a simulator used for?", options: ["Training for storms, engine failures and emergencies without risk", "Real voyages", "Cargo operations", "Medical examinations"], answer: 0 },
      { q: "Why is English a key skill?", options: ["Most manuals, courses and examinations are in English", "Because the crew speaks only English", "Because the Master orders it", "Because the ship sails to England"], answer: 0 },
      { q: "What shows the next step in development?", options: ["Honest self-assessment", "A new uniform", "A longer voyage", "A bigger salary"], answer: 0 }
    ],
    logbook: {
      heading: "18:00 UTC — TRAINING RECORD (M/V NORTHERN STAR)",
      parts: ["Cadet Ivanov completed two hours in the bridge ", "{0}", " today, practising actions in a storm and an engine failure. He read the new edition of the safety ", "{1}", " and made notes. His ", "{2}", " for the next month is a new certificate in ECDIS. The mentor's ", "{3}", " of his work is good: he learns fast and asks the right questions."],
      gaps: [
        { options: ["simulator", "manual", "engine room"], answer: "simulator" },
        { options: ["bulletin", "timetable", "habit"], answer: "bulletin" },
        { options: ["goal", "skill", "rank"], answer: "goal" },
        { options: ["self-assessment", "certificate", "manual"], answer: "self-assessment" }
      ]
    },
    findError: [
      { text: "On board, a young officer learns from his cadet and from the bridge team.", wrong: "cadet", options: ["mentor", "cook", "master"], answer: 0 },
      { text: "In the simulator, a mistake costs nothing, but teaches a timetable.", wrong: "timetable", options: ["a lot", "a skill", "a manual"], answer: 0 },
      { text: "Every officer should set clear goals: a new certificate, a higher rank, or a new manual such as working with ECDIS.", wrong: "manual", options: ["skill", "habit", "goal"], answer: 0 }
    ]
  },
  /* Site photos: [file, caption] per slot. Same photos as the presentation. */
  photos: {
    hero: ["simulator.jpg", "simulator — тренажёр"],
    spread: ["sail-training.jpg", "sail training — парусная практика"],
    vocabSide: ["chart-work.jpg", "chart work — работа с картой"],
    s2: [["simulator.jpg", "simulator — тренажёр"], ["chart-work.jpg", "chart work"]],
    s3: [["sail-training.jpg", "sail training"], ["lifeboat-drill.jpg", "lifeboat drill — учебная тревога"]],
    s4: [["cadets-on-deck.jpg", "cadets on deck — курсанты на палубе"], ["simulator.jpg", "simulator"]],
    s5: [["chart-work.jpg", "chart work — работа с картой"], ["bridge-watch.jpg", "bridge watch"]],
    s6: [["lifeboat-drill.jpg", "lifeboat drill — учебная тревога"], ["sail-training.jpg", "sail training"]]
  },
  pull: "“A seafarer never stops learning.”",
  slideTitles: {
    s2: "learning at sea — учёба в море",
    s3: "skills and goals — навыки и цели",
    s4: "learning all life",
    s5: "simulator and reading",
    s6: "goals and self-assessment — цели и самооценка"
  },
  /* Remote copies of the same photos (Wikimedia Commons). */
  photoRemote: {
    "bridge-watch.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/17/An_officer_stands_bridge_watch_at_sea._%288434693293%29.jpg/1920px-An_officer_stands_bridge_watch_at_sea._%288434693293%29.jpg",
    "cadets-on-deck.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e6/CGC_Eagle_summer_training_cruise_120731-G-TG089-057.jpg/1920px-CGC_Eagle_summer_training_cruise_120731-G-TG089-057.jpg",
    "chart-work.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e1/US_Navy_041207-N-2805L-069_Signalman_2nd_Class_Jessica_Pulido_plots_USS_Harry_S._Truman%27s_%28CVN_75%29_position_on_a_navigation_chart_on_the_bridge.jpg/1920px-US_Navy_041207-N-2805L-069_Signalman_2nd_Class_Jessica_Pulido_plots_USS_Harry_S._Truman%27s_%28CVN_75%29_position_on_a_navigation_chart_on_the_bridge.jpg",
    "lifeboat-drill.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1a/Lifeboat_drill_%281%29.jpg/1920px-Lifeboat_drill_%281%29.jpg",
    "sail-training.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ee/Bringing_Down_the_Sails_DVIDS45728.jpg/1920px-Bringing_Down_the_Sails_DVIDS45728.jpg",
    "simulator.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/19/Simulator_360-Control_Tug_OSV_Training_Centre_%2814343359371%29.jpg/1920px-Simulator_360-Control_Tug_OSV_Training_Centre_%2814343359371%29.jpg"
  }
};
