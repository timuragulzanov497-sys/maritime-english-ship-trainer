/* Content for lesson 3.3 — Buoys and Shore Marks. Abbreviations.
   Single source of truth is CONTENT.md. Text, vocabulary, tasks and
   grading scale are copied from it exactly. */
window.ME_DATA = {
  topic: {
    id: "buoys",
    code: "3.3",
    titleEn: "Buoys and Shore Marks. Abbreviations",
    titleRu: "Буи и береговые знаки. Сокращения",
    course: "СГ.02 Иностранный язык в профессиональной деятельности",
    spec: "26.02.03 Судовождение"
  },
  goals: [
    "Узнать буи и береговые знаки системы МАМС.",
    "Освоить 16 новых слов по теме.",
    "Читать сокращения на карте и в лоции."
  ],
  vocab: [
    { en: "buoy", ru: "буй", tr: "бой", def: "A floating mark that shows a fairway or a danger.", audio: "audio/vocab/01.mp3" },
    { en: "lateral mark", ru: "латеральный знак", tr: "ЛЭ-тэ-рэл марк", def: "A mark that shows the side of a fairway.", audio: "audio/vocab/02.mp3" },
    { en: "cardinal mark", ru: "кардинальный знак", tr: "КАР-ди-нэл марк", def: "A mark that shows where safe water lies near a danger.", audio: "audio/vocab/03.mp3" },
    { en: "port hand mark", ru: "знак левой стороны фарватера", tr: "порт хэнд марк", def: "A red mark left to port when entering a harbour.", audio: "audio/vocab/04.mp3" },
    { en: "starboard hand mark", ru: "знак правой стороны фарватера", tr: "СТАР-борд хэнд марк", def: "A green mark left to starboard when entering a harbour.", audio: "audio/vocab/05.mp3" },
    { en: "topmark", ru: "топовая фигура", tr: "ТОП-марк", def: "A shape on top of a buoy that helps identify it.", audio: "audio/vocab/06.mp3" },
    { en: "light buoy", ru: "светящий буй", tr: "лайт бой", def: "A buoy that shows a light at night.", audio: "audio/vocab/07.mp3" },
    { en: "safe water mark", ru: "знак чистой воды", tr: "сэйф УО-тэр марк", def: "A mark in the middle of a fairway with safe water around.", audio: "audio/vocab/08.mp3" },
    { en: "isolated danger mark", ru: "знак изолированной опасности", tr: "АЙ-со-лэй-тид ДЭЙН-джэр марк", def: "A mark standing on a small danger, such as a rock.", audio: "audio/vocab/09.mp3" },
    { en: "special mark", ru: "специальный знак", tr: "СПЭ-шэл марк", def: "A mark that shows a special area, like a cable area.", audio: "audio/vocab/10.mp3" },
    { en: "IALA", ru: "МАМС", tr: "ай-А-эл-эй", def: "The organisation that makes the rules for buoyage.", audio: "audio/vocab/11.mp3" },
    { en: "buoyage system", ru: "система ограждения", tr: "БОЙ-идж СИС-тэм", def: "The system of marks that shows safe water for ships.", audio: "audio/vocab/12.mp3" },
    { en: "region A", ru: "регион А (МАМС)", tr: "РИ-джен эй", def: "The IALA region where port hand marks are red.", audio: "audio/vocab/13.mp3" },
    { en: "fairway", ru: "фарватер", tr: "ФЭР-уэй", def: "The marked channel where ships sail safely into port.", audio: "audio/vocab/14.mp3" },
    { en: "shore mark", ru: "береговой знак", tr: "шор марк", def: "A mark on the coast that shows the fairway.", audio: "audio/vocab/15.mp3" },
    { en: "to lay a buoy", ru: "выставлять буй", tr: "ту лэй э бой", def: "To put a buoy in its position at sea.", audio: "audio/vocab/16.mp3" },
  ],
  textAudio: { src: "audio/full-text-helio.mp3" },
  text: [
    "A fairway is the safe way for ships through shallow water, and it is marked by buoys and shore marks. The system of marks is called the buoyage system, and it follows the rules of IALA.",
    "In region A, lateral marks show the sides of the fairway. A port hand mark is red and is left to port when a ship enters a harbour, and a starboard hand mark is green and is left to starboard.",
    "Each mark has its own topmark, a shape on top of the buoy. A port hand mark has a can topmark, and a starboard hand mark has a cone topmark.",
    "Cardinal marks show where the safe water is in relation to a danger. A north cardinal mark stands to the north of the danger, and the ship must pass to the north of it. Their topmarks are two cones.",
    "A safe water mark stands in the middle of the fairway. An isolated danger mark stands on a small danger, such as a rock. A special mark shows a special area, for example a cable area.",
    "Many buoys are light buoys: they show a light at night. The light list gives the character of each light: Fl for flashing, and Q for quick flashing.",
    "Shore marks stand on the coast and mark the fairway. Leading marks, beacons and lights on shore work together with the buoys at sea.",
    "Buoys are laid by a buoy tender — a vessel that puts buoys in position and lifts them for repair. In winter ice, light buoys are often changed for ice buoys.",
    "Buoys move with the wind and the tide, so their positions on the chart are approximate. A good navigator never trusts a buoy alone: he checks the position by bearings and by the chart."
  ],
  outcomes: [
    { title: "Называть знаки системы МАМС", desc: "buoy, lateral mark, cardinal mark, topmark, safe water mark." },
    { title: "Объяснять стороны фарватера", desc: "port hand mark red to port, starboard hand mark green to starboard." },
    { title: "Рассказывать о кардинальных знаках", desc: "north, south, east, west: where the safe water is." },
    { title: "Читать сокращения списка огней", desc: "Fl, Q and other abbreviations for light buoys." },
    { title: "Использовать 16 слов урока", desc: "в речи, в пересказе текста и в ответах на вопросы." }
  ],
  homework: "Пересказ текста «Buoys and Shore Marks. Abbreviations» с использованием слов урока.",
  discussion: [
    "Why is a fairway marked by buoys and shore marks?",
    "In region A, which side is the red port hand mark left on when entering a harbour?",
    "How does a topmark help the navigator in daylight?",
    "How does a north cardinal mark show where the safe water is?",
    "Why must a navigator never trust a buoy alone?"
  ],
  /* Interactive tasks: 36 points total. Grade: 90–100% = 5, 75–89% = 4, 60–74% = 3, <60% = 2.
     Split: True/False 6, Matching 6, Diagram 6, Fill-the-gaps 4, Quiz 4, Logbook cloze 4, Find-the-mistake 3, Listen-and-choose 3. */
  tasks: {
    maxScore: 36,
    trueFalse: [
      { s: "A fairway is the safe way for ships through shallow water.", a: true },
      { s: "In region A, a port hand mark is green.", a: false },
      { s: "A starboard hand mark has a cone topmark.", a: true },
      { s: "A north cardinal mark stands to the north of the danger.", a: true },
      { s: "A safe water mark stands on a small danger.", a: false },
      { s: "Buoy positions on the chart are always exact.", a: false }
    ],
    matching: [
      { word: "buoy", def: "a floating mark that shows the fairway or a danger" },
      { word: "lateral mark", def: "a mark that shows the side of a fairway" },
      { word: "cardinal mark", def: "a mark that shows where the safe water is in relation to a danger" },
      { word: "topmark", def: "a shape on top of a buoy that helps to identify it" },
      { word: "safe water mark", def: "a mark in the middle of the fairway showing safe water around it" },
      { word: "isolated danger mark", def: "a mark standing on a small danger, such as a rock" }
    ],
    diagram: {
      title: "Знаки фарватера",
      markers: ["buoy", "port hand mark", "starboard hand mark", "cardinal mark", "safe water mark", "topmark"],
      options: ["buoy", "port hand mark", "starboard hand mark", "cardinal mark", "safe water mark", "topmark", "fairway", "shore mark"]
    },
    gaps: [
      { parts: ["A port hand mark is red and is left to port when a ship enters a ", "."], options: ["harbour", "canal", "lock"], answer: "harbour" },
      { parts: ["A port hand mark has a can topmark, and a starboard hand mark has a ", " topmark."], options: ["cone", "can", "sphere"], answer: "cone" },
      { parts: ["A north cardinal mark stands to the ", " of the danger, and the ship must pass to the north of it."], options: ["north", "south", "east"], answer: "north" },
      { parts: ["Buoys move with the wind and the tide, so their positions on the chart are ", "."], options: ["approximate", "exact", "fixed"], answer: "approximate" }
    ],
    quiz: [
      { q: "In region A, what colour is a port hand mark?", options: ["Green", "Red", "Yellow", "White"], answer: 1 },
      { q: "What topmark does a starboard hand mark have?", options: ["A can", "Two cones", "A sphere", "A cone"], answer: 3 },
      { q: "Where does a safe water mark stand?", options: ["On a small danger", "In the middle of the fairway", "To the north of a danger", "On the shore"], answer: 1 },
      { q: "What does a special mark show?", options: ["The middle of the fairway", "A special area, for example a cable area", "The side of a fairway", "A wreck"], answer: 1 }
    ],
    logbook: {
      heading: "19:20 UTC — DECK LOGBOOK ENTRY (M/V NORTHERN STAR)",
      parts: ["Vessel entering the fairway at dusk. Port hand mark sighted: red light, flashing, left to port as required in region A. Starboard hand mark sighted: green light, left to ", "{0}", ". The topmarks were hard to see in the dark, so the lights were used to identify the marks. At 19:40 a north ", "{1}", " was sighted ahead; the vessel passed to the north of it, in safe water. The ", "{2}", " in the middle of the fairway was passed at 20:00. One light buoy was out of position by about 50 metres, probably moved by the ", "{3}", ". Position checked by bearings and entered in the logbook."],
      gaps: [
        { options: ["starboard", "port", "north"], answer: "starboard" },
        { options: ["cardinal mark", "lateral mark", "topmark"], answer: "cardinal mark" },
        { options: ["safe water mark", "isolated danger mark", "special mark"], answer: "safe water mark" },
        { options: ["tide", "fog", "wind"], answer: "tide" }
      ]
    },
    findError: [
      { text: "In region A, a port hand mark is red and is left to starboard when a ship enters a harbour.", wrong: "starboard", options: ["port", "green", "north"], answer: 0 },
      { text: "A starboard hand mark has a can topmark.", wrong: "can", options: ["cone", "sphere", "cross"], answer: 0 },
      { text: "A safe water mark stands at the edge of the fairway and shows that the water around it is safe.", wrong: "edge", options: ["middle", "shore", "danger"], answer: 0 }
    ]
  },
  /* Site photos: [file, caption] per slot. Same photos as the presentation. */
  photos: {
    hero: ["cardinal-buoy.jpg", "south cardinal buoy — южный кардинальный буй"],
    spread: ["whittle-buoy.jpg", "navigational buoy — навигационный буй"],
    vocabSide: ["green-buoy.jpg", "green lateral buoy — зелёный латеральный буй"],
    s2: [["cardinal-buoy.jpg", "south cardinal buoy — южный кардинальный буй"], ["cardinal-south.jpg", "south cardinal mark — южный кардинальный знак"]],
    s3: [["cardinal-karlskrona.jpg", "south cardinal mark — южный кардинальный знак"], ["red-buoy-rhyl.jpg", "red buoy — красный буй"]],
    s4: [["whittle-buoy.jpg", "navigational buoy — навигационный буй"], ["green-buoy.jpg", "green lateral buoy — зелёный латеральный буй"]],
    s5: [["cardinal-south.jpg", "south cardinal mark — южный кардинальный знак"], ["cardinal-buoy.jpg", "south cardinal buoy — южный кардинальный буй"]],
    s6: [["red-buoy-rhyl.jpg", "red buoy — красный буй"], ["whittle-buoy.jpg", "navigational buoy — навигационный буй"]]
  },
  pull: "“A good navigator never trusts a buoy alone: he checks the position by bearings and by the chart.”",
  slideTitles: {
    s2: "buoys — буи",
    s3: "marks and topmarks — знаки и топовые фигуры",
    s4: "fairway and lateral marks",
    s5: "cardinal and special marks",
    s6: "shore marks and buoy tender — береговые знаки"
  },
  /* Remote copies of the same photos (Wikimedia Commons). */
  photoRemote: {
    "cardinal-buoy.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/31/South_Cardinal_light_and_whistle_buoy_off_of_South_Racheal_Island.jpg/1920px-South_Cardinal_light_and_whistle_buoy_off_of_South_Racheal_Island.jpg",
    "whittle-buoy.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/58/Whittle_Rock_navigational_buoy_2021_P8070409.jpg/1920px-Whittle_Rock_navigational_buoy_2021_P8070409.jpg",
    "green-buoy.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/73/Small_green_lateral_buoy_%28IALA_region_A%29.jpg/1920px-Small_green_lateral_buoy_%28IALA_region_A%29.jpg",
    "cardinal-south.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/24/A_cardinal_mark_%28south%29_in_front_of_Helsinki_in_winter.jpg/1920px-A_cardinal_mark_%28south%29_in_front_of_Helsinki_in_winter.jpg",
    "cardinal-karlskrona.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9c/South_cardinal_mark%2C_Karlskrona.jpg/1920px-South_cardinal_mark%2C_Karlskrona.jpg",
    "red-buoy-rhyl.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fb/Red_Buoy_at_Rhyl_Harbour_-_geograph.org.uk_-_4084386.jpg/1920px-Red_Buoy_at_Rhyl_Harbour_-_geograph.org.uk_-_4084386.jpg"
  }
};
