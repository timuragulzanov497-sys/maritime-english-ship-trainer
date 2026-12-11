/* Content for lesson 3.17 — Weather Forecasts.
   Single source of truth is CONTENT.md. Text, vocabulary, tasks and
   grading scale are copied from it exactly. */
window.ME_DATA = {
  topic: {
    id: "weather",
    code: "3.17",
    titleEn: "Weather Forecasts",
    titleRu: "Метеосводки",
    course: "СГ.02 Иностранный язык в профессиональной деятельности",
    spec: "26.02.03 Судовождение"
  },
  goals: [
    "Узнать, как читать метеосводку.",
    "Освоить 16 новых слов по теме.",
    "Рассказать о погоде, ветре и волнении."
  ],
  vocab: [
    { en: "weather forecast", ru: "прогноз погоды", tr: "УЭ-зэр ФОР-каст", def: "Information about the weather that is coming.", audio: "audio/vocab/01.mp3" },
    { en: "gale warning", ru: "штормовое предупреждение", tr: "гэйл УОР-нинг", def: "A warning about strong wind at sea.", audio: "audio/vocab/02.mp3" },
    { en: "visibility", ru: "видимость", tr: "ви-зи-БИ-ли-ти", def: "How far objects can be seen clearly.", audio: "audio/vocab/03.mp3" },
    { en: "Beaufort scale", ru: "шкала Бофорта", tr: "БО-форт скэйл", def: "A scale that measures wind force from zero to twelve.", audio: "audio/vocab/04.mp3" },
    { en: "barometer", ru: "барометр", tr: "бэ-РО-ми-тэр", def: "An instrument that shows the air pressure.", audio: "audio/vocab/05.mp3" },
    { en: "to fall", ru: "падать (о барометре)", tr: "ту фол", def: "To go down, like the barometer before storms.", audio: "audio/vocab/06.mp3" },
    { en: "fog", ru: "туман", tr: "фог", def: "Thick mist that makes it hard to see.", audio: "audio/vocab/07.mp3" },
    { en: "sea state", ru: "состояние моря, волнение", tr: "си стэйт", def: "A description of the waves at sea.", audio: "audio/vocab/08.mp3" },
    { en: "rough seas", ru: "сильное волнение", tr: "раф сиз", def: "Big waves that make the ship roll.", audio: "audio/vocab/09.mp3" },
    { en: "wind", ru: "ветер", tr: "уинд", def: "Moving air that pushes ships and waves.", audio: "audio/vocab/10.mp3" },
    { en: "knot", ru: "узел (скорость)", tr: "нот", def: "A unit of speed used at sea.", audio: "audio/vocab/11.mp3" },
    { en: "hurricane", ru: "ураган", tr: "ХЁ-ри-кейн", def: "A very strong storm with winds of force twelve.", audio: "audio/vocab/12.mp3" },
    { en: "storm", ru: "шторм", tr: "сторм", def: "Bad weather with strong wind and waves.", audio: "audio/vocab/13.mp3" },
    { en: "to secure", ru: "закреплять, крепить", tr: "ту си-КЬЮР", def: "To fasten things so they cannot move.", audio: "audio/vocab/14.mp3" },
    { en: "fog signal", ru: "туманный сигнал", tr: "фог СИГ-нэл", def: "A sound a ship makes in fog.", audio: "audio/vocab/15.mp3" },
    { en: "to reduce speed", ru: "снижать скорость", tr: "ту ри-ДЬЮС спид", def: "To make the ship go more slowly.", audio: "audio/vocab/16.mp3" }
  ],
  textAudio: { src: "audio/full-text-helio.mp3" },
  text: [
    "Weather decides how a ship sails. Before every voyage, the officer of the watch reads the latest forecast, because wind, waves and visibility change the speed of the ship and the safety of the crew.",
    "Forecasts come from shore radio stations and satellite services. They are broadcast on VHF and NAVTEX daily, and the officer writes the main facts in the logbook.",
    "Wind is the most important part of a forecast. Its speed is given in knots and in force on the Beaufort scale, from force 0, calm, to force 12, hurricane. A gale warning means force 8 or more.",
    "The barometer shows the air pressure. When it is falling fast, bad weather is coming; when it is rising, the weather is improving. A falling barometer and dark sky mean a storm is coming.",
    "Visibility is how far objects can be seen. In fog, it can fall below one cable, and the ship must sound her fog signal and reduce speed. In clear weather, it is more than ten miles.",
    "Sea state describes the waves: slight, moderate, rough or very rough. In rough seas, the ship rolls and pitches, cargo must be lashed, and the crew must hold on when they move about deck.",
    "Rain, snow and ice matter too. Heavy rain cuts visibility, snow covers the decks, and in cold weather sea spray freezes on the ship and makes her top-heavy. The crew must clear the ice quickly.",
    "When a storm is forecast, the Master changes course to avoid the worst weather, reduces speed and orders the crew to secure everything on deck. Safety comes before the schedule.",
    "A good seafarer reads the sky, the sea and the barometer every watch. A forecast tells him what to expect, but his own eyes tell him what is happening."
  ],
  outcomes: [
    { title: "Называть слова метеосводки", desc: "weather forecast, gale warning, visibility, Beaufort scale, barometer." },
    { title: "Рассказывать о ветре и волнении", desc: "wind, knot, hurricane, sea state, rough seas." },
    { title: "Объяснять туман и видимость", desc: "fog, fog signal, to reduce speed." },
    { title: "Использовать 16 слов урока", desc: "в речи, в пересказе текста и в ответах на вопросы." },
    { title: "Отвечать на вопросы по тексту", desc: "True / False и вопросы для обсуждения." }
  ],
  homework: "Пересказ текста «Weather Forecasts» с использованием слов урока.",
  discussion: [
    "Where does the officer of the watch get the weather forecast?",
    "What does a gale warning mean?",
    "What does a falling barometer tell the officer?",
    "What must a ship do in fog?",
    "What does the Master do when a storm is forecast?"
  ],
  /* Interactive tasks: 36 points total. Grade: 90–100% = 5, 75–89% = 4, 60–74% = 3, <60% = 2.
     Split: True/False 6, Matching 6, Diagram 6, Fill-the-gaps 4, Quiz 4, Logbook cloze 4, Find-the-mistake 3, Listen-and-choose 3. */
  tasks: {
    maxScore: 36,
    trueFalse: [
      { s: "The officer of the watch reads the latest forecast before every voyage.", a: true },
      { s: "Wind speed is given in knots and in force on the Beaufort scale.", a: true },
      { s: "A gale warning means winds of force 5 or more are expected.", a: false },
      { s: "When the barometer is rising, bad weather is coming.", a: false },
      { s: "In fog, the ship must sound her fog signal and reduce speed.", a: true },
      { s: "In rough seas, cargo must be lashed and the crew must hold on.", a: true }
    ],
    matching: [
      { word: "gale warning", def: "a warning that winds of force 8 or more are expected" },
      { word: "Beaufort scale", def: "the scale that measures wind force from 0 to 12" },
      { word: "visibility", def: "how far objects can be seen" },
      { word: "barometer", def: "an instrument that shows the air pressure" },
      { word: "sea state", def: "a description of the waves: slight, moderate, rough or very rough" },
      { word: "fog signal", def: "a sound signal that a ship makes in fog" }
    ],
    diagram: {
      title: "Метеосводка",
      markers: ["weather forecast", "wind", "barometer", "visibility", "fog", "storm"],
      options: ["weather forecast", "wind", "barometer", "visibility", "fog", "storm", "gale warning", "sea state"]
    },
    gaps: [
      { parts: ["Forecasts are broadcast on VHF and NAVTEX ", ", and the officer writes the main facts in the logbook."], options: ["daily", "weekly", "yearly"], answer: "daily" },
      { parts: ["A gale warning means force 8 or ", "."], options: ["more", "less", "calm"], answer: "more" },
      { parts: ["In fog, it can fall below one cable, and the ship must sound her fog signal and ", " speed."], options: ["reduce", "increase", "keep"], answer: "reduce" },
      { parts: ["In rough seas, the ship rolls and pitches, cargo must be ", ", and the crew must hold on as they move about deck."], options: ["lashed", "painted", "loaded"], answer: "lashed" }
    ],
    quiz: [
      { q: "What is the Beaufort scale used for?", options: ["To measure wind force", "To measure visibility", "To measure air pressure", "To measure wave height"], answer: 0 },
      { q: "What does a falling barometer mean?", options: ["Bad weather is coming", "The weather is improving", "The wind is calm", "The fog is lifting"], answer: 0 },
      { q: "What must a ship do in fog?", options: ["Sound her fog signal and reduce speed", "Increase speed", "Stop the engines", "Change the course"], answer: 0 },
      { q: "What does the Master do when a storm is forecast?", options: ["He changes course to avoid the worst weather", "He increases speed", "He orders the crew to rest", "He sends a gale warning"], answer: 0 }
    ],
    logbook: {
      heading: "04:00 UTC — BRIDGE LOGBOOK ENTRY (M/V NORTHERN STAR)",
      parts: ["Weather forecast received by NAVTEX at 04:00. Wind south-west force 7, rising to force 9, ", "{0}", " issued. Visibility 10 miles, falling to 2 miles in rain. ", "{1}", " falling fast: 1002 hPa at 02:00, 996 hPa at 04:00. Sea state rough, waves 3 metres. Master informed. Course changed to avoid the worst weather, speed reduced to 10 knots. At 06:00 ", "{2}", " closed in, visibility fell below one cable. Fog signal sounded, speed reduced to 5 knots. All deck cargo checked and ", "{3}", "; crew ordered to hold on when moving about deck."],
      gaps: [
        { options: ["gale warning", "fog signal", "sea state"], answer: "gale warning" },
        { options: ["Barometer", "Wind", "Fog"], answer: "Barometer" },
        { options: ["Fog", "Storm", "Rain"], answer: "Fog" },
        { options: ["lashed", "painted", "loaded"], answer: "lashed" }
      ]
    },
    findError: [
      { text: "A gale warning means force 8 or less.", wrong: "less", options: ["more", "calm", "low"], answer: 0 },
      { text: "When the barometer is falling fast, the weather is improving.", wrong: "improving", options: ["worsening", "changing", "clearing"], answer: 0 },
      { text: "In clear weather, visibility is more than ten knots.", wrong: "knots", options: ["miles", "metres", "hours"], answer: 0 }
    ]
  },
  /* Site photos: [file, caption] per slot. Same photos as the presentation. */
  photos: {
    hero: ["storm-waves.jpg", "storm waves — штормовые волны"],
    spread: ["heavy-seas.jpg", "heavy seas — сильное волнение"],
    vocabSide: ["barometer.jpg", "barometer — барометр"],
    s2: [["fog-ship.jpg", "fog — туман"], ["storm-clouds.jpg", "storm clouds — грозовые облака"]],
    s3: [["heavy-seas.jpg", "heavy seas"], ["barometer.jpg", "barometer"]],
    s4: [["storm-waves.jpg", "storm waves — штормовые волны"], ["rough-sea.jpg", "rough sea — бурное море"]],
    s5: [["fog-ship.jpg", "fog — туман"], ["heavy-seas.jpg", "heavy seas — сильное волнение"]],
    s6: [["storm-clouds.jpg", "storm clouds — грозовые облака"], ["rough-sea.jpg", "rough sea — бурное море"]]
  },
  pull: "“Weather decides how a ship sails.”",
  slideTitles: {
    s2: "weather words — слова о погоде",
    s3: "wind and sea — ветер и море",
    s4: "forecast and wind",
    s5: "visibility and sea state",
    s6: "storm — шторм"
  },
  /* Remote copies of the same photos (Wikimedia Commons). */
  photoRemote: {
    "storm-waves.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/17/Louisbourg_Lighthouse%2C_waves_breaking_in_a_fall_storm_1.jpg/1920px-Louisbourg_Lighthouse%2C_waves_breaking_in_a_fall_storm_1.jpg",
    "heavy-seas.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8d/USS_Essex_%28CVA-9%29_underway_in_heavy_seas%2C_12_January_1960_%28NH_98517%29.jpg/1920px-USS_Essex_%28CVA-9%29_underway_in_heavy_seas%2C_12_January_1960_%28NH_98517%29.jpg",
    "barometer.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/58/German_barometer_on_wood.jpg/1920px-German_barometer_on_wood.jpg",
    "fog-ship.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/88/Voyager_of_the_Seas_at_Pier_26_in_a_dense_Fog_Port_of_Tallinn_26_May_2022.jpg/1920px-Voyager_of_the_Seas_at_Pier_26_in_a_dense_Fog_Port_of_Tallinn_26_May_2022.jpg",
    "storm-clouds.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ae/Sky_Clouds_Sea.jpg/1920px-Sky_Clouds_Sea.jpg",
    "rough-sea.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3a/Ship_Arna_%281905%29_on_the_rough_sea_%28spring_1926%29_3.png/1920px-Ship_Arna_%281905%29_on_the_rough_sea_%28spring_1926%29_3.png"
  }
};
