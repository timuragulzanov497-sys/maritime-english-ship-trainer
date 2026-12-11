/* Content for lesson 3.1 — Lights. Abbreviations. English Pilots.
   Single source of truth is CONTENT.md. Text, vocabulary, tasks and
   grading scale are copied from it exactly. */
window.ME_DATA = {
  topic: {
    id: "lights",
    code: "3.1",
    titleEn: "Lights. Abbreviations. English Pilots",
    titleRu: "Огни. Сокращения. Английские лоции",
    course: "СГ.02 Иностранный язык в профессиональной деятельности",
    spec: "26.02.03 Судовождение"
  },
  goals: [
    "Узнать огни, их характеристики и сокращения.",
    "Освоить 16 новых слов по теме.",
    "Читать список огней и английскую лоцию."
  ],
  vocab: [
    { en: "lighthouse", ru: "маяк", tr: "ЛАЙТ-хаус", def: "A tower that shows a light to guide ships at night.", audio: "audio/vocab/01.mp3" },
    { en: "light characteristic", ru: "характеристика огня", tr: "лайт кэ-рак-тэ-РИС-тик", def: "The pattern of flashes and darkness that marks a light.", audio: "audio/vocab/02.mp3" },
    { en: "flashing light", ru: "проблесковый огонь", tr: "ФЛЭ-шинг лайт", def: "A light that shows short flashes with long darkness between.", audio: "audio/vocab/03.mp3" },
    { en: "occulting light", ru: "затмевающийся огонь", tr: "о-КАЛ-тинг лайт", def: "A light that is lit longer than it is dark.", audio: "audio/vocab/04.mp3" },
    { en: "sector light", ru: "секторный огонь", tr: "СЭК-тэр лайт", def: "A light that shows different colours in different directions.", audio: "audio/vocab/05.mp3" },
    { en: "leading lights", ru: "створные огни", tr: "ЛИ-динг лайтс", def: "Two lights in line that guide a ship along a channel.", audio: "audio/vocab/06.mp3" },
    { en: "masthead light", ru: "топовый огонь", tr: "МАСТ-хед лайт", def: "A white light that shines ahead from the mast.", audio: "audio/vocab/07.mp3" },
    { en: "sidelight", ru: "бортовой огонь", tr: "САЙД-лайт", def: "A red or green light on the side of a ship.", audio: "audio/vocab/08.mp3" },
    { en: "stern light", ru: "кормовой огонь", tr: "стён лайт", def: "A white light that shines behind the ship.", audio: "audio/vocab/09.mp3" },
    { en: "nominal range", ru: "номинальная дальность видимости", tr: "НО-ми-нэл рэйндж", def: "The distance a light can be seen in clear weather.", audio: "audio/vocab/10.mp3" },
    { en: "fog signal", ru: "туманный сигнал", tr: "фог СИГ-нэл", def: "A sound signal that warns ships in poor visibility.", audio: "audio/vocab/11.mp3" },
    { en: "light list", ru: "список огней", tr: "лайт лист", def: "A book that gives the character of every light.", audio: "audio/vocab/12.mp3" },
    { en: "pilot book", ru: "лоция (книга)", tr: "ПАЙ-лэт бук", def: "A book that describes a coast, its lights and dangers.", audio: "audio/vocab/13.mp3" },
    { en: "abbreviation", ru: "сокращение", tr: "э-бри-ви-ЭЙ-шэн", def: "A short form of a word, like Fl for flashing.", audio: "audio/vocab/14.mp3" },
    { en: "beacon", ru: "навигационный знак", tr: "БИ-кэн", def: "A fixed mark that helps a navigator fix his position.", audio: "audio/vocab/15.mp3" },
    { en: "light vessel", ru: "плавучий маяк", tr: "лайт ВЭ-сэл", def: "A ship that carries a light where no lighthouse stands.", audio: "audio/vocab/16.mp3" },
  ],
  textAudio: { src: "audio/full-text-helio.mp3" },
  text: [
    "At night, the coast is marked by lights. A lighthouse stands on a rock and shows a light that a navigator can see from far away. Each light has its own character, so the officer can tell one light from another.",
    "The light list gives the character of each light. A flashing light shows short flashes with long darkness between them. An occulting light is lit longer than it is dark. The period is the time of one full cycle.",
    "A sector light shows different colours in different directions. White light marks the safe sector, and red or green light warns of danger. The navigator stays in the white sector.",
    "Leading lights guide a ship along a safe channel. Two lights, one high and one low, stand in line. When they are in line, the vessel is on the leading line.",
    "A power-driven vessel shows navigation lights. The masthead light is white and shines ahead. The sidelights are red to port and green to starboard, and the stern light is white.",
    "The nominal range is the distance at which a light can be seen in clear weather. In fog, the range is less, and the lighthouse gives a fog signal.",
    "A light vessel is a ship that carries a light where a lighthouse cannot be built. A beacon is a fixed mark that helps the navigator fix the position.",
    "English pilots — the pilot books — describe the coast, the lights and the dangers in words. They use many abbreviations: Fl for flashing, Oc for occulting, and Q for quick flashing. The officer must know them to read the light list.",
    "Lights, lists and pilots work together. A good navigator checks the chart, reads the light list, and watches the lights — and the ship stays in safe water."
  ],
  outcomes: [
    { title: "Называть огни судна и берега", desc: "lighthouse, masthead light, sidelight, stern light, beacon, light vessel." },
    { title: "Объяснять характеристики огней", desc: "flashing, occulting, sector light, period, nominal range." },
    { title: "Читать сокращения списка огней", desc: "Fl, Oc, Q and other abbreviations in the light list." },
    { title: "Рассказывать об английской лоции", desc: "pilot book: coast, lights, dangers, abbreviations." },
    { title: "Использовать 16 слов урока", desc: "в речи, в пересказе текста и в ответах на вопросы." }
  ],
  homework: "Пересказ текста «Lights. Abbreviations. English Pilots» с использованием слов урока.",
  discussion: [
    "Why does every lighthouse have its own light characteristic?",
    "What is the difference between a flashing light and an occulting light?",
    "How does a sector light warn a navigator of danger?",
    "How do leading lights show that a ship is on the leading line?",
    "Why must an officer know the abbreviations in the light list?"
  ],
  /* Interactive tasks: 36 points total. Grade: 90–100% = 5, 75–89% = 4, 60–74% = 3, <60% = 2.
     Split: True/False 6, Matching 6, Diagram 6, Fill-the-gaps 4, Quiz 4, Logbook cloze 4, Find-the-mistake 3, Listen-and-choose 3. */
  tasks: {
    maxScore: 36,
    trueFalse: [
      { s: "Each lighthouse has its own light characteristic.", a: true },
      { s: "An occulting light is lit longer than it is dark.", a: true },
      { s: "Red light in a sector light marks the safe sector.", a: false },
      { s: "Leading lights guide a ship along a safe channel.", a: true },
      { s: "The sidelight to port is green and to starboard is red.", a: false },
      { s: "A light vessel carries a light where a lighthouse cannot be built.", a: true }
    ],
    matching: [
      { word: "lighthouse", def: "a tower that shows a light to guide ships at night" },
      { word: "flashing light", def: "a light that shows short flashes with long periods of darkness" },
      { word: "sector light", def: "a light that shows different colours in different directions" },
      { word: "leading lights", def: "two lights in line that guide a ship along a safe channel" },
      { word: "masthead light", def: "a white light that shines ahead from the mast" },
      { word: "fog signal", def: "a sound signal that warns ships in poor visibility" }
    ],
    diagram: {
      title: "Огни и лоция",
      markers: ["lighthouse", "flashing light", "sector light", "leading lights", "masthead light", "pilot book"],
      options: ["lighthouse", "flashing light", "sector light", "leading lights", "masthead light", "pilot book", "fog signal", "beacon"]
    },
    gaps: [
      { parts: ["Each light has its own ", ", so the officer can tell one light from another."], options: ["character", "range", "abbreviation"], answer: "character" },
      { parts: ["A ", " shows short flashes with long darkness between them."], options: ["flashing light", "sector light", "stern light"], answer: "flashing light" },
      { parts: ["White light marks the safe sector, and red or green light ", " of danger."], options: ["warns", "guides", "exhibits"], answer: "warns" },
      { parts: ["They use many abbreviations: Fl for flashing, Oc for occulting, and Q for ", " flashing."], options: ["quick", "white", "fixed"], answer: "quick" }
    ],
    quiz: [
      { q: "What is the period of a light?", options: ["The time of one full cycle", "The distance at which a light can be seen", "The height of a lighthouse", "The colour of a sector light"], answer: 0 },
      { q: "What does white light mark in a sector light?", options: ["The danger sector", "The safe sector", "The leading line", "The fog signal"], answer: 1 },
      { q: "When is a vessel on the leading line?", options: ["When the fog signal sounds", "When the two leading lights are in line", "When the masthead light is white", "When the stern light is red"], answer: 1 },
      { q: "What does the abbreviation Fl mean in the light list?", options: ["Fixed", "Flashing", "Fog signal", "Flood tide"], answer: 1 }
    ],
    logbook: {
      heading: "22:40 UTC — DECK LOGBOOK ENTRY (M/V NORTHERN STAR)",
      parts: ["Vessel under way in the coastal channel. Light sighted ahead: flashing white, period 10 seconds, identified from the light list as the lighthouse on the headland. White sector kept until the light changed to red, then course altered to starboard to stay in the ", "{0}", ". Leading lights sighted at 23:05; the two lights were in line, so the vessel was on the ", "{1}", ". Nominal range of the light was 18 miles, but in light rain the light was seen at 12 miles. Fog signal heard from the ", "{2}", " at the harbour entrance. Position fixed by the ", "{3}", " and the leading lights, then entered in the logbook."],
      gaps: [
        { options: ["safe sector", "danger sector", "leading line"], answer: "safe sector" },
        { options: ["leading line", "safe sector", "fog signal"], answer: "leading line" },
        { options: ["light vessel", "lighthouse", "pilot book"], answer: "light vessel" },
        { options: ["beacon", "stern light", "sidelight"], answer: "beacon" }
      ]
    },
    findError: [
      { text: "An occulting light is lit longer than it is dark, while a flashing light shows short flashes with long periods of fog.", wrong: "fog", options: ["darkness", "light", "range"], answer: 0 },
      { text: "The stern light is white and shines ahead.", wrong: "ahead", options: ["astern", "abeam", "aloft"], answer: 0 },
      { text: "The nominal range of a light is the distance at which it can be seen in clear weather, so in fog the range is greater.", wrong: "greater", options: ["less", "longer", "wider"], answer: 0 }
    ]
  },
  /* Site photos: [file, caption] per slot. Same photos as the presentation. */
  photos: {
    hero: ["lighthouse-night.jpg", "Fastnet lighthouse at night — маяк ночью"],
    spread: ["lighthouse-day.jpg", "lighthouse — маяк"],
    vocabSide: ["fresnel-lens.jpg", "Fresnel lens — линза Френеля"],
    s2: [["lighthouse-night.jpg", "Fastnet lighthouse at night — маяк ночью"], ["nav-lights-panel.jpg", "navigation lights panel — пульт огней"]],
    s3: [["sea-girt-night.jpg", "lighthouse at night — маяк ночью"], ["admiralty-chart.jpg", "Admiralty chart — адмиралтейская карта"]],
    s4: [["lighthouse-day.jpg", "lighthouse — маяк"], ["fresnel-lens.jpg", "Fresnel lens — линза Френеля"]],
    s5: [["nav-lights-panel.jpg", "navigation lights panel — пульт огней"], ["lighthouse-night.jpg", "Fastnet lighthouse at night — маяк ночью"]],
    s6: [["admiralty-chart.jpg", "Admiralty chart — адмиралтейская карта"], ["lighthouse-day.jpg", "lighthouse — маяк"]]
  },
  pull: "“Each light has its own character, so the officer can tell one light from another.”",
  slideTitles: {
    s2: "lights — огни",
    s3: "light list and pilots — список огней и лоции",
    s4: "lights and their character",
    s5: "navigation lights and range",
    s6: "light vessel and pilots — плавучий маяк и лоции"
  },
  /* Remote copies of the same photos (Wikimedia Commons). */
  photoRemote: {
    "lighthouse-night.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a5/Fastnet_lighthouse_at_night_2_%286182566103%29.jpg/1920px-Fastnet_lighthouse_at_night_2_%286182566103%29.jpg",
    "lighthouse-day.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/92/2016-11-13_01_Kjeungskj%C3%A6r_Lighthouse%2C_S%C3%B8r-Tr%C3%B8ndelag%2C_Norway.jpg/1920px-2016-11-13_01_Kjeungskj%C3%A6r_Lighthouse%2C_S%C3%B8r-Tr%C3%B8ndelag%2C_Norway.jpg",
    "fresnel-lens.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/02/First_order_Fresnel_lens_at_Point_Reyes_lighthouse.jpg/1920px-First_order_Fresnel_lens_at_Point_Reyes_lighthouse.jpg",
    "nav-lights-panel.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b5/Ship_Navigation_LIghts_Panel_%287667943992%29.jpg/1920px-Ship_Navigation_LIghts_Panel_%287667943992%29.jpg",
    "sea-girt-night.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c3/Sea_Girt_at_Night_%281699709125%29.jpg/1920px-Sea_Girt_at_Night_%281699709125%29.jpg",
    "admiralty-chart.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6c/Admiralty_Chart_No_1104_Port_Hunter_Admiralty_Hydrographic_Service_Day_1967_Plate_III%2C_Published_1794.jpg/1920px-Admiralty_Chart_No_1104_Port_Hunter_Admiralty_Hydrographic_Service_Day_1967_Plate_III%2C_Published_1794.jpg"
  }
};
