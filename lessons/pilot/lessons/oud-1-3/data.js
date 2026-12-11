/* Content for lesson 1.3 — Housing in the City and the Country.
   Single source of truth is CONTENT.md. Text, vocabulary, tasks and
   grading scale are copied from it exactly. */
window.ME_DATA = {
  topic: {
    id: "housing",
    code: "1.3",
    titleEn: "Housing in the City and the Country",
    titleRu: "Условия проживания в городской и сельской местности",
    course: "ОУД.06 Иностранный язык",
    spec: "26.02.03 Судовождение"
  },
  goals: [
    "Сравнить жизнь в городе и в сельской местности.",
    "Освоить 16 новых слов по теме.",
    "Описать квартиру и дом с оборотом there is / there are."
  ],
  vocab: [
    { en: "city", ru: "город", tr: "СИ-ти", def: "A large town with many streets and buildings.", audio: "audio/vocab/01.mp3" },
    { en: "village", ru: "деревня, село", tr: "ВИ-лидж", def: "A small place in the country with few houses.", audio: "audio/vocab/02.mp3" },
    { en: "flat", ru: "квартира", tr: "флэт", def: "Rooms for living in a large building.", audio: "audio/vocab/03.mp3" },
    { en: "house", ru: "дом", tr: "хаус", def: "A building where a family lives.", audio: "audio/vocab/04.mp3" },
    { en: "street", ru: "улица", tr: "стрит", def: "A road in a town with houses along it.", audio: "audio/vocab/05.mp3" },
    { en: "neighbours", ru: "соседи", tr: "НЭЙ-бэрз", def: "People who live near your house or flat.", audio: "audio/vocab/06.mp3" },
    { en: "living room", ru: "гостиная", tr: "ЛИ-вин рум", def: "A room where the family sits and talks together.", audio: "audio/vocab/07.mp3" },
    { en: "kitchen", ru: "кухня", tr: "КИ-чин", def: "A room where you cook and eat food.", audio: "audio/vocab/08.mp3" },
    { en: "bedroom", ru: "спальня", tr: "БЭД-рум", def: "A room where you sleep and rest at night.", audio: "audio/vocab/09.mp3" },
    { en: "sofa", ru: "диван", tr: "СОУ-фэ", def: "A long soft seat for two or three people.", audio: "audio/vocab/10.mp3" },
    { en: "armchair", ru: "кресло", tr: "АРМ-чэа", def: "A soft chair with supports for your arms.", audio: "audio/vocab/11.mp3" },
    { en: "comfortable", ru: "удобный, уютный", tr: "КАМ-фтэ-бл", def: "Pleasant to live in and easy to use.", audio: "audio/vocab/12.mp3" },
    { en: "city centre", ru: "центр города", tr: "СИ-ти СЭН-тэр", def: "The main part of a city with shops and offices.", audio: "audio/vocab/13.mp3" },
    { en: "square", ru: "площадь", tr: "скуЭА", def: "An open place in a town with buildings around it.", audio: "audio/vocab/14.mp3" },
    { en: "garden", ru: "сад", tr: "ГАР-дэн", def: "A place near a house with flowers and trees.", audio: "audio/vocab/15.mp3" },
    { en: "quiet", ru: "тихий, спокойный", tr: "КУАЙ-эт", def: "With little noise and not much activity.", audio: "audio/vocab/16.mp3" }
  ],
  textAudio: { src: "audio/full-text-helio.mp3" },
  text: [
    "People live in different places: some in a big city, and some in a small village. Life in the city and life in the country are very different, and each has good and bad sides.",
    "In the city, most families live in a flat in a tall building. Our flat is on the fifth floor of a house in a busy street. There are many neighbours, but we do not know all of them well.",
    "Our flat is not large, but it is comfortable. There is a living room with a sofa and two armchairs, a kitchen where we cook and eat, and two bedrooms for sleep and study.",
    "City life is convenient. Shops, schools, hospitals and cinemas are near our house, and buses go to the city centre every few minutes. In the main square there are cafes and a theatre.",
    "But the city is noisy and the air is not always clean. Streets are full of cars, and in the morning many people hurry to work and college at the same time.",
    "My grandparents live in a village in a small house with a garden. There are no tall buildings there, and the streets are quiet. Their neighbours know each other and often help with work.",
    "In the village the air is clean, and there are trees and fields around the house. In summer we eat vegetables and fruit from the garden and swim in the river.",
    "But village life has problems too. There are few shops, no cinema, and the bus to the city goes only twice a day. Young people often leave the village for study and work.",
    "I like both places: the city for study and work, and the village for quiet weekends with my grandparents."
  ],
  outcomes: [
    { title: "Называть места проживания", desc: "city, village, flat, house, street, neighbours." },
    { title: "Описывать комнаты и мебель", desc: "living room, kitchen, bedroom, sofa, armchair, comfortable." },
    { title: "Рассказывать о городе и деревне", desc: "city centre, square, garden, quiet." },
    { title: "Использовать 16 слов урока", desc: "в речи и в пересказе текста." },
    { title: "Отвечать на вопросы по тексту", desc: "True / False и вопросы для обсуждения." }
  ],
  homework: "Пересказ текста «Housing in the City and the Country» с использованием слов урока.",
  discussion: [
    "Where do most city families live?",
    "What rooms are there in the flat?",
    "Why is city life convenient?",
    "What is good about life in the village?",
    "What problems does village life have?"
  ],
  /* Interactive tasks: 36 points total. Grade: 90–100% = 5, 75–89% = 4, 60–74% = 3, <60% = 2.
     Split: True/False 6, Matching 6, Diagram 6, Fill-the-gaps 4, Quiz 4, Logbook cloze 4, Find-the-mistake 3, Listen-and-choose 3. */
  tasks: {
    maxScore: 36,
    trueFalse: [
      { s: "Most city families live in a flat in a tall building.", a: true },
      { s: "The flat is on the second floor.", a: false },
      { s: "There is a living room with a sofa and two armchairs.", a: true },
      { s: "The grandparents live in a flat in the city centre.", a: false },
      { s: "In the village the streets are quiet.", a: true },
      { s: "The bus from the village goes every few minutes.", a: false }
    ],
    matching: [
      { word: "flat", def: "rooms for living in, in a large building" },
      { word: "neighbours", def: "people who live near your house or flat" },
      { word: "living room", def: "the room where a family sits and talks together" },
      { word: "comfortable", def: "pleasant and easy to live in" },
      { word: "square", def: "an open place in a town with buildings around it" },
      { word: "quiet", def: "with little noise" }
    ],
    diagram: {
      title: "Город и деревня",
      markers: ["city", "village", "flat", "house", "street", "neighbours"],
      options: ["city", "village", "flat", "house", "street", "neighbours", "garden", "kitchen"]
    },
    gaps: [
      { parts: ["Our flat is on the ", " floor of a house in a busy street."], options: ["fifth", "second", "first"], answer: "fifth" },
      { parts: ["There is a living room with a ", " and two armchairs."], options: ["sofa", "bed", "table"], answer: "sofa" },
      { parts: ["Buses go to the city ", " every few minutes."], options: ["centre", "square", "village"], answer: "centre" },
      { parts: ["My grandparents live in a village in a small house with a ", "."], options: ["garden", "cinema", "square"], answer: "garden" }
    ],
    quiz: [
      { q: "Where is the flat?", options: ["On the fifth floor", "In a village", "In the city centre", "Near the river"], answer: 0 },
      { q: "What is there in the main square?", options: ["A garden", "Cafes and a theatre", "A school", "Fields"], answer: 1 },
      { q: "How often does the bus go from the village to the city?", options: ["Every few minutes", "Once a week", "Twice a day", "Never"], answer: 2 },
      { q: "Why do young people leave the village?", options: ["For study and work", "For the cinema", "For quiet weekends", "For the garden"], answer: 0 }
    ],
    logbook: {
      heading: "SUNDAY — MY DIARY",
      parts: ["Today we visited my grandparents in the ", "{0}", ". Their small ", "{1}", " stands in a quiet street near the river. We worked in the ", "{2}", " and ate lunch in the kitchen. Their ", "{3}", " came to drink tea with us. In the evening we returned to our flat in the city."],
      gaps: [
        { options: ["village", "city", "square"], answer: "village" },
        { options: ["house", "flat", "street"], answer: "house" },
        { options: ["garden", "kitchen", "bedroom"], answer: "garden" },
        { options: ["neighbours", "students", "teachers"], answer: "neighbours" }
      ]
    },
    findError: [
      { text: "Our flat is on the second floor of a house in a busy street.", wrong: "second", options: ["fifth", "first", "third"], answer: 0 },
      { text: "There is a living room with a bed and two armchairs.", wrong: "bed", options: ["sofa", "table", "chair"], answer: 0 },
      { text: "In the village the streets are noisy and full of cars.", wrong: "noisy", options: ["quiet", "busy", "wide"], answer: 0 }
    ]
  },
  /* Site photos: [file, caption] per slot. Same photos as the presentation. */
  photos: {
    hero: ["oud13-city-flats.jpg", "city flats — городские дома"],
    spread: ["oud13-village.jpg", "village houses — деревенские дома"],
    vocabSide: ["oud13-living-room.jpg", "living room — гостиная"],
    s2: [["oud13-city-square.jpg", "city square — городская площадь"], ["oud13-city-flats.jpg", "city flats — городские дома"]],
    s3: [["oud13-kitchen.jpg", "kitchen — кухня"], ["oud13-living-room.jpg", "living room — гостиная"]],
    s4: [["oud13-city-flats.jpg", "city flats — городские дома"], ["oud13-living-room.jpg", "living room — гостиная"]],
    s5: [["oud13-city-square.jpg", "city square — городская площадь"], ["oud13-kitchen.jpg", "kitchen — кухня"]],
    s6: [["oud13-village.jpg", "village houses — деревенские дома"], ["oud13-country-house.jpg", "house and garden — дом и сад"]]
  },
  pull: "“I like both places: the city for study and work, and the village for quiet weekends with my grandparents.”",
  slideTitles: {
    s2: "life in the city — жизнь в городе",
    s3: "our flat — наша квартира",
    s4: "housing in the city",
    s5: "city life",
    s6: "life in the village — жизнь в деревне"
  },
  /* Remote copies of the same photos (Wikimedia Commons). */
  photoRemote: {
    "oud13-city-flats.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/88/Apartment_buildings_on_15e_Rue%2C_Vieux-Limoilou%2C_Quebec_City.jpg/1920px-Apartment_buildings_on_15e_Rue%2C_Vieux-Limoilou%2C_Quebec_City.jpg",
    "oud13-city-square.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b6/FOUNTAIN_SQUARE_IN_DOWNTOWN_CINCINNATI_IS_A_PUBLIC_SQUARE_THAT_WORKS_FOR_THE_CITY_AND_ITS_PEOPLE_IN_A_MYRIAD_OF_WAYS..._-_NARA_-_553153.jpg/1920px-FOUNTAIN_SQUARE_IN_DOWNTOWN_CINCINNATI_IS_A_PUBLIC_SQUARE_THAT_WORKS_FOR_THE_CITY_AND_ITS_PEOPLE_IN_A_MYRIAD_OF_WAYS..._-_NARA_-_553153.jpg",
    "oud13-country-house.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/99/House_and_Garden_-_Winfield_-_Lake_Country_-_BC_-_Canada_%2823869915758%29_%282%29.jpg/1920px-House_and_Garden_-_Winfield_-_Lake_Country_-_BC_-_Canada_%2823869915758%29_%282%29.jpg",
    "oud13-kitchen.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/36/Kitchen_in_a_house_in_Corinda%2C_Queensland.jpg/1920px-Kitchen_in_a_house_in_Corinda%2C_Queensland.jpg",
    "oud13-living-room.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c3/Budapest_Apartment_%28Unsplash%29.jpg/1920px-Budapest_Apartment_%28Unsplash%29.jpg",
    "oud13-village.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/74/Mezmay%2C_Village%2C_Rural_houses%2C_Russia.jpg/1920px-Mezmay%2C_Village%2C_Rural_houses%2C_Russia.jpg"
  }
};
