/* Content for lesson 1.5 — Healthy Lifestyle and Sport.
   Single source of truth is CONTENT.md. Text, vocabulary, tasks and
   grading scale are copied from it exactly. */
window.ME_DATA = {
  topic: {
    id: "healthy-lifestyle",
    code: "1.5",
    titleEn: "Healthy Lifestyle and Sport",
    titleRu: "Здоровый образ жизни и забота о здоровье: сбалансированное питание. Спорт",
    course: "ОУД.06 Иностранный язык",
    spec: "26.02.03 Судовождение"
  },
  goals: [
    "Узнать, что такое здоровый образ жизни.",
    "Освоить 16 новых слов по теме.",
    "Рассказать о питании, спорте и сне."
  ],
  vocab: [
    { en: "health", ru: "здоровье", tr: "хэлс", def: "The good condition of your body and mind.", audio: "audio/vocab/01.mp3" },
    { en: "healthy lifestyle", ru: "здоровый образ жизни", tr: "ХЭЛ-си ЛАЙФ-стайл", def: "A way of life that keeps you strong and well.", audio: "audio/vocab/02.mp3" },
    { en: "balanced diet", ru: "сбалансированное питание", tr: "БЭ-ланст ДАЙ-эт", def: "Food with all the things the body needs.", audio: "audio/vocab/03.mp3" },
    { en: "protein", ru: "белок", tr: "ПРОУ-тин", def: "A substance in food that builds your muscles.", audio: "audio/vocab/04.mp3" },
    { en: "vitamin", ru: "витамин", tr: "ВИ-тэ-мин", def: "A substance in food that keeps you healthy.", audio: "audio/vocab/05.mp3" },
    { en: "exercise", ru: "упражнение; физическая нагрузка", tr: "ЭК-сэ-сайз", def: "Physical activity that keeps the body strong.", audio: "audio/vocab/06.mp3" },
    { en: "to keep fit", ru: "поддерживать форму", tr: "ту кип фит", def: "To stay healthy and strong by moving and eating well.", audio: "audio/vocab/07.mp3" },
    { en: "football", ru: "футбол", tr: "ФУТ-бол", def: "A game where players kick a ball into a goal.", audio: "audio/vocab/08.mp3" },
    { en: "yoga", ru: "йога", tr: "ЙОУ-гэ", def: "Exercise with slow moves and calm breathing.", audio: "audio/vocab/09.mp3" },
    { en: "rowing", ru: "гребля", tr: "РОУ-ин", def: "A sport where you move a boat with oars.", audio: "audio/vocab/10.mp3" },
    { en: "swimming", ru: "плавание", tr: "СВИ-мин", def: "A sport where you move in water with your body.", audio: "audio/vocab/11.mp3" },
    { en: "back", ru: "спина", tr: "бэк", def: "The part of your body behind your chest.", audio: "audio/vocab/12.mp3" },
    { en: "shoulder", ru: "плечо", tr: "ШОУЛ-дэр", def: "The part of your body where your arm joins.", audio: "audio/vocab/13.mp3" },
    { en: "to catch a cold", ru: "простудиться", tr: "ту кэч э коулд", def: "To become ill with a running nose and cough.", audio: "audio/vocab/14.mp3" },
    { en: "doctor", ru: "врач", tr: "ДОК-тэр", def: "A person who treats people when they are ill.", audio: "audio/vocab/15.mp3" },
    { en: "sleep", ru: "сон", tr: "слип", def: "Rest for the body and mind at night.", audio: "audio/vocab/16.mp3" }
  ],
  textAudio: { src: "audio/full-text-helio.mp3" },
  text: [
    "Health is the most important thing in our life. A healthy lifestyle helps us study well, work well and feel happy every day. It is not difficult, but it needs good habits and a little discipline.",
    "Food gives our body energy. A balanced diet includes vegetables, fruit, fish, meat, eggs and milk. Protein builds our muscles, and vitamins protect our health. We should drink clean water and eat less sugar and fast food.",
    "Sport is another part of a healthy lifestyle. Regular exercise makes our heart, back and shoulders strong. Many students play football, swim, do yoga or go rowing. Even a walk in the park is good exercise.",
    "Sleep is also very important. A student needs seven or eight hours of sleep every night. Without sleep, we feel tired, learn slowly and often catch a cold. Fresh air and rest help the body recover.",
    "To keep fit, eat well, move every day and sleep enough.",
    "Doctors say that small steps work better than big promises. Walk to college, use the stairs, and choose fruit instead of sweets. In a month, your body will feel stronger and lighter.",
    "When we are ill, we must see a doctor and follow his advice. A running nose, a cough or a temperature are signs to rest at home, drink warm tea and take medicine carefully.",
    "Sport also teaches us teamwork, patience and respect. In football or rowing, one person cannot win alone. Training with friends is more interesting, and good results come step by step, not in one day.",
    "A healthy lifestyle is a gift we give ourselves every single day. Start today with one good habit, and your health will thank you tomorrow. Good health helps us enjoy life, study, work and time with friends."
  ],
  outcomes: [
    { title: "Рассказывать о здоровом образе жизни", desc: "health, healthy lifestyle, to keep fit, sleep." },
    { title: "Называть продукты и вещества", desc: "balanced diet, protein, vitamin." },
    { title: "Называть виды спорта", desc: "football, yoga, rowing, swimming, exercise." },
    { title: "Использовать 16 слов урока", desc: "в речи и в пересказе текста." },
    { title: "Отвечать на вопросы по тексту", desc: "True / False и вопросы для обсуждения." }
  ],
  homework: "Пересказ текста «Healthy Lifestyle and Sport» с использованием слов урока.",
  discussion: [
    "Why is health important for a student?",
    "What food is part of a balanced diet?",
    "What sport do you like, and why?",
    "How many hours of sleep do you need?",
    "What small step can you start today?"
  ],
  /* Interactive tasks: 36 points total. Grade: 90–100% = 5, 75–89% = 4, 60–74% = 3, <60% = 2.
     Split: True/False 6, Matching 6, Diagram 6, Fill-the-gaps 4, Quiz 4, Logbook cloze 4, Find-the-mistake 3, Listen-and-choose 3. */
  tasks: {
    maxScore: 36,
    trueFalse: [
      { s: "A healthy lifestyle needs good habits.", a: true },
      { s: "Protein builds our muscles.", a: true },
      { s: "A student needs only three hours of sleep.", a: false },
      { s: "Regular exercise makes our heart strong.", a: true },
      { s: "When we are ill, we must see a doctor.", a: true },
      { s: "In football, one person can win alone.", a: false }
    ],
    matching: [
      { word: "health", def: "the good condition of your body and mind" },
      { word: "balanced diet", def: "food with all the things the body needs" },
      { word: "protein", def: "a substance in meat, fish and eggs that builds muscles" },
      { word: "exercise", def: "physical activity that keeps the body strong" },
      { word: "to catch a cold", def: "to become ill with a running nose and a cough" },
      { word: "sleep", def: "rest for the body and mind at night" }
    ],
    diagram: {
      title: "Здоровый образ жизни",
      markers: ["health", "food", "sport", "sleep", "doctor", "exercise"],
      options: ["health", "food", "sport", "sleep", "doctor", "exercise", "sugar", "fast food"]
    },
    gaps: [
      { parts: ["A balanced diet includes vegetables, fruit, fish, meat, eggs and ", "."], options: ["milk", "sugar", "coffee"], answer: "milk" },
      { parts: ["Regular exercise makes our heart, back and ", " strong."], options: ["shoulders", "eyes", "teeth"], answer: "shoulders" },
      { parts: ["A student needs seven or eight hours of ", " every night."], options: ["sleep", "sport", "work"], answer: "sleep" },
      { parts: ["When we are ill, we must see a ", " and follow his advice."], options: ["doctor", "teacher", "friend"], answer: "doctor" }
    ],
    quiz: [
      { q: "What builds our muscles?", options: ["Protein", "Sugar", "Salt", "Coffee"], answer: 0 },
      { q: "How many hours of sleep does a student need?", options: ["Three or four", "Seven or eight", "Ten or eleven", "Five"], answer: 1 },
      { q: "Which of these is a sport?", options: ["Rowing", "Reading", "Cooking", "Sleeping"], answer: 0 },
      { q: "What should we eat less of?", options: ["Vegetables", "Fruit", "Sugar and fast food", "Fish"], answer: 2 }
    ],
    logbook: {
      heading: "SATURDAY — MY HEALTH DIARY",
      parts: ["Today I got up early and went for a ", "{0}", " in the park. For breakfast I had eggs and fruit, because a balanced ", "{1}", " gives energy. In the afternoon I played ", "{2}", " with my friends. In the evening I went to bed early to get enough ", "{3}", "."],
      gaps: [
        { options: ["run", "sleep", "lesson"], answer: "run" },
        { options: ["diet", "sport", "doctor"], answer: "diet" },
        { options: ["football", "yoga mat", "vitamin"], answer: "football" },
        { options: ["sleep", "food", "exercise"], answer: "sleep" }
      ]
    },
    findError: [
      { text: "A balanced diet includes vegetables, fruit, fish, meat, eggs and sugar.", wrong: "sugar", options: ["milk", "coffee", "sweets"], answer: 0 },
      { text: "A student needs seven or eight hours of sport every night.", wrong: "sport", options: ["sleep", "work", "food"], answer: 0 },
      { text: "When we are ill, we must see a teacher and follow his advice.", wrong: "teacher", options: ["doctor", "friend", "coach"], answer: 0 }
    ]
  },
  /* Site photos: [file, caption] per slot. Same photos as the presentation. */
  photos: {
    hero: ["oud15-running.jpg", "morning run — утренняя пробежка"],
    spread: ["oud15-salad.jpg", "salad bowl — тарелка салата"],
    vocabSide: ["oud15-football.jpg", "football training — тренировка по футболу"],
    s2: [["oud15-running.jpg", "morning run — утренняя пробежка"], ["oud15-salad.jpg", "salad bowl"]],
    s3: [["oud15-football.jpg", "football training"], ["oud15-swimming.jpg", "swimming pool — бассейн"]],
    s4: [["oud15-salad.jpg", "salad bowl — тарелка салата"], ["oud15-running.jpg", "morning run"]],
    s5: [["oud15-doctor.jpg", "doctor and patient — врач и пациент"], ["oud15-sleep.jpg", "sleep — сон"]],
    s6: [["oud15-swimming.jpg", "swimming pool — бассейн"], ["oud15-football.jpg", "football training"]]
  },
  pull: "“To keep fit, eat well, move every day and sleep enough.”",
  slideTitles: {
    s2: "health and food — здоровье и питание",
    s3: "sport and sleep — спорт и сон",
    s4: "a healthy lifestyle",
    s5: "food and exercise",
    s6: "small steps — маленькие шаги"
  },
  /* Remote copies of the same photos (Wikimedia Commons). */
  photoRemote: {
    "oud15-doctor.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/35/U.S._Air_Force_LT._COL._Clay_Walsh_%28left%29%2C_a_medical_doctor_assigned_to_the_179th_Medical_Squadron%2C_encourages_a_young_patient_during_an_examine_at_a_free_clinic_during_a_Dominican_-_DPLA_-_c00e37cf75202fbef3ebdd75a98d3d36.jpeg/1920px-thumbnail.jpeg",
    "oud15-football.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9e/Brazil_national_football_team_training_at_Dobsonville_Stadium_2010-06-03_6.jpg/1920px-Brazil_national_football_team_training_at_Dobsonville_Stadium_2010-06-03_6.jpg",
    "oud15-running.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/50/Jogger_in_morning_mist_7th_Brigade_Park_Chermside_P1060534.jpg/1920px-Jogger_in_morning_mist_7th_Brigade_Park_Chermside_P1060534.jpg",
    "oud15-salad.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fa/Salad_Bowl_%28Unsplash%29.jpg/1920px-Salad_Bowl_%28Unsplash%29.jpg",
    "oud15-sleep.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/98/Cat_sleeping_on_a_bed.jpg/1920px-Cat_sleeping_on_a_bed.jpg",
    "oud15-swimming.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/62/Swimming_Pool_Lanes_%28194912721%29.jpeg/1920px-Swimming_Pool_Lanes_%28194912721%29.jpeg"
  }
};
