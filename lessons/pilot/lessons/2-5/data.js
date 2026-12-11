/* Content for lesson 2.5 — Taking the Pilot on Board.
   Single source of truth is CONTENT.md. Text, vocabulary, tasks and
   grading scale are copied from it exactly. */
window.ME_DATA = {
  topic: {
    id: "pilot",
    code: "2.5",
    titleEn: "Taking the Pilot on Board",
    titleRu: "Приём лоцмана на борт",
    course: "СГ.02 Иностранный язык в профессиональной деятельности",
    spec: "26.02.03 Судовождение"
  },
  goals: [
    "Узнать, как принимают лоцмана на борт.",
    "Освоить 16 новых слов по теме.",
    "Рассказать о работе лоцмана и швартовке у причала."
  ],
  vocab: [
    { en: "pilot", ru: "лоцман", tr: "ПАЙ-лот", def: "An expert who guides ships safely into a port.", audio: "audio/vocab/01.mp3" },
    { en: "pilot boat", ru: "лоцманский катер", tr: "ПАЙ-лот боут", def: "A small boat that brings the pilot to the ship.", audio: "audio/vocab/02.mp3" },
    { en: "pilot ladder", ru: "лоцманский трап", tr: "ПАЙ-лот ЛЭ-дэр", def: "The ladder the pilot climbs from the boat to the deck.", audio: "audio/vocab/03.mp3" },
    { en: "to take on board", ru: "принимать на борт", tr: "ту тэйк он борд", def: "To bring a person onto the ship from a boat.", audio: "audio/vocab/04.mp3" },
    { en: "alongside", ru: "у борта, борт о борт", tr: "э-ЛОН-сайд", def: "Next to the ship, side by side with her.", audio: "audio/vocab/05.mp3" },
    { en: "lifebuoy", ru: "спасательный круг", tr: "ЛАЙФ-бой", def: "A ring thrown to a person who falls into the water.", audio: "audio/vocab/06.mp3" },
    { en: "draught", ru: "осадка", tr: "драфт", def: "How deep a ship sits in the water.", audio: "audio/vocab/07.mp3" },
    { en: "steering gear", ru: "рулевое устройство", tr: "СТИ-рин гиа", def: "The machinery that moves the rudder and steers the ship.", audio: "audio/vocab/08.mp3" },
    { en: "to advise", ru: "советовать", tr: "ту эд-ВАЙЗ", def: "To give advice about the best course or speed.", audio: "audio/vocab/09.mp3" },
    { en: "tug", ru: "буксир", tr: "таг", def: "A small powerful boat that pushes or pulls a ship.", audio: "audio/vocab/10.mp3" },
    { en: "mooring boat", ru: "швартовный катер", tr: "МУ-рин боут", def: "A boat that helps pass mooring lines to the quay.", audio: "audio/vocab/11.mp3" },
    { en: "berth", ru: "причал, место стоянки", tr: "бёрс", def: "The place in a port where a ship is moored.", audio: "audio/vocab/12.mp3" },
    { en: "to make fast", ru: "пришвартовать, закрепить", tr: "ту мэйк фаст", def: "To secure a ship to the quay with lines.", audio: "audio/vocab/13.mp3" },
    { en: "fairway", ru: "фарватер", tr: "ФЭА-уэй", def: "The marked channel where ships sail safely into port.", audio: "audio/vocab/14.mp3" },
    { en: "tide", ru: "прилив, отлив", tr: "тайд", def: "The regular rise and fall of the sea.", audio: "audio/vocab/15.mp3" },
    { en: "channel", ru: "канал, проход", tr: "ЧЭ-нэл", def: "A passage of deep water for ships to sail through.", audio: "audio/vocab/16.mp3" }
  ],
  textAudio: { src: "audio/full-text-helio.mp3" },
  text: [
    "A pilot is an expert who knows a port, its channels, tides and dangers. When a large vessel enters a port, the Master takes a pilot on board to guide the ship safely to the berth. Without a pilot, a large ship risks grounding or collision in the narrow fairway.",
    "The pilot comes to the ship by pilot boat. The boat comes alongside, and the pilot climbs the pilot ladder to the deck, where the officer of the watch meets him.",
    "Before the pilot boards, the crew prepares the pilot ladder, the lifebuoy and the lights. The ladder must be strong and clean, and the deck must be well lit for the climb.",
    "On the bridge, the pilot and the Master exchange information about the ship: her draught, her speed, and the state of her engines and steering gear. The Master tells the pilot about the ship's engines, her turning circle and her stopping distance.",
    "The pilot advises the Master, but the Master stays in command. The pilot gives the course and speed, and the Master may accept the advice or refuse it.",
    "The pilot orders the tugs and the mooring boats, and he tells the helmsman when to turn. The officer of the watch repeats each order and watches the radar.",
    "When the vessel reaches the berth, the pilot guides the mooring, and the tugs push her gently to the quay. The pilot leaves only when the ship is safely made fast.",
    "Taking the pilot on board is a moment of teamwork: the crew, the tugs and the pilot work together, and every order must be clear and understood by all.",
    "A good pilot knows the port; a good Master knows his ship. Together they bring her safely in."
  ],
  outcomes: [
    { title: "Называть людей и суда при приёме лоцмана", desc: "pilot, pilot boat, tug, mooring boat." },
    { title: "Рассказывать о подъёме лоцмана на борт", desc: "pilot ladder, alongside, lifebuoy, to take on board." },
    { title: "Рассказывать о работе лоцмана на мостике", desc: "to advise, draught, steering gear, berth, to make fast." },
    { title: "Использовать 16 слов урока", desc: "в речи и в пересказе текста." },
    { title: "Отвечать на вопросы по тексту", desc: "True / False и вопросы для обсуждения." }
  ],
  homework: "Пересказ текста «Taking the Pilot on Board» с использованием слов урока.",
  discussion: [
    "Why does a large vessel take a pilot on board?",
    "How does the pilot come to the ship?",
    "What must the crew prepare before the pilot boards?",
    "Who stays in command when the pilot is on the bridge?",
    "When does the pilot leave the ship?"
  ],
  /* Interactive tasks: 36 points total. Grade: 90–100% = 5, 75–89% = 4, 60–74% = 3, <60% = 2.
     Split: True/False 6, Matching 6, Diagram 6, Fill-the-gaps 4, Quiz 4, Logbook cloze 4, Find-the-mistake 3, Listen-and-choose 3. */
  tasks: {
    maxScore: 36,
    trueFalse: [
      { s: "A pilot knows a port, its channels, tides and dangers.", a: true },
      { s: "The pilot comes to the ship by helicopter.", a: false },
      { s: "The pilot ladder must be strong and clean.", a: true },
      { s: "When the pilot is on the bridge, he is in command of the ship.", a: false },
      { s: "The pilot orders the tugs and the mooring boats.", a: true },
      { s: "The pilot leaves before the ship is made fast.", a: false }
    ],
    matching: [
      { word: "pilot", def: "an expert who guides ships in and out of a port" },
      { word: "pilot ladder", def: "the ladder by which the pilot climbs from the boat to the deck" },
      { word: "draught", def: "how deep a ship sits in the water" },
      { word: "tug", def: "a small powerful boat that pushes or pulls a large ship" },
      { word: "berth", def: "the place where a ship is moored in a port" },
      { word: "to make fast", def: "to secure a ship to the quay with lines" }
    ],
    diagram: {
      title: "Приём лоцмана на борт",
      markers: ["pilot boat", "pilot ladder", "alongside", "to advise", "tug", "berth"],
      options: ["pilot boat", "pilot ladder", "alongside", "to advise", "tug", "berth", "tide", "channel"]
    },
    gaps: [
      { parts: ["The pilot comes to the ship by ", ". The boat comes alongside, and the pilot climbs the pilot ladder to the deck."], options: ["pilot boat", "tug", "mooring boat"], answer: "pilot boat" },
      { parts: ["Before the pilot boards, the crew prepares the pilot ladder, the lifebuoy and the ", "."], options: ["lights", "tugs", "charts"], answer: "lights" },
      { parts: ["On the bridge, the pilot and the Master exchange information about the ship: her draught, her speed, and the state of her engines and ", "."], options: ["steering gear", "cargo", "crew"], answer: "steering gear" },
      { parts: ["When the vessel reaches the berth, the pilot guides the mooring, and the tugs push her gently to the ", "."], options: ["quay", "channel", "fairway"], answer: "quay" }
    ],
    quiz: [
      { q: "How does the pilot come to the ship?", options: ["By pilot boat", "By helicopter", "By tug", "By mooring boat"], answer: 0 },
      { q: "What must the crew prepare before the pilot boards?", options: ["The pilot ladder, the lifebuoy and the lights", "The cargo plan", "The engine room", "The cabins"], answer: 0 },
      { q: "Who stays in command when the pilot is on the bridge?", options: ["The Master", "The pilot", "The Chief Officer", "The helmsman"], answer: 0 },
      { q: "When does the pilot leave the ship?", options: ["When the ship is safely made fast", "Before the mooring begins", "When the pilot boat arrives", "After the tugs leave"], answer: 0 }
    ],
    logbook: {
      heading: "06:30 UTC — DECK LOGBOOK ENTRY (M/V NORTHERN STAR)",
      parts: ["Pilot boat alongside at 06:30. Pilot boarded by the ", "{0}", " and was met on deck by the officer of the watch. Pilot advised the Master on the ", "{1}", " and the state of the steering gear. Two tugs made fast fore and aft. Vessel moored at berth 14 at 08:10, pilot left the ship after the vessel was made fast and the ", "{2}", " was completed. Weather: wind north-west 4, ", "{3}", " rising."],
      gaps: [
        { options: ["pilot ladder", "tug", "lifebuoy"], answer: "pilot ladder" },
        { options: ["draught", "tide", "berth"], answer: "draught" },
        { options: ["mooring", "pilotage", "voyage"], answer: "mooring" },
        { options: ["tide", "wind", "fog"], answer: "tide" }
      ]
    },
    findError: [
      { text: "The pilot comes to the ship by mooring boat.", wrong: "mooring", options: ["pilot", "tug", "life"], answer: 0 },
      { text: "A pilot is an expert who knows a port, its channels, tides and cargo.", wrong: "cargo", options: ["dangers", "tugs", "lights"], answer: 0 },
      { text: "Before the pilot boards, the crew prepares the pilot ladder, the lifebuoy and the tugs.", wrong: "tugs", options: ["lights", "charts", "tides"], answer: 0 }
    ]
  },
  /* Site photos: [file, caption] per slot. Same photos as the presentation. */
  photos: {
    hero: ["pilot-boat.jpg", "pilot boat — лоцманский катер"],
    spread: ["pilot-ladder.jpg", "pilot ladder — лоцманский трап"],
    vocabSide: ["tugboat.jpg", "tugboat — буксир"],
    s2: [["pilot-boat.jpg", "pilot boat — лоцманский катер"], ["tugboat.jpg", "tugboat"]],
    s3: [["pilot-ladder.jpg", "pilot ladder"], ["bridge-watch.jpg", "bridge watch"]],
    s4: [["ship-at-sea.jpg", "ship at sea — судно в море"], ["pilot-boat.jpg", "pilot boat"]],
    s5: [["bridge-watch.jpg", "bridge watch — вахта на мостике"], ["mooring.jpg", "mooring"]],
    s6: [["pilot-ladder.jpg", "pilot ladder — лоцманский трап"], ["tugboat.jpg", "tugboat"]]
  },
  pull: "“A good pilot knows the port; a good Master knows his ship.”",
  slideTitles: {
    s2: "pilot and pilot boat — лоцман и катер",
    s3: "on the bridge — на мостике",
    s4: "pilot on board",
    s5: "pilot and master",
    s6: "mooring and teamwork — швартовка"
  },
  /* Remote copies of the same photos (Wikimedia Commons). */
  photoRemote: {
    "bridge-watch.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/17/An_officer_stands_bridge_watch_at_sea._%288434693293%29.jpg/1920px-An_officer_stands_bridge_watch_at_sea._%288434693293%29.jpg",
    "mooring.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1f/Sailors_Participate_In_Line_Handling_Evolution_%288845687%29.jpg/1920px-Sailors_Participate_In_Line_Handling_Evolution_%288845687%29.jpg",
    "pilot-boat.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1e/Pilot_boat_Genesis_in_Fremantle_Harbour%2C_July_2021_01.jpg/1920px-Pilot_boat_Genesis_in_Fremantle_Harbour%2C_July_2021_01.jpg",
    "pilot-ladder.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/40/Pilot_ladder_arrangement_roro.jpg/1920px-Pilot_ladder_arrangement_roro.jpg",
    "ship-at-sea.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5b/Container_ship_Helga_nearing_Greenock_Ocean_Terminal.jpg/1920px-Container_ship_Helga_nearing_Greenock_Ocean_Terminal.jpg",
    "tugboat.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1b/2025-05-24_01_Tugboat%2C_CHARLES_H._CATES_IV_-_MMSI_316005724.jpg/1920px-2025-05-24_01_Tugboat%2C_CHARLES_H._CATES_IV_-_MMSI_316005724.jpg"
  }
};
