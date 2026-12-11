/* Content for lesson 2.1 — The Navigator's Profession.
   Single source of truth is CONTENT.md. Text, vocabulary, tasks and
   grading scale are copied from it exactly. */
window.ME_DATA = {
  topic: {
    id: "navigator-profession",
    code: "2.1",
    titleEn: "The Navigator's Profession",
    titleRu: "Профессия «Судоводитель». Занятие в Мореходном колледже. Роль иностранного языка в специальности",
    course: "ОУД.06 Иностранный язык",
    spec: "26.02.03 Судовождение"
  },
  goals: [
    "Узнать о профессии судоводителя и учёбе в мореходном колледже.",
    "Освоить 16 новых слов по теме.",
    "Рассказать, зачем судоводителю нужен английский язык."
  ],
  vocab: [
    { en: "navigator", ru: "судоводитель, штурман", tr: "НЭ-ви-гэй-тэр", def: "An officer who drives a ship safely between ports.", audio: "audio/vocab/01.mp3" },
    { en: "cadet", ru: "курсант", tr: "кэ-ДЭТ", def: "A student who studies to become a ship officer.", audio: "audio/vocab/02.mp3" },
    { en: "maritime college", ru: "мореходный колледж", tr: "МЭ-ри-тайм КО-лидж", def: "A college that trains future seamen and officers.", audio: "audio/vocab/03.mp3" },
    { en: "navigation department", ru: "судоводительское отделение", tr: "нэ-ви-ГЭЙ-шэн ди-ПАРТ-мэнт", def: "The part of a college that trains future navigators.", audio: "audio/vocab/04.mp3" },
    { en: "profession", ru: "профессия", tr: "про-ФЭ-шэн", def: "A job that needs special study and training.", audio: "audio/vocab/05.mp3" },
    { en: "simulator", ru: "тренажёр", tr: "СИ-мью-лэй-тэр", def: "A machine that copies real ship driving for practice.", audio: "audio/vocab/06.mp3" },
    { en: "facility", ru: "помещение, оборудование; объект", tr: "фэ-СИ-ли-ти", def: "A room or equipment used for study and work.", audio: "audio/vocab/07.mp3" },
    { en: "course", ru: "курс (учебный); курс судна", tr: "корс", def: "A set of lessons in one subject at college.", audio: "audio/vocab/08.mp3" },
    { en: "subject", ru: "учебный предмет", tr: "САБ-джэкт", def: "A school topic like maths, physics or English.", audio: "audio/vocab/09.mp3" },
    { en: "chart", ru: "морская карта", tr: "чарт", def: "A sea map that shows water, land and safe ways.", audio: "audio/vocab/10.mp3" },
    { en: "compass", ru: "компас", tr: "КАМ-пэс", def: "A tool that shows direction at sea and on land.", audio: "audio/vocab/11.mp3" },
    { en: "sextant", ru: "секстан", tr: "СЭК-стэнт", def: "A tool that finds a ship position by the sun.", audio: "audio/vocab/12.mp3" },
    { en: "bridge", ru: "ходовой мостик", tr: "бридж", def: "The place on a ship where officers drive it.", audio: "audio/vocab/13.mp3" },
    { en: "to study", ru: "учиться, изучать", tr: "ту СТА-ди", def: "To learn a subject at school or at college.", audio: "audio/vocab/14.mp3" },
    { en: "foreign language", ru: "иностранный язык", tr: "ФО-рин ЛЭН-гвидж", def: "A language from another country, like English.", audio: "audio/vocab/15.mp3" },
    { en: "diploma", ru: "диплом", tr: "ди-ПЛОУ-мэ", def: "A paper that shows you finished your studies.", audio: "audio/vocab/16.mp3" }
  ],
  textAudio: { src: "audio/full-text-helio.mp3" },
  text: [
    "A navigator is an officer who drives a ship safely from one port to another. He plans the voyage, works with charts, and stands on the bridge in all weather. It is a serious and interesting profession for young people who love the sea.",
    "Our cadets study at a maritime college. The navigation department trains future navigators, and other departments train engineers and radio operators. Every cadet wears a uniform and follows the rules of the college. Cadets also learn to work in a team and to help each other in class and in practical work every day.",
    "The course of study lasts several years. Cadets have many subjects: mathematics, physics, navigation, seamanship and English. Lessons begin in the morning, and in the afternoon cadets do practical work.",
    "The college has good facilities for study. There are classrooms, a library and a modern simulator. In the simulator, cadets learn to drive a ship, use the radar and give orders on the bridge.",
    "A navigator must know his ship and the sea very well.",
    "In navigation lessons, cadets work with a chart, a compass and a sextant. They learn to find the position of the ship and to choose a safe course. These skills will help them at sea.",
    "English is an important foreign language for a navigator. Ships visit ports in many countries, and crews often speak English. A navigator reads English documents and talks with pilots and port officers.",
    "In the future, a cadet will finish the college and get a diploma. Then he will work on a ship, first as a young officer and later as a master. His English will help him every day.",
    "So the profession of a navigator begins at college, with books, charts and English lessons."
  ],
  outcomes: [
    { title: "Рассказывать о профессии судоводителя", desc: "navigator, profession, bridge, chart." },
    { title: "Называть учёбу в колледже", desc: "cadet, maritime college, navigation department, subject, course." },
    { title: "Называть учебное оборудование", desc: "simulator, facility, compass, sextant." },
    { title: "Объяснять роль английского языка", desc: "foreign language, to study, diploma." },
    { title: "Использовать 16 слов урока", desc: "в речи и в пересказе текста." }
  ],
  homework: "Пересказ текста «The Navigator's Profession» с использованием слов урока.",
  discussion: [
    "What does a navigator do on a ship?",
    "Where do future navigators study?",
    "What subjects do cadets have at the college?",
    "What do cadets learn in the simulator?",
    "Why does a navigator need English?"
  ],
  /* Interactive tasks: 36 points total. Grade: 90–100% = 5, 75–89% = 4, 60–74% = 3, <60% = 2.
     Split: True/False 6, Matching 6, Diagram 6, Fill-the-gaps 4, Quiz 4, Logbook cloze 4, Find-the-mistake 3, Listen-and-choose 3. */
  tasks: {
    maxScore: 36,
    trueFalse: [
      { s: "A navigator drives a ship safely from one port to another.", a: true },
      { s: "The navigation department trains cooks.", a: false },
      { s: "Cadets study navigation, seamanship and English.", a: true },
      { s: "In the simulator, cadets learn to drive a ship.", a: true },
      { s: "A navigator never talks with pilots and port officers.", a: false },
      { s: "After college, a cadet will get a diploma.", a: true }
    ],
    matching: [
      { word: "navigator", def: "an officer who drives a ship safely from port to port" },
      { word: "cadet", def: "a young person who studies at a maritime college" },
      { word: "simulator", def: "a machine for training where cadets practise driving a ship" },
      { word: "chart", def: "a map of the sea that shows coasts and safe water" },
      { word: "sextant", def: "an instrument for finding the position of a ship by the sun and stars" },
      { word: "diploma", def: "a document that a cadet gets after finishing the college" }
    ],
    diagram: {
      title: "Профессия судоводителя",
      markers: ["navigator", "college", "navigation", "English", "cadet", "profession"],
      options: ["navigator", "college", "navigation", "English", "cadet", "profession", "engine room", "cargo"]
    },
    gaps: [
      { parts: ["A navigator plans the voyage, works with ", ", and stands on the bridge in all weather."], options: ["charts", "books", "letters"], answer: "charts" },
      { parts: ["The navigation department trains future ", "."], options: ["navigators", "cooks", "doctors"], answer: "navigators" },
      { parts: ["In the simulator, cadets learn to drive a ship, use the radar and give ", " on the bridge."], options: ["orders", "lessons", "meals"], answer: "orders" },
      { parts: ["Ships visit ports in many countries, and crews often speak ", "."], options: ["English", "Latin", "music"], answer: "English" }
    ],
    quiz: [
      { q: "Who drives a ship safely from one port to another?", options: ["A navigator", "A cook", "A passenger", "A pilot only"], answer: 0 },
      { q: "Where do our cadets study?", options: ["At a maritime college", "On a fishing boat", "At a hospital", "In a port office"], answer: 0 },
      { q: "What do cadets use in navigation lessons?", options: ["A chart, a compass and a sextant", "A knife and a pan", "A guitar", "A bus ticket"], answer: 0 },
      { q: "Why is English important for a navigator?", options: ["He reads English documents and talks with pilots", "He sings English songs", "He writes poems", "He never leaves the college"], answer: 0 }
    ],
    logbook: {
      heading: "09:00 — COLLEGE TRAINING RECORD (NAVIGATION DEPARTMENT)",
      parts: ["Cadets of the first course had a lesson in the ", "{0}", " today. They practised driving a ship and giving orders on the bridge. After the lesson, the group worked with a ", "{1}", " and a compass in the classroom. In the afternoon, the cadets had an ", "{2}", " lesson and read a text about the navigator's ", "{3}", "."],
      gaps: [
        { options: ["simulator", "galley", "hold"], answer: "simulator" },
        { options: ["chart", "menu", "ticket"], answer: "chart" },
        { options: ["English", "music", "sport"], answer: "English" },
        { options: ["profession", "holiday", "family"], answer: "profession" }
      ]
    },
    findError: [
      { text: "A navigator is a cook who drives a ship safely from one port to another.", wrong: "cook", options: ["officer", "passenger", "teacher"], answer: 0 },
      { text: "The navigation department trains future engineers.", wrong: "engineers", options: ["navigators", "cooks", "doctors"], answer: 0 },
      { text: "In the simulator, cadets learn to cook meals for the crew.", wrong: "cook", options: ["drive", "sing", "draw"], answer: 0 }
    ]
  },
  /* Site photos: [file, caption] per slot. Same photos as the presentation. */
  photos: {
    hero: ["oud21-cadets.jpg", "training ship — учебное судно"],
    spread: ["oud21-simulator.jpg", "bridge simulator — тренажёр мостика"],
    vocabSide: ["oud21-chart.jpg", "chart work — работа с картой"],
    s2: [["oud21-classroom.jpg", "classroom lesson — занятие в аудитории"], ["oud21-chart.jpg", "chart work — работа с картой"]],
    s3: [["oud21-sextant.jpg", "sextant — секстан"], ["oud21-compass.jpg", "compass bearing — пеленг по компасу"]],
    s4: [["oud21-cadets.jpg", "training ship — учебное судно"], ["oud21-classroom.jpg", "classroom lesson — занятие в аудитории"]],
    s5: [["oud21-simulator.jpg", "bridge simulator — тренажёр мостика"], ["oud21-sextant.jpg", "sextant — секстан"]],
    s6: [["oud21-compass.jpg", "compass bearing — пеленг по компасу"], ["oud21-chart.jpg", "chart work — работа с картой"]]
  },
  pull: "“A navigator must know his ship and the sea very well.”",
  slideTitles: {
    s2: "at the maritime college — в мореходном колледже",
    s3: "navigator's tools — инструменты судоводителя",
    s4: "the navigator's profession",
    s5: "study and training",
    s6: "English for a navigator — английский для судоводителя"
  },
  /* Remote copies of the same photos (Wikimedia Commons). */
  photoRemote: {
    "oud21-cadets.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/42/The_Guayas_%28Tall_Ship%29_Leaves_Dublin_-_Sunday_26th._August_%287864794282%29.jpg/1920px-The_Guayas_%28Tall_Ship%29_Leaves_Dublin_-_Sunday_26th._August_%287864794282%29.jpg",
    "oud21-chart.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/26/CYA_Coastal_Navigation_With_Dead_Reckoning_2.jpg/1920px-CYA_Coastal_Navigation_With_Dead_Reckoning_2.jpg",
    "oud21-classroom.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1e/Classroom_lessons.jpg/1920px-Classroom_lessons.jpg",
    "oud21-compass.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e5/Royal_Navy_Sailor_Checks_Bearing_on_Compass_Aboard_HMS_Northumberland_MOD_45152172.jpg/1920px-Royal_Navy_Sailor_Checks_Bearing_on_Compass_Aboard_HMS_Northumberland_MOD_45152172.jpg",
    "oud21-sextant.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1d/US_Navy_050721-N-5549O-038_Quartermaster_2nd_Class_Stephanie_Hudson_from_Plymouth%2C_Mass.%2C_peers_through_a_marine_sextant%2C_a_navigational_instrument_used_to_determine_celestial_navigation_aboard_USS_Ronald_Reagan_%28CVN_76%29.jpg/1920px-thumbnail.jpg",
    "oud21-simulator.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/58/Bridge_simulator_AMG_A_0840.jpg/1920px-Bridge_simulator_AMG_A_0840.jpg"
  }
};
