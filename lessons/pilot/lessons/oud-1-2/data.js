/* Content for lesson 1.2 — Youth and Leisure.
   Single source of truth is CONTENT.md. Text, vocabulary, tasks and
   grading scale are copied from it exactly. */
window.ME_DATA = {
  topic: {
    id: "youth-leisure",
    code: "1.2",
    titleEn: "Youth and Leisure",
    titleRu: "Молодёжь в современном обществе. Досуг молодёжи, увлечения и интересы",
    course: "ОУД.06 Иностранный язык",
    spec: "26.02.03 Судовождение"
  },
  goals: [
    "Рассказать о досуге и увлечениях молодёжи.",
    "Освоить 16 новых слов по теме.",
    "Говорить о привычках с always, sometimes, rarely, never."
  ],
  vocab: [
    { en: "free time", ru: "свободное время", tr: "фри тайм", def: "Time when you do not work or study.", audio: "audio/vocab/01.mp3" },
    { en: "leisure", ru: "досуг, отдых", tr: "ЛЭ-жэр", def: "Free time for rest and things you enjoy.", audio: "audio/vocab/02.mp3" },
    { en: "hobby", ru: "хобби, увлечение", tr: "ХО-би", def: "An activity you do for pleasure in free time.", audio: "audio/vocab/03.mp3" },
    { en: "friends", ru: "друзья", tr: "фрэндз", def: "People you like and spend time with.", audio: "audio/vocab/04.mp3" },
    { en: "music", ru: "музыка", tr: "МЬЮ-зик", def: "Sounds with melody that people listen to.", audio: "audio/vocab/05.mp3" },
    { en: "sport", ru: "спорт", tr: "спорт", def: "Physical activity for health and pleasure.", audio: "audio/vocab/06.mp3" },
    { en: "cinema", ru: "кино, кинотеатр", tr: "СИ-ни-мэ", def: "A place where you watch films on a screen.", audio: "audio/vocab/07.mp3" },
    { en: "guitar", ru: "гитара", tr: "ги-ТАР", def: "A musical instrument with strings and a body.", audio: "audio/vocab/08.mp3" },
    { en: "football", ru: "футбол", tr: "ФУТ-бол", def: "A game where players kick a ball into a goal.", audio: "audio/vocab/09.mp3" },
    { en: "to enjoy", ru: "наслаждаться, любить", tr: "ту ин-ДЖОЙ", def: "To feel happy about something you do.", audio: "audio/vocab/10.mp3" },
    { en: "to spend time", ru: "проводить время", tr: "ту спэнд тайм", def: "To use time for something or with someone.", audio: "audio/vocab/11.mp3" },
    { en: "always", ru: "всегда", tr: "ОЛ-уэйз", def: "At every time, without any exception.", audio: "audio/vocab/12.mp3" },
    { en: "sometimes", ru: "иногда", tr: "САМ-таймз", def: "Not always, but at some times.", audio: "audio/vocab/13.mp3" },
    { en: "rarely", ru: "редко", tr: "РЭА-ли", def: "Not often, only a few times.", audio: "audio/vocab/14.mp3" },
    { en: "never", ru: "никогда", tr: "НЭ-вэр", def: "At no time, not even once.", audio: "audio/vocab/15.mp3" },
    { en: "college", ru: "колледж", tr: "КО-лидж", def: "A place where students study after school.", audio: "audio/vocab/16.mp3" }
  ],
  textAudio: { src: "audio/full-text-helio.mp3" },
  text: [
    "Young people today study a lot, but they also need rest. After classes at college, students have some free time, and each of them spends it in his own way and forgets about lessons for a while.",
    "My friends and I always meet after college. We talk about lessons, drink tea in a small cafe, and make plans for the weekend together. We always help each other with difficult homework.",
    "Music is a popular hobby among young people. My friend Kirill plays the guitar very well, and on Fridays we sing songs together in his room. Some students listen to music on the bus every day.",
    "Sport is another favourite leisure activity. Many students play football, run in the park, or go to the gym. Sport helps us stay healthy and strong. It also gives us energy for study.",
    "Some young people enjoy quiet hobbies. My sister reads books, draws pictures, and sometimes writes short stories. She rarely watches television in the evening. Quiet hobbies help her think and relax.",
    "At the weekend we often go to the cinema. We like comedies and adventure films, and after the film we discuss the story and the actors. Tickets are not expensive for students on weekdays.",
    "Not all leisure is useful. Some teenagers spend many hours on computer games and social networks. They rarely walk outside and never read books. Their eyes and backs often hurt after that.",
    "I think a good hobby makes life interesting. It helps us relax after study, meet new friends, and learn something new every week. That is why hobbies are important for everybody.",
    "Free time is short, so we should spend time wisely: with friends, with music and sport, and with the people we love."
  ],
  outcomes: [
    { title: "Называть виды досуга молодёжи", desc: "leisure, hobby, music, sport, cinema, football." },
    { title: "Рассказывать о своих увлечениях", desc: "to enjoy, to spend time, guitar, free time." },
    { title: "Говорить о привычках", desc: "always, sometimes, rarely, never." },
    { title: "Использовать 16 слов урока", desc: "в речи и в пересказе текста." },
    { title: "Отвечать на вопросы по тексту", desc: "True / False и вопросы для обсуждения." }
  ],
  homework: "Пересказ текста «Youth and Leisure» с использованием слов урока.",
  discussion: [
    "What do students do after classes at college?",
    "What hobby does Kirill have?",
    "Why is sport good for young people?",
    "What films do the friends like?",
    "Why is a good hobby important?"
  ],
  /* Interactive tasks: 36 points total. Grade: 90–100% = 5, 75–89% = 4, 60–74% = 3, <60% = 2.
     Split: True/False 6, Matching 6, Diagram 6, Fill-the-gaps 4, Quiz 4, Logbook cloze 4, Find-the-mistake 3, Listen-and-choose 3. */
  tasks: {
    maxScore: 36,
    trueFalse: [
      { s: "Students have some free time after classes.", a: true },
      { s: "Kirill plays the piano very well.", a: false },
      { s: "Many students play football or go to the gym.", a: true },
      { s: "The sister often watches television in the evening.", a: false },
      { s: "At the weekend the friends often go to the cinema.", a: true },
      { s: "A good hobby helps us relax after study.", a: true }
    ],
    matching: [
      { word: "free time", def: "time when you do not study or work" },
      { word: "leisure", def: "rest and activities you enjoy in your free time" },
      { word: "hobby", def: "an activity you do regularly for pleasure" },
      { word: "to enjoy", def: "to like doing something very much" },
      { word: "rarely", def: "not often, almost never" },
      { word: "college", def: "a place where students study after school" }
    ],
    diagram: {
      title: "Досуг молодёжи",
      markers: ["friends", "hobby", "music", "sport", "cinema", "free time"],
      options: ["friends", "hobby", "music", "sport", "cinema", "free time", "guitar", "college"]
    },
    gaps: [
      { parts: ["After classes at college, students have some ", " time."], options: ["free", "busy", "early"], answer: "free" },
      { parts: ["My friend Kirill plays the ", " very well."], options: ["guitar", "football", "cinema"], answer: "guitar" },
      { parts: ["She ", " watches television in the evening."], options: ["rarely", "always", "often"], answer: "rarely" },
      { parts: ["At the weekend we often go to the ", "."], options: ["cinema", "college", "gym"], answer: "cinema" }
    ],
    quiz: [
      { q: "Where do the friends meet after college?", options: ["In a small cafe", "At the cinema", "In the gym", "At school"], answer: 0 },
      { q: "When do they sing songs together?", options: ["On Mondays", "On Fridays", "On Sundays", "Every morning"], answer: 1 },
      { q: "What does the sister sometimes write?", options: ["Songs", "Letters", "Short stories", "Poems"], answer: 2 },
      { q: "What films do the friends like?", options: ["Comedies and adventure films", "Horror films", "Old films", "Documentaries"], answer: 0 }
    ],
    logbook: {
      heading: "SATURDAY — MY DIARY",
      parts: ["Today I had a lot of ", "{0}", " time. In the morning I played ", "{1}", " with my friends in the park. After lunch Kirill came with his ", "{2}", " and we sang songs. In the evening we went to the ", "{3}", " and watched a comedy. It was a great day."],
      gaps: [
        { options: ["free", "busy", "early"], answer: "free" },
        { options: ["football", "music", "cinema"], answer: "football" },
        { options: ["guitar", "book", "ball"], answer: "guitar" },
        { options: ["cinema", "college", "gym"], answer: "cinema" }
      ]
    },
    findError: [
      { text: "My friend Kirill plays the piano very well, and on Fridays we sing songs together.", wrong: "piano", options: ["guitar", "football", "cinema"], answer: 0 },
      { text: "At the weekend we often go to the theatre. We like comedies and adventure films.", wrong: "theatre", options: ["cinema", "college", "park"], answer: 0 },
      { text: "She rarely watches television in the morning.", wrong: "morning", options: ["evening", "weekend", "college"], answer: 0 }
    ]
  },
  /* Site photos: [file, caption] per slot. Same photos as the presentation. */
  photos: {
    hero: ["oud12-friends.jpg", "friends at a cafe — друзья в кафе"],
    spread: ["oud12-football.jpg", "football — футбол"],
    vocabSide: ["oud12-guitar.jpg", "students with a guitar — студенты с гитарой"],
    s2: [["oud12-college.jpg", "college — колледж"], ["oud12-friends.jpg", "friends — друзья"]],
    s3: [["oud12-guitar.jpg", "guitar — гитара"], ["oud12-skateboard.jpg", "skateboarders — скейтбордисты"]],
    s4: [["oud12-friends.jpg", "friends at a cafe — друзья в кафе"], ["oud12-guitar.jpg", "students with a guitar — студенты с гитарой"]],
    s5: [["oud12-football.jpg", "football — футбол"], ["oud12-cinema.jpg", "cinema — кинотеатр"]],
    s6: [["oud12-skateboard.jpg", "skateboarders — скейтбордисты"], ["oud12-college.jpg", "college — колледж"]]
  },
  pull: "“Free time is short, so we should spend time wisely: with friends, with music and sport, and with the people we love.”",
  slideTitles: {
    s2: "after college — после колледжа",
    s3: "hobbies and sport — увлечения и спорт",
    s4: "youth and leisure",
    s5: "music, sport, cinema",
    s6: "good leisure — хороший досуг"
  },
  /* Remote copies of the same photos (Wikimedia Commons). */
  photoRemote: {
    "oud12-cinema.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/33/Northwest_Film_Forum_04A.jpg/1920px-Northwest_Film_Forum_04A.jpg",
    "oud12-college.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5d/View_of_Pomona_College%27s_Smith_Campus_Center_from_Marston_Quad.jpg/1920px-View_of_Pomona_College%27s_Smith_Campus_Center_from_Marston_Quad.jpg",
    "oud12-football.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/34/Football_students_celebrating_a_win.jpg/1920px-Football_students_celebrating_a_win.jpg",
    "oud12-friends.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5e/Friends_enjoy_drinks_and_snacks_at_a_table.jpg/1920px-Friends_enjoy_drinks_and_snacks_at_a_table.jpg",
    "oud12-guitar.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4a/Four_students_with_guitar.jpg/1920px-Four_students_with_guitar.jpg",
    "oud12-skateboard.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fb/Grand_Isle_Skateboarders.jpg/1920px-Grand_Isle_Skateboarders.jpg"
  }
};
