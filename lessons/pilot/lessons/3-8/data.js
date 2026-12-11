/* Content for lesson 3.8 — Towing.
   Single source of truth is CONTENT.md. Text, vocabulary, tasks and
   grading scale are copied from it exactly. */
window.ME_DATA = {
  topic: {
    id: "towing",
    code: "3.8",
    titleEn: "Towing",
    titleRu: "Буксировка",
    course: "СГ.02 Иностранный язык в профессиональной деятельности",
    spec: "26.02.03 Судовождение"
  },
  goals: [
    "Узнать, как буксир буксирует судно.",
    "Освоить 16 новых слов по теме.",
    "Рассказать о плане буксировки."
  ],
  vocab: [
    { en: "towing", ru: "буксировка", tr: "ТОУ-инг", def: "The work of moving a ship with a tug.", audio: "audio/vocab/01.mp3" },
    { en: "tug", ru: "буксир", tr: "таг", def: "A small strong vessel that tows or pushes ships.", audio: "audio/vocab/02.mp3" },
    { en: "tugboat", ru: "буксирное судно", tr: "ТАГ-боут", def: "A small strong boat built for towing large ships.", audio: "audio/vocab/03.mp3" },
    { en: "towline", ru: "буксирный трос", tr: "ТОУ-лайн", def: "The line that joins the tug to the ship.", audio: "audio/vocab/04.mp3" },
    { en: "to tow", ru: "буксировать", tr: "ту тоу", def: "To pull a ship along with a tug.", audio: "audio/vocab/05.mp3" },
    { en: "to take in tow", ru: "брать на буксир", tr: "ту тэйк ин тоу", def: "To start towing a ship that cannot move.", audio: "audio/vocab/06.mp3" },
    { en: "bollard pull", ru: "тяга на гаке", tr: "БО-лард пул", def: "The pull a tug can give at full power.", audio: "audio/vocab/07.mp3" },
    { en: "escort tug", ru: "эскортный буксир", tr: "ЭС-корт таг", def: "A tug that sails with a large ship to hold her.", audio: "audio/vocab/08.mp3" },
    { en: "to push", ru: "толкать", tr: "ту пуш", def: "To move a ship by pressing against her side.", audio: "audio/vocab/09.mp3" },
    { en: "to pull", ru: "тянуть", tr: "ту пул", def: "To move a ship by drawing her with a line.", audio: "audio/vocab/10.mp3" },
    { en: "towage", ru: "буксировка (услуга)", tr: "ТОУ-идж", def: "The service of towing ships in a port.", audio: "audio/vocab/11.mp3" },
    { en: "dead ship", ru: "судно без хода", tr: "дед шип", def: "A ship that lost her engine and cannot move.", audio: "audio/vocab/12.mp3" },
    { en: "disabled vessel", ru: "судно, потерявшее ход", tr: "дис-ЭЙ-бэлд ВЭ-сэл", def: "A vessel that cannot move by herself after a failure.", audio: "audio/vocab/13.mp3" },
    { en: "towage plan", ru: "план буксировки", tr: "ТОУ-идж плэн", def: "The agreed plan for a tow: course, speed and signals.", audio: "audio/vocab/14.mp3" },
    { en: "to make fast the towline", ru: "крепить буксирный трос", tr: "ту мэйк фаст зэ ТОУ-лайн", def: "To fix the towline firmly on the tug and ship.", audio: "audio/vocab/15.mp3" },
    { en: "astern", ru: "за кормой", tr: "э-СТЁН", def: "Behind the ship, at the back of her.", audio: "audio/vocab/16.mp3" },
  ],
  textAudio: { src: "audio/full-text-helio.mp3" },
  text: [
    "Towing is the work of moving a ship with a tug. A tugboat is a small, strong vessel with a powerful engine, and it can tow ships much larger than itself.",
    "The towline joins the tug to the ship. It is made fast on the tug and on the ship, and the tug pulls the ship ahead. In harbour, the tug often works astern, pushing the ship into her berth.",
    "The strength of a tug is measured by its bollard pull — the pull it can give at full power. A big harbour tug may have a bollard pull of 70 tonnes.",
    "A ship that has lost her engine is called a dead ship or a disabled vessel. She cannot move by herself, so a tug takes her in tow and brings her to port.",
    "Before towing, the tug master and the ship's Master agree a towage plan. The plan gives the course, the speed, the length of the towline and the signals between the tug and the ship.",
    "The towline must be long enough in open sea, so the tug and the ship do not strike each other in waves. In harbour, the towline is short, and the tug works close to the ship.",
    "An escort tug sails with a large ship through a narrow channel or a canal. If the ship loses steering, the escort tug can hold her and stop her from running aground.",
    "Towing needs good signals and good watchkeeping. The tug and the ship keep in touch by radio, and the officer on the ship watches the towline all the time.",
    "Towage is a part of every port call: tugs help ships to berth, to leave the berth and to turn in the harbour — and the ship moves safely."
  ],
  outcomes: [
    { title: "Называть участников буксировки", desc: "tug, tugboat, towline, dead ship, disabled vessel." },
    { title: "Объяснять тягу буксира", desc: "bollard pull, to push, to pull, escort tug." },
    { title: "Рассказывать о плане буксировки", desc: "towage plan: course, speed, towline, signals." },
    { title: "Рассказывать о буксировке в порту", desc: "towage, to take in tow, astern, to make fast the towline." },
    { title: "Использовать 16 слов урока", desc: "в речи, в пересказе текста и в ответах на вопросы." }
  ],
  homework: "Пересказ текста «Towing» с использованием слов урока.",
  discussion: [
    "Why can a small tugboat tow a ship much larger than itself?",
    "What is bollard pull, and what does it measure?",
    "What is a dead ship, and what does a tug do with her?",
    "Why must the towline be long in open sea and short in harbour?",
    "What does an escort tug do in a narrow channel?"
  ],
  /* Interactive tasks: 36 points total. Grade: 90–100% = 5, 75–89% = 4, 60–74% = 3, <60% = 2.
     Split: True/False 6, Matching 6, Diagram 6, Fill-the-gaps 4, Quiz 4, Logbook cloze 4, Find-the-mistake 3, Listen-and-choose 3. */
  tasks: {
    maxScore: 36,
    trueFalse: [
      { s: "A tugboat is a small, strong vessel with a powerful engine.", a: true },
      { s: "The towline joins the tug to the ship.", a: true },
      { s: "Bollard pull is measured in metres.", a: false },
      { s: "A dead ship can move by herself.", a: false },
      { s: "In open sea, the towline must be long.", a: true },
      { s: "An escort tug can stop a ship from running aground.", a: true }
    ],
    matching: [
      { word: "tug", def: "a small, strong vessel that tows or pushes ships" },
      { word: "towline", def: "the line that joins the tug to the ship" },
      { word: "bollard pull", def: "the pull a tug can give at full power" },
      { word: "dead ship", def: "a ship that has lost her engine and cannot move" },
      { word: "escort tug", def: "a tug that sails with a large ship and can hold her" },
      { word: "towage plan", def: "the agreed plan for a tow: course, speed, towline and signals" }
    ],
    diagram: {
      title: "Буксировка судна",
      markers: ["tug", "towline", "bollard pull", "dead ship", "towage plan", "escort tug"],
      options: ["tug", "towline", "bollard pull", "dead ship", "towage plan", "escort tug", "towing", "astern"]
    },
    gaps: [
      { parts: ["The towline joins the tug to the ship. It is made fast on the tug and on the ship, and the tug ", " the ship ahead."], options: ["pulls", "pushes", "tows"], answer: "pulls" },
      { parts: ["A big harbour tug may have a bollard pull of 70 ", "."], options: ["tonnes", "metres", "knots"], answer: "tonnes" },
      { parts: ["Before towing, the tug master and the ship's Master agree a ", "."], options: ["towage plan", "bollard pull", "dead ship"], answer: "towage plan" },
      { parts: ["The towline must be long enough in open sea, so the tug and the ship do not ", " each other in waves."], options: ["strike", "tow", "push"], answer: "strike" }
    ],
    quiz: [
      { q: "What joins the tug to the ship?", options: ["The bollard", "The towline", "The fender", "The gangway"], answer: 1 },
      { q: "What does bollard pull measure?", options: ["The length of the towline", "The pull a tug can give at full power", "The speed of a tug", "The size of a harbour"], answer: 1 },
      { q: "What is a disabled vessel?", options: ["A ship that has lost her engine", "A ship at anchor", "A ship in a lock", "A ship with a pilot on board"], answer: 0 },
      { q: "Why does an escort tug sail with a large ship?", options: ["To tow her to sea", "To hold her if she loses steering", "To push her into the berth", "To take her in tow"], answer: 1 }
    ],
    logbook: {
      heading: "07:50 UTC — DECK LOGBOOK ENTRY (M/V NORTHERN STAR)",
      parts: ["Vessel disabled: main engine stopped at 07:10, no power for manoeuvring. The Master called for tug assistance, and the tug 'SEA POWER' was ordered. The towage plan was agreed by radio: course 090, speed 5 knots, towline 200 metres. At 07:50 the tug took the vessel in ", "{0}", " and made fast the ", "{1}", ". The tug has a ", "{2}", " of 65 tonnes, enough for our ship. The officer of the watch was ordered to watch the towline and report any change in tension. An ", "{3}", " will join us at the channel entrance and stay with us to the berth. ETA at the berth: 11:30."],
      gaps: [
        { options: ["tow", "push", "pull"], answer: "tow" },
        { options: ["towline", "bollard", "fender"], answer: "towline" },
        { options: ["bollard pull", "towage plan", "dead ship"], answer: "bollard pull" },
        { options: ["escort tug", "tugboat", "dead ship"], answer: "escort tug" }
      ]
    },
    findError: [
      { text: "A tugboat is a large, strong vessel with a powerful engine, and it can tow ships much larger than itself.", wrong: "large", options: ["small", "weak", "slow"], answer: 0 },
      { text: "Bollard pull is the pull a tug can give when it is made fast to a bollard and pulls with half power.", wrong: "half", options: ["full", "low", "no"], answer: 0 },
      { text: "In harbour, the towline is long, and the tug works close to the ship.", wrong: "long", options: ["short", "heavy", "loose"], answer: 0 }
    ]
  },
  /* Site photos: [file, caption] per slot. Same photos as the presentation. */
  photos: {
    hero: ["tug-towing-antwerp.jpg", "tug towing a ship — буксир буксирует судно"],
    spread: ["tug-insubpro.jpg", "tugboat towing a barge — буксир с баржей"],
    vocabSide: ["tug-total-assist.jpg", "tugboat at work — буксир за работой"],
    s2: [["tug-towing-antwerp.jpg", "tug towing a ship — буксир буксирует судно"], ["tugboats-kwinana.jpg", "tugboats — буксиры"]],
    s3: [["tug-christos.jpg", "tug assisting a ship — буксир помогает судну"], ["tugboat.jpg", "tugboat — буксир"]],
    s4: [["tug-insubpro.jpg", "tugboat towing a barge — буксир с баржей"], ["tug-total-assist.jpg", "tugboat at work — буксир за работой"]],
    s5: [["tugboats-kwinana.jpg", "tugboats — буксиры"], ["tug-towing-antwerp.jpg", "tug towing a ship — буксир буксирует судно"]],
    s6: [["tugboat.jpg", "tugboat — буксир"], ["tug-insubpro.jpg", "tugboat towing a barge — буксир с баржей"]]
  },
  pull: "“Towing needs good signals and good watchkeeping.”",
  slideTitles: {
    s2: "tugs — буксиры",
    s3: "towline and bollard pull — трос и тяга",
    s4: "towing at sea",
    s5: "towage plan and escort",
    s6: "towage in port — буксировка в порту"
  },
  /* Remote copies of the same photos (Wikimedia Commons). */
  photoRemote: {
    "tug-towing-antwerp.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/85/42_%28tugboat%2C_2012%29_towing_Genius_Star_through_the_Port_of_Antwerp_pic4.JPG/1920px-42_%28tugboat%2C_2012%29_towing_Genius_Star_through_the_Port_of_Antwerp_pic4.JPG",
    "tug-insubpro.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fa/Tugboat_Insubpro_I_towing_a_barge_-_IMO_8979324_-_29-04-2015.jpeg/1920px-Tugboat_Insubpro_I_towing_a_barge_-_IMO_8979324_-_29-04-2015.jpeg",
    "tug-total-assist.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/44/Tugboat_Total_Assist_at_the_Kwinana_Bulk_Jetty%2C_October_2021_01.jpg/1920px-Tugboat_Total_Assist_at_the_Kwinana_Bulk_Jetty%2C_October_2021_01.jpg",
    "tugboats-kwinana.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/94/Tugboats_Total_Force_and_Total_Assist_at_the_Kwinana_Bulk_Jetty%2C_October_2021_03.jpg/1920px-Tugboats_Total_Force_and_Total_Assist_at_the_Kwinana_Bulk_Jetty%2C_October_2021_03.jpg",
    "tug-christos.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/24/Christos_LI_assisting_Thanos_in_Akandia_Harbour_Port_of_Rhodes_22_August_2023.jpg/1920px-Christos_LI_assisting_Thanos_in_Akandia_Harbour_Port_of_Rhodes_22_August_2023.jpg",
    "tugboat.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1b/2025-05-24_01_Tugboat%2C_CHARLES_H._CATES_IV_-_MMSI_316005724.jpg/1920px-2025-05-24_01_Tugboat%2C_CHARLES_H._CATES_IV_-_MMSI_316005724.jpg"
  }
};
