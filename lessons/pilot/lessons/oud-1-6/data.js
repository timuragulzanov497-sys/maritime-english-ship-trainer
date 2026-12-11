/* Content for lesson 1.6 — Tourism and Holidays.
   Single source of truth is CONTENT.md. Text, vocabulary, tasks and
   grading scale are copied from it exactly. */
window.ME_DATA = {
  topic: {
    id: "tourism",
    code: "1.6",
    titleEn: "Tourism and Holidays",
    titleRu: "Туризм. Виды отдыха",
    course: "ОУД.06 Иностранный язык",
    spec: "26.02.03 Судовождение"
  },
  goals: [
    "Узнать о видах отдыха и путешествий.",
    "Освоить 16 новых слов по теме.",
    "Рассказать о своём отпуске и поездке."
  ],
  vocab: [
    { en: "travel", ru: "путешествие; путешествовать", tr: "ТРЭ-вэл", def: "To go from one place to another far away.", audio: "audio/vocab/01.mp3" },
    { en: "tourism", ru: "туризм", tr: "ТУ-ри-зэм", def: "Travelling to other places for rest and interest.", audio: "audio/vocab/02.mp3" },
    { en: "holiday", ru: "отпуск; каникулы", tr: "ХО-ли-дэй", def: "Time when you do not work and can rest.", audio: "audio/vocab/03.mp3" },
    { en: "journey", ru: "поездка, путешествие", tr: "ДЖЁ-ни", def: "A trip from one place to another.", audio: "audio/vocab/04.mp3" },
    { en: "tour", ru: "экскурсия, тур", tr: "тур", def: "A trip to see interesting places with a guide.", audio: "audio/vocab/05.mp3" },
    { en: "hotel", ru: "гостиница, отель", tr: "хоу-ТЭЛ", def: "A place where travellers sleep and eat on holiday.", audio: "audio/vocab/06.mp3" },
    { en: "beach", ru: "пляж", tr: "бич", def: "A place near the sea with sand and sun.", audio: "audio/vocab/07.mp3" },
    { en: "mountains", ru: "горы", tr: "МАУН-тинз", def: "Very high land that rises above the ground.", audio: "audio/vocab/08.mp3" },
    { en: "sightseeing", ru: "осмотр достопримечательностей", tr: "САЙТ-си-ин", def: "Visiting famous and interesting places in a city.", audio: "audio/vocab/09.mp3" },
    { en: "souvenir", ru: "сувенир", tr: "су-вэ-НИА", def: "A small thing that reminds you of a trip.", audio: "audio/vocab/10.mp3" },
    { en: "luggage", ru: "багаж", tr: "ЛА-гидж", def: "Bags and suitcases that you take on a trip.", audio: "audio/vocab/11.mp3" },
    { en: "ticket", ru: "билет", tr: "ТИ-кит", def: "A paper that lets you travel or enter a place.", audio: "audio/vocab/12.mp3" },
    { en: "by plane", ru: "самолётом", tr: "бай плэйн", def: "Travelling in the air in an aircraft.", audio: "audio/vocab/13.mp3" },
    { en: "by train", ru: "поездом", tr: "бай трэйн", def: "Travelling on rails in a railway carriage.", audio: "audio/vocab/14.mp3" },
    { en: "camping", ru: "отдых с палаткой", tr: "КЭМ-пин", def: "Resting in nature and sleeping in a tent.", audio: "audio/vocab/15.mp3" },
    { en: "to relax", ru: "отдыхать, расслабляться", tr: "ту ри-ЛЭКС", def: "To rest and feel calm after work or study.", audio: "audio/vocab/16.mp3" }
  ],
  textAudio: { src: "audio/full-text-helio.mp3" },
  text: [
    "People love to travel. Tourism helps us see new places, meet new people and learn about other countries. A good holiday gives us energy for work and study, and memories for many years.",
    "There are many kinds of rest. Some people relax on the beach, swim in the sea and lie in the sun. Others walk in the mountains, breathe fresh air and enjoy quiet nature.",
    "City tourism is also popular. Tourists go sightseeing, visit museums and old streets, and take photos. A good tour with a guide helps us understand the history of a place.",
    "We can travel by plane, by train, by bus or by car. A plane is fast, but a train journey is calm and beautiful. Before the trip, we buy tickets and pack our luggage.",
    "A holiday is time to rest, to see the world and to be happy.",
    "Many tourists stay in a hotel near the sea or in the city centre. A comfortable room, good food and friendly people make the holiday pleasant. Some travellers choose camping and sleep in a tent under the stars.",
    "On holiday, people often buy souvenirs for family and friends. A small souvenir can remind us of a sunny beach, high mountains or an interesting city tour for a long time.",
    "Travel also teaches us to be polite and careful. We respect local traditions, keep nature clean and help other travellers. Then every journey becomes safe, interesting and full of good memories for everyone.",
    "After a good holiday, we come home rested and happy. We tell our friends about the trip and already dream about the next journey. A new trip always brings new friends, new photos and new stories to tell at home."
  ],
  outcomes: [
    { title: "Рассказывать о видах отдыха", desc: "tourism, holiday, beach, mountains, camping." },
    { title: "Называть способы путешествия", desc: "by plane, by train, journey, ticket, luggage." },
    { title: "Рассказывать об экскурсии", desc: "tour, sightseeing, souvenir, hotel." },
    { title: "Использовать 16 слов урока", desc: "в речи и в пересказе текста." },
    { title: "Отвечать на вопросы по тексту", desc: "True / False и вопросы для обсуждения." }
  ],
  homework: "Пересказ текста «Tourism and Holidays» с использованием слов урока.",
  discussion: [
    "Why do people love to travel?",
    "Do you prefer the beach or the mountains? Why?",
    "How do you like to travel: by plane or by train?",
    "What do tourists do in a big city?",
    "Where would you like to go on holiday?"
  ],
  /* Interactive tasks: 36 points total. Grade: 90–100% = 5, 75–89% = 4, 60–74% = 3, <60% = 2.
     Split: True/False 6, Matching 6, Diagram 6, Fill-the-gaps 4, Quiz 4, Logbook cloze 4, Find-the-mistake 3, Listen-and-choose 3. */
  tasks: {
    maxScore: 36,
    trueFalse: [
      { s: "Tourism helps us see new places.", a: true },
      { s: "All people relax only on the beach.", a: false },
      { s: "A plane is faster than a train.", a: true },
      { s: "Tourists never buy souvenirs.", a: false },
      { s: "Some travellers sleep in a tent under the stars.", a: true },
      { s: "We should respect local traditions.", a: true }
    ],
    matching: [
      { word: "tourism", def: "travelling to other places for rest and interest" },
      { word: "holiday", def: "time when you do not work or study and can rest" },
      { word: "journey", def: "a trip from one place to another" },
      { word: "sightseeing", def: "visiting famous and interesting places in a city" },
      { word: "luggage", def: "bags and suitcases that you take on a trip" },
      { word: "camping", def: "resting in nature and sleeping in a tent" }
    ],
    diagram: {
      title: "Виды отдыха",
      markers: ["travel", "hotel", "beach", "mountains", "tour", "holiday"],
      options: ["travel", "hotel", "beach", "mountains", "tour", "holiday", "ticket", "luggage"]
    },
    gaps: [
      { parts: ["Some people relax on the ", ", swim in the sea and lie in the sun."], options: ["beach", "mountains", "hotel"], answer: "beach" },
      { parts: ["We can travel by plane, by ", ", by bus or by car."], options: ["train", "beach", "tour"], answer: "train" },
      { parts: ["Before the trip, we buy tickets and pack our ", "."], options: ["luggage", "souvenir", "holiday"], answer: "luggage" },
      { parts: ["Some travellers choose camping and sleep in a ", " under the stars."], options: ["tent", "hotel", "museum"], answer: "tent" }
    ],
    quiz: [
      { q: "What helps us learn about other countries?", options: ["Tourism", "Homework", "Sleep", "Sport"], answer: 0 },
      { q: "Where do people swim and lie in the sun?", options: ["In the mountains", "On the beach", "In a museum", "On a train"], answer: 1 },
      { q: "What do we buy before the trip?", options: ["Souvenirs", "Tickets", "Tents", "Photos"], answer: 1 },
      { q: "What do tourists buy for family and friends?", options: ["Luggage", "Tickets", "Souvenirs", "Hotels"], answer: 2 }
    ],
    logbook: {
      heading: "SUNDAY — MY TRAVEL DIARY",
      parts: ["Today our ", "{0}", " started early in the morning. We travelled by ", "{1}", " and saw beautiful mountains from the window. In the afternoon we walked on the ", "{2}", " and swam in the sea. In the evening we returned to our ", "{3}", " tired but happy."],
      gaps: [
        { options: ["journey", "hotel", "beach"], answer: "journey" },
        { options: ["train", "ticket", "luggage"], answer: "train" },
        { options: ["beach", "museum", "tour"], answer: "beach" },
        { options: ["hotel", "tent city", "station"], answer: "hotel" }
      ]
    },
    findError: [
      { text: "Some people relax on the mountains, swim in the sea and lie in the sun.", wrong: "mountains", options: ["beach", "hotel", "tour"], answer: 0 },
      { text: "Before the trip, we buy tickets and pack our souvenir.", wrong: "souvenir", options: ["luggage", "holiday", "beach"], answer: 0 },
      { text: "Some travellers choose camping and sleep in a hotel under the stars.", wrong: "hotel", options: ["tent", "museum", "train"], answer: 0 }
    ]
  },
  /* Site photos: [file, caption] per slot. Same photos as the presentation. */
  photos: {
    hero: ["oud16-beach.jpg", "beach umbrellas — пляжные зонтики"],
    spread: ["oud16-mountains.jpg", "mountain trail — горная тропа"],
    vocabSide: ["oud16-hotel.jpg", "hotel pool — бассейн отеля"],
    s2: [["oud16-beach.jpg", "beach umbrellas — пляжные зонтики"], ["oud16-plane.jpg", "airplane wing — крыло самолёта"]],
    s3: [["oud16-mountains.jpg", "mountain trail"], ["oud16-camping.jpg", "camping by a lake — лагерь у озера"]],
    s4: [["oud16-beach.jpg", "beach umbrellas — пляжные зонтики"], ["oud16-mountains.jpg", "mountain trail"]],
    s5: [["oud16-train.jpg", "train journey — поездка на поезде"], ["oud16-hotel.jpg", "hotel pool"]],
    s6: [["oud16-camping.jpg", "camping by a lake — лагерь у озера"], ["oud16-plane.jpg", "airplane wing"]]
  },
  pull: "“A holiday is time to rest, to see the world and to be happy.”",
  slideTitles: {
    s2: "travel and holidays — путешествия и отпуск",
    s3: "beach, mountains, camping — пляж, горы, палатка",
    s4: "kinds of rest",
    s5: "by plane and by train",
    s6: "hotel, souvenirs, memories — отель, сувениры, воспоминания"
  },
  /* Remote copies of the same photos (Wikimedia Commons). */
  photoRemote: {
    "oud16-beach.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/16/DFC_0558_Rows_of_colorful_beach_umbrellas_tilting_toward_the_sea_on_a_calm_sunny_day.jpg/1920px-DFC_0558_Rows_of_colorful_beach_umbrellas_tilting_toward_the_sea_on_a_calm_sunny_day.jpg",
    "oud16-camping.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3e/Camp_at_Schroff_Lake._Talkeetna_Mountains%2C_Alaska_%2842874251980%29.jpg/1920px-Camp_at_Schroff_Lake._Talkeetna_Mountains%2C_Alaska_%2842874251980%29.jpg",
    "oud16-hotel.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9a/Negombo_Beach_resort_pool_%28Unsplash%29.jpg/1920px-Negombo_Beach_resort_pool_%28Unsplash%29.jpg",
    "oud16-mountains.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d3/Hiking_trail_at_N%C3%A1mafjall_Mountain%2C_Iceland%2C_20240716_1140_1373.jpg/1920px-Hiking_trail_at_N%C3%A1mafjall_Mountain%2C_Iceland%2C_20240716_1140_1373.jpg",
    "oud16-plane.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/05/Airplane_Flight_Wing_flying_to_Travel_on_Vacation.jpg/1920px-Airplane_Flight_Wing_flying_to_Travel_on_Vacation.jpg",
    "oud16-train.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ef/Cesta_vlakom_pod_Tatrami%2C_pri_Mlynici.jpg/1920px-Cesta_vlakom_pod_Tatrami%2C_pri_Mlynici.jpg"
  }
};
