/* Content for lesson 1.5 — Voyage. Emergency at Sea.
   Single source of truth is CONTENT.md. Text, vocabulary, tasks and
   grading scale are copied from it exactly. */
window.ME_DATA = {
  topic: {
    id: "voyage-emergency",
    code: "1.5",
    titleEn: "Voyage. Emergency at Sea",
    titleRu: "Рейс. Случай в море",
    course: "СГ.02 Иностранный язык в профессиональной деятельности",
    spec: "26.02.03 Судовождение"
  },
  goals: [
    "Узнать, что делать при аварии в море.",
    "Освоить 16 новых слов по теме.",
    "Рассказать о действиях экипажа по тревоге."
  ],
  vocab: [
    { en: "voyage", ru: "рейс, плавание", tr: "ВОЙ-идж", def: "A journey by ship from one port to another.", audio: "audio/vocab/01.mp3" },
    { en: "route", ru: "маршрут", tr: "рут", def: "The way a ship travels from port to port.", audio: "audio/vocab/02.mp3" },
    { en: "emergency", ru: "чрезвычайная ситуация, авария", tr: "и-МЁР-джен-си", def: "A sudden dangerous situation that needs quick action.", audio: "audio/vocab/03.mp3" },
    { en: "alarm", ru: "тревога, сигнал тревоги", tr: "э-ЛАРМ", def: "A loud signal that warns of danger on board.", audio: "audio/vocab/04.mp3" },
    { en: "muster station", ru: "место сбора по тревоге", tr: "МА-стэр СТЕЙ-шэн", def: "The place where the crew gathers when the alarm sounds.", audio: "audio/vocab/05.mp3" },
    { en: "lifeboat", ru: "спасательная шлюпка", tr: "ЛАЙФ-боут", def: "A boat used to leave a ship in danger.", audio: "audio/vocab/06.mp3" },
    { en: "life raft", ru: "спасательный плот", tr: "лайф рафт", def: "A small raft used to leave a ship in danger.", audio: "audio/vocab/07.mp3" },
    { en: "lifejacket", ru: "спасательный жилет", tr: "ЛАЙФ-джэ-кит", def: "A jacket that keeps a person afloat in water.", audio: "audio/vocab/08.mp3" },
    { en: "lifebuoy", ru: "спасательный круг", tr: "ЛАЙФ-бой", def: "A ring thrown to a person in the water.", audio: "audio/vocab/09.mp3" },
    { en: "distress signal", ru: "сигнал бедствия", tr: "дис-ТРЭС СИГ-нэл", def: "A signal that a ship is in danger and needs help.", audio: "audio/vocab/10.mp3" },
    { en: "Mayday", ru: "«Мэйдэй», сигнал бедствия", tr: "МЭЙ-дэй", def: "The radio word for a ship in great danger.", audio: "audio/vocab/11.mp3" },
    { en: "flare", ru: "фальшфейер, сигнальная ракета", tr: "флээр", def: "A bright light fired to ask for help at sea.", audio: "audio/vocab/12.mp3" },
    { en: "fire extinguisher", ru: "огнетушитель", tr: "ФАЙ-эр ик-СТИН-гуи-шэр", def: "A device used to fight a small fire on board.", audio: "audio/vocab/13.mp3" },
    { en: "flooding", ru: "затопление", tr: "ФЛА-динг", def: "Water coming into a ship from outside.", audio: "audio/vocab/14.mp3" },
    { en: "man overboard", ru: "человек за бортом", tr: "мэн ОУ-вэр-борд", def: "A person who has fallen into the water.", audio: "audio/vocab/15.mp3" },
    { en: "to abandon ship", ru: "покидать судно", tr: "ту э-БЭН-дэн шип", def: "To leave a ship because it is not safe.", audio: "audio/vocab/16.mp3" },
  ],
  textAudio: { src: "audio/full-text-helio.mp3" },
  text: [
    "A voyage begins when a ship leaves port and ends when she arrives at the next port. Before the voyage, the officers plan the route, study the charts and check the weather forecast.",
    "During the voyage, the officer of the watch keeps watch on the bridge, the ship follows her route from waypoint to waypoint, and the engine room reports the speed and the fuel every hour.",
    "An emergency at sea can happen at any time. The most common emergencies are fire, flooding, collision, grounding and man overboard, and every seafarer must know what to do.",
    "When the alarm sounds, every crew member must act quickly and calmly. He takes his lifejacket, goes to his muster station and waits for the orders of the Master.",
    "Fire is the most dangerous emergency on board. The fire party fights the fire with hoses and fire extinguishers, the crew closes the doors and the ventilation, and the bridge informs the shore.",
    "If a man falls overboard, the first seafarer who sees him shouts \"Man overboard!\", throws a lifebuoy into the water and keeps the man in sight, while the officer turns the ship back to him.",
    "A ship in distress sends a distress signal. On the radio she calls \"Mayday, Mayday, Mayday\" and gives her name, her position and the nature of the emergency, and at night she fires red flares.",
    "If the crew must abandon ship, they lower the lifeboats or launch the life rafts, they take warm clothes, water and food, and they stay together until help arrives.",
    "After the emergency, the Master writes a report and the officer enters the events in the logbook. The crew discusses what happened, and the lessons learnt help them to act better next time."
  ],
  outcomes: [
    { title: "Называть виды аварий", desc: "fire, flooding, collision, grounding, man overboard." },
    { title: "Называть аварийное оборудование", desc: "lifeboat, life raft, lifejacket, lifebuoy, flare, fire extinguisher." },
    { title: "Рассказывать о действиях по тревоге", desc: "alarm, muster station, distress signal, Mayday, to abandon ship." },
    { title: "Использовать 16 слов урока", desc: "в речи, в пересказе текста и в ответах на вопросы." },
    { title: "Отвечать на вопросы по тексту", desc: "True / False и вопросы для обсуждения." }
  ],
  homework: "Пересказ текста «Voyage. Emergency at Sea» с использованием слов урока.",
  discussion: [
    "What emergencies can happen at sea?",
    "What must every crew member do when the alarm sounds?",
    "Why is fire the most dangerous emergency on board?",
    "What does a ship in distress do?",
    "What happens after an emergency?"
  ],
  /* Interactive tasks: 36 points total. Grade: 90–100% = 5, 75–89% = 4, 60–74% = 3, <60% = 2.
     Split: True/False 6, Matching 6, Diagram 6, Fill-the-gaps 4, Quiz 4, Logbook cloze 4, Find-the-mistake 3, Listen-and-choose 3. */
  tasks: {
    maxScore: 36,
    trueFalse: [
      { s: "A voyage begins when a ship leaves port.", a: true },
      { s: "The most common emergencies are fire, flooding, collision, grounding and man overboard.", a: true },
      { s: "When the alarm sounds, every crew member goes to the bridge.", a: false },
      { s: "Fire is the most dangerous emergency on board.", a: true },
      { s: "A ship in distress calls 'Mayday' on the radio.", a: true },
      { s: "After the emergency, the officer enters the events in the logbook.", a: true }
    ],
    matching: [
      { word: "muster station", def: "the place where the crew gathers when the alarm sounds" },
      { word: "lifeboat", def: "a boat used to leave the ship in an emergency" },
      { word: "distress signal", def: "a signal that a ship is in danger and needs help" },
      { word: "flare", def: "a bright light fired into the sky to ask for help" },
      { word: "flooding", def: "water coming into the ship" },
      { word: "fire extinguisher", def: "a device used to fight a small fire" }
    ],
    diagram: {
      title: "Действия при аварии",
      markers: ["alarm", "muster station", "lifeboat", "life raft", "distress signal", "Mayday"],
      options: ["alarm", "muster station", "lifeboat", "life raft", "distress signal", "Mayday", "flare", "lifejacket"]
    },
    gaps: [
      { parts: ["When the alarm sounds, every crew member must act quickly and calmly. He takes his ", ", goes to his muster station and waits for the orders of the Master."], options: ["lifejacket", "lifebuoy", "flare"], answer: "lifejacket" },
      { parts: ["The fire party fights the fire with hoses and fire ", ", the crew closes the doors and the ventilation."], options: ["extinguishers", "flares", "lifeboats"], answer: "extinguishers" },
      { parts: ["If a man falls overboard, the first seafarer who sees him shouts \"Man overboard!\", throws a ", " into the water and keeps the man in sight."], options: ["lifebuoy", "lifeboat", "flare"], answer: "lifebuoy" },
      { parts: ["On the radio she calls \"Mayday, Mayday, Mayday\" and gives her name, her ", " and the nature of the emergency."], options: ["position", "route", "voyage"], answer: "position" }
    ],
    quiz: [
      { q: "What must every crew member do when the alarm sounds?", options: ["Go to his muster station", "Go to the bridge", "Go to his cabin", "Leave the ship at once"], answer: 0 },
      { q: "What is the most dangerous emergency on board?", options: ["Flooding", "Fire", "Collision", "Grounding"], answer: 1 },
      { q: "What does a ship in distress call on the radio?", options: ["Mayday", "Hello", "Good morning", "Help me"], answer: 0 },
      { q: "What do the crew take when they abandon ship?", options: ["Warm clothes, water and food", "Their telephones", "Their uniforms", "Their documents"], answer: 0 }
    ],
    logbook: {
      heading: "02:14 UTC — DECK LOGBOOK: EMERGENCY DRILL (M/V NORTHERN STAR)",
      parts: ["Fire alarm sounded at 02:14. All crew mustered at their ", "{0}", " with lifejackets on. The fire party fought the fire with hoses and fire ", "{1}", ". At 02:40 the Master ordered the crew to the ", "{2}", " for the abandon-ship drill. The drill finished at 03:05, and the officer entered the events in the ", "{3}", "."],
      gaps: [
        { options: ["muster stations", "lifeboats", "cabins"], answer: "muster stations" },
        { options: ["extinguishers", "flares", "lifebuoys"], answer: "extinguishers" },
        { options: ["lifeboats", "bridge", "galley"], answer: "lifeboats" },
        { options: ["logbook", "radio", "chart"], answer: "logbook" }
      ]
    },
    findError: [
      { text: "When the alarm sounds, every crew member must act quickly and calmly. He takes his lifebuoy, goes to his muster station and waits for the orders of the Master.", wrong: "lifebuoy", options: ["lifejacket", "flare", "lifeboat"], answer: 0 },
      { text: "Fire is the most dangerous emergency on board. The fire party fights the fire with hoses and fire flares.", wrong: "flares", options: ["extinguishers", "lifeboats", "lifebuoys"], answer: 0 },
      { text: "If a man falls overboard, the first seafarer who sees him shouts \"Man overboard!\", throws a lifeboat into the water and keeps the man in sight.", wrong: "lifeboat", options: ["lifebuoy", "lifejacket", "flare"], answer: 0 }
    ]
  },
  /* Site photos: [file, caption] per slot. Same photos as the presentation. */
  photos: {
    hero: ["lifeboat.jpg", "lifeboat — спасательная шлюпка"],
    spread: ["storm-sea.jpg", "storm at sea — шторм"],
    vocabSide: ["life-raft.jpg", "life raft — спасательный плот"],
    s2: [["distress-flare.jpg", "distress flare — сигнальная ракета"], ["lifebuoy.jpg", "lifebuoy — спасательный круг"]],
    s3: [["rescue-helicopter.jpg", "rescue helicopter — спасательный вертолёт"], ["lifeboat.jpg", "lifeboat"]],
    s4: [["storm-sea.jpg", "storm at sea — шторм"], ["lifeboat.jpg", "lifeboat — спасательная шлюпка"]],
    s5: [["life-raft.jpg", "life raft — спасательный плот"], ["distress-flare.jpg", "distress flare"]],
    s6: [["rescue-helicopter.jpg", "rescue helicopter — спасательный вертолёт"], ["lifebuoy.jpg", "lifebuoy"]]
  },
  pull: "“An emergency at sea can happen at any time.”",
  slideTitles: {
    s2: "emergencies — аварии",
    s3: "alarm and muster — тревога и сбор",
    s4: "voyage and emergencies",
    s5: "fire and man overboard",
    s6: "distress and abandon ship — бедствие"
  },
  /* Remote copies of the same photos (Wikimedia Commons). */
  photoRemote: {
    "distress-flare.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/68/Ryan_firing_a_flare_gun_%288227481378%29.jpg/1920px-Ryan_firing_a_flare_gun_%288227481378%29.jpg",
    "life-raft.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d6/Life_raft.jpg/1920px-Life_raft.jpg",
    "lifeboat.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ac/A_lifeboat_on_the_cruise_ship_Scarlet_Lady.jpg/1920px-A_lifeboat_on_the_cruise_ship_Scarlet_Lady.jpg",
    "lifebuoy.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b4/Frost-covered_lifebuoy%2C_Lake_Siskiyou.jpg/1920px-Frost-covered_lifebuoy%2C_Lake_Siskiyou.jpg",
    "rescue-helicopter.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/53/Air_sea_rescue_helicopter_over_Conwy_estuary_-_geograph.org.uk_-_2389146.jpg/1920px-Air_sea_rescue_helicopter_over_Conwy_estuary_-_geograph.org.uk_-_2389146.jpg",
    "storm-sea.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/64/Royal_Navy_Ship_in_Rough_Weather_MOD_45154618.jpg/1920px-Royal_Navy_Ship_in_Rough_Weather_MOD_45154618.jpg"
  }
};
