/* Content for lesson 1.1 — Education.
   Single source of truth is CONTENT.md. Text, vocabulary, tasks and
   grading scale are copied from it exactly. */
window.ME_DATA = {
  topic: {
    id: "education",
    code: "1.1",
    titleEn: "Education",
    titleRu: "Образование",
    course: "СГ.02 Иностранный язык в профессиональной деятельности",
    spec: "26.02.03 Судовождение"
  },
  goals: [
    "Узнать, как устроено образование и чему учат в морской академии.",
    "Освоить 16 новых слов по теме.",
    "Рассказать о своём образовании и об учёбе в академии."
  ],
  vocab: [
    { en: "education", ru: "образование", tr: "эдь-ю-КЭЙ-шэн", def: "Learning that gives knowledge and a profession.", audio: "audio/vocab/01.mp3" },
    { en: "school", ru: "школа", tr: "скул", def: "A place where children learn to read and write.", audio: "audio/vocab/02.mp3" },
    { en: "college", ru: "колледж", tr: "КО-ледж", def: "A school where young people learn a profession.", audio: "audio/vocab/03.mp3" },
    { en: "academy", ru: "академия", tr: "э-КЭ-дэ-ми", def: "A school where cadets study to become officers.", audio: "audio/vocab/04.mp3" },
    { en: "cadet", ru: "курсант", tr: "кэ-ДЭТ", def: "A student at a maritime academy.", audio: "audio/vocab/05.mp3" },
    { en: "student", ru: "студент", tr: "СТЬЮ-дэнт", def: "A person who studies at a school or academy.", audio: "audio/vocab/06.mp3" },
    { en: "teacher", ru: "учитель, преподаватель", tr: "ТИ-чер", def: "A person who teaches students at school.", audio: "audio/vocab/07.mp3" },
    { en: "subject", ru: "предмет, дисциплина", tr: "САБ-джект", def: "Something students study, like English or mathematics.", audio: "audio/vocab/08.mp3" },
    { en: "semester", ru: "семестр", tr: "сэ-МЭ-стэр", def: "One of the two parts of the academic year.", audio: "audio/vocab/09.mp3" },
    { en: "examination", ru: "экзамен", tr: "иг-зэ-ми-НЭЙ-шэн", def: "A test students take at the end of a semester.", audio: "audio/vocab/10.mp3" },
    { en: "diploma", ru: "диплом", tr: "ди-ПЛОУ-мэ", def: "A document you get when you finish your studies.", audio: "audio/vocab/11.mp3" },
    { en: "homework", ru: "домашнее задание", tr: "ХОУМ-уёрк", def: "Work students do at home after lessons.", audio: "audio/vocab/12.mp3" },
    { en: "laboratory", ru: "лаборатория", tr: "лэ-БО-рэ-тэ-ри", def: "A room where students do practical work and experiments.", audio: "audio/vocab/13.mp3" },
    { en: "workshop", ru: "мастерская, практикум", tr: "УЁРК-шоп", def: "A place where students learn to use equipment.", audio: "audio/vocab/14.mp3" },
    { en: "to study", ru: "учиться, изучать", tr: "ту СТА-ди", def: "To learn about a subject at school.", audio: "audio/vocab/15.mp3" },
    { en: "to pass an examination", ru: "сдать экзамен", tr: "ту пас эн иг-зэ-ми-НЭЙ-шэн", def: "To succeed in an examination and move to the next course.", audio: "audio/vocab/16.mp3" },
  ],
  textAudio: { src: "audio/full-text-helio.mp3" },
  text: [
    "Education opens the door to a profession. At school children learn to read, write and count, and they study languages, mathematics, history and science.",
    "After school, young people choose a college or an academy. Some study medicine or law, others choose engineering or teaching, and many young people in Astrakhan choose a maritime academy, because they dream of the sea.",
    "A maritime academy trains future seafarers: navigators, engineers and radio officers. Cadets study navigation, seamanship, English and safety, and they also learn to work as a team and to help each other.",
    "The academic year is divided into two semesters. Each semester ends with examinations, and cadets who pass all their examinations move on to the next course, while those who fail must take the examination again.",
    "Practical training is an important part of education. Cadets spend time in laboratories and workshops, they learn to use modern equipment, and they go to sea on training ships to practise what they have learnt in class.",
    "A good student reads a lot, asks questions and does his homework every day. He keeps notes, revises before examinations and is never afraid to ask the teacher for help when something is not clear.",
    "English is a very important subject for a future seafarer. On board, the working language is English, so cadets learn maritime English, read professional texts and practise speaking every week.",
    "At the end of their studies, cadets take final examinations and defend a diploma project. Those who succeed receive a diploma and a certificate of competency, and they can sign on for their first voyage as officers.",
    "Education does not end with a diploma. A seafarer studies all his life: he takes refresher courses, learns new rules, follows changes in technology and improves his English before every voyage."
  ],
  outcomes: [
    { title: "Называть слова по теме образования", desc: "education, school, college, academy, cadet, student, teacher, subject." },
    { title: "Рассказывать об учебном годе", desc: "semester, examination, to pass an examination, diploma." },
    { title: "Рассказывать о практической подготовке", desc: "laboratory, workshop, training ship, to practise." },
    { title: "Использовать 16 слов урока", desc: "в речи, в пересказе текста и в ответах на вопросы." },
    { title: "Отвечать на вопросы по тексту", desc: "True / False и вопросы для обсуждения." }
  ],
  homework: "Пересказ текста «Education» с использованием слов урока.",
  discussion: [
    "Why is education important for a future seafarer?",
    "What subjects do cadets study at a maritime academy?",
    "Why is practical training important?",
    "What does a good student do every day?",
    "Why does a seafarer study all his life?"
  ],
  /* Interactive tasks: 36 points total. Grade: 90–100% = 5, 75–89% = 4, 60–74% = 3, <60% = 2.
     Split: True/False 6, Matching 6, Diagram 6, Fill-the-gaps 4, Quiz 4, Logbook cloze 4, Find-the-mistake 3, Listen-and-choose 3. */
  tasks: {
    maxScore: 36,
    trueFalse: [
      { s: "Education opens the door to a profession.", a: true },
      { s: "Cadets study navigation, seamanship, English and safety.", a: true },
      { s: "The academic year is divided into three semesters.", a: false },
      { s: "Cadets go to sea on training ships to practise what they have learnt.", a: true },
      { s: "A good student is never afraid to ask the teacher for help.", a: true },
      { s: "A seafarer's education ends with a diploma.", a: false }
    ],
    matching: [
      { word: "academy", def: "a school where cadets study to become officers" },
      { word: "semester", def: "one of the two parts of the academic year" },
      { word: "examination", def: "a test that students take at the end of a semester" },
      { word: "diploma", def: "a document you receive when you finish your studies" },
      { word: "laboratory", def: "a room where students do practical work and experiments" },
      { word: "workshop", def: "a place where students learn to use tools and equipment" }
    ],
    diagram: {
      title: "Путь к диплому",
      markers: ["school", "academy", "semester", "examination", "diploma", "certificate"],
      options: ["school", "academy", "semester", "examination", "diploma", "certificate", "homework", "teacher"]
    },
    gaps: [
      { parts: ["The academic year is divided into two ", "."], options: ["semesters", "workshops", "subjects"], answer: "semesters" },
      { parts: ["Cadets spend time in laboratories and ", ", and they go to sea on training ships."], options: ["workshops", "diplomas", "examinations"], answer: "workshops" },
      { parts: ["A good student reads a lot, asks questions and does his ", " every day."], options: ["homework", "diploma", "laboratory"], answer: "homework" },
      { parts: ["Those who succeed receive a diploma and a certificate of ", ", and they can sign on for their first voyage as officers."], options: ["competency", "education", "examination"], answer: "competency" }
    ],
    quiz: [
      { q: "What does a maritime academy train?", options: ["Future seafarers", "Doctors", "Lawyers", "Teachers"], answer: 0 },
      { q: "How many semesters are there in the academic year?", options: ["One", "Two", "Three", "Four"], answer: 1 },
      { q: "Where do cadets practise what they have learnt?", options: ["In the library", "On training ships", "At home", "In the theatre"], answer: 1 },
      { q: "What do cadets receive at the end of their studies?", options: ["A diploma and a certificate of competency", "A new uniform", "A ticket home", "A training ship"], answer: 0 }
    ],
    logbook: {
      heading: "09:00 — ACADEMY NOTICE BOARD (ASTRAKHAN MARITIME ACADEMY)",
      parts: ["The new academic year begins on 1 September. First-year cadets will study navigation, seamanship, English and safety, and they will spend time in laboratories and ", "{0}", ". The academic year is divided into two ", "{1}", ", and each semester ends with ", "{2}", ". Cadets who pass all their examinations move on to the next ", "{3}", "."],
      gaps: [
        { options: ["workshops", "theatres", "harbours"], answer: "workshops" },
        { options: ["semesters", "diplomas", "subjects"], answer: "semesters" },
        { options: ["examinations", "voyages", "meetings"], answer: "examinations" },
        { options: ["course", "voyage", "port"], answer: "course" }
      ]
    },
    findError: [
      { text: "The academic year is divided into two workshops, and each semester ends with examinations.", wrong: "workshops", options: ["semesters", "subjects", "diplomas"], answer: 0 },
      { text: "Cadets spend time in laboratories and diplomas, and they go to sea on training ships.", wrong: "diplomas", options: ["workshops", "examinations", "subjects"], answer: 0 },
      { text: "At the end of their studies, cadets take final examinations and defend a homework project.", wrong: "homework", options: ["diploma", "semester", "teacher"], answer: 0 }
    ]
  },
  /* Site photos: [file, caption] per slot. Same photos as the presentation. */
  photos: {
    hero: ["lecture-hall.jpg", "lecture hall — лекционный зал"],
    spread: ["classroom.jpg", "classroom — аудитория"],
    vocabSide: ["library.jpg", "library — библиотека"],
    s2: [["graduation.jpg", "graduation — выпускной"], ["students-study.jpg", "students — студенты"]],
    s3: [["maritime-academy.jpg", "maritime academy — морская академия"], ["lecture-hall.jpg", "lecture hall"]],
    s4: [["classroom.jpg", "classroom — аудитория"], ["students-study.jpg", "students — студенты"]],
    s5: [["library.jpg", "library — библиотека"], ["graduation.jpg", "graduation — выпускной"]],
    s6: [["maritime-academy.jpg", "maritime academy — морская академия"], ["lecture-hall.jpg", "lecture hall"]]
  },
  pull: "“Education opens the door to a profession.”",
  slideTitles: {
    s2: "education — образование",
    s3: "academy and studies — академия и учёба",
    s4: "education",
    s5: "academy and student",
    s6: "english and diploma — английский и диплом"
  },
  /* Remote copies of the same photos (Wikimedia Commons). */
  photoRemote: {
    "classroom.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b8/Students_in_a_university_classroom_in_Tennessee_05.jpg/1920px-Students_in_a_university_classroom_in_Tennessee_05.jpg",
    "graduation.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/49/MBA_graduation_ceremony%2C_June_2008.JPG/1920px-MBA_graduation_ceremony%2C_June_2008.JPG",
    "lecture-hall.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4e/Ohio_University_Lecture_Hall.jpg/1920px-Ohio_University_Lecture_Hall.jpg",
    "library.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d5/Adelaide_%28AU%29%2C_Barr_Smith_Library_--_2019_--_0677.jpg/1920px-Adelaide_%28AU%29%2C_Barr_Smith_Library_--_2019_--_0677.jpg",
    "maritime-academy.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a1/USS_MOUNT_WHITNEY_HOSTS_U_S_MERCHANT_MARINE_CADETS_FOR_TRAINING_%287936934%29.jpg/1920px-USS_MOUNT_WHITNEY_HOSTS_U_S_MERCHANT_MARINE_CADETS_FOR_TRAINING_%287936934%29.jpg",
    "students-study.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8d/Four_Tulane_University_Students_Studying_January_2008.jpg/1920px-Four_Tulane_University_Students_Studying_January_2008.jpg"
  }
};
