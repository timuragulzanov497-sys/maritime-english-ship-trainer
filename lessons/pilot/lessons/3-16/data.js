/* Content for lesson 3.16 — Standard Marine Communication Phrases (SMCP).
   Single source of truth is CONTENT.md. Text, vocabulary, tasks and
   grading scale are copied from it exactly. */
window.ME_DATA = {
  topic: {
    id: "smcp",
    code: "3.16",
    titleEn: "Standard Marine Communication Phrases (SMCP)",
    titleRu: "Стандартный морской навигационный словарь-разговорник",
    course: "СГ.02 Иностранный язык в профессиональной деятельности",
    spec: "26.02.03 Судовождение"
  },
  goals: [
    "Узнать стандартные фразы SMCP для радиосвязи.",
    "Освоить 16 новых слов по теме.",
    "Рассказать, как вести переговоры по УКВ."
  ],
  vocab: [
    { en: "SMCP", ru: "стандартный морской разговорник", tr: "ЭС-ЭМ-СИ-ПИ", def: "Standard phrases for clear radio communication at sea.", audio: "audio/vocab/01.mp3" },
    { en: "VHF radio", ru: "УКВ-радиостанция", tr: "ВИ-ЭЙЧ-ЭФ РЭЙ-ди-оу", def: "A radio for voice communication between ships.", audio: "audio/vocab/02.mp3" },
    { en: "message", ru: "сообщение", tr: "МЭ-сидж", def: "Words sent to another ship or station.", audio: "audio/vocab/03.mp3" },
    { en: "to require", ru: "требовать, нуждаться", tr: "ту ри-КВАЙ-эр", def: "To need something or ask for it.", audio: "audio/vocab/04.mp3" },
    { en: "tug", ru: "буксир", tr: "таг", def: "A small strong ship that helps big ships.", audio: "audio/vocab/05.mp3" },
    { en: "ETA", ru: "расчётное время прибытия", tr: "И-ТИ-ЭЙ", def: "The time when a ship will arrive.", audio: "audio/vocab/06.mp3" },
    { en: "to keep clear", ru: "держаться в стороне", tr: "ту кип клиэр", def: "To stay away from another ship.", audio: "audio/vocab/07.mp3" },
    { en: "to drag anchor", ru: "тащить якорь, дрейфовать на якоре", tr: "ту дрэг ЭН-кэр", def: "When the anchor no longer holds the ship.", audio: "audio/vocab/08.mp3" },
    { en: "aground", ru: "на мели", tr: "э-ГРАУНД", def: "When a ship touches the sea bottom.", audio: "audio/vocab/09.mp3" },
    { en: "assistance", ru: "помощь", tr: "э-СИС-тэнс", def: "Help given to a ship in trouble.", audio: "audio/vocab/10.mp3" },
    { en: "advice", ru: "совет, информация", tr: "эд-ВАЙС", def: "Information that helps the other ship decide.", audio: "audio/vocab/11.mp3" },
    { en: "instruction", ru: "указание, инструкция", tr: "ин-СТРАК-шэн", def: "A clear order that tells what to do.", audio: "audio/vocab/12.mp3" },
    { en: "warning", ru: "предупреждение", tr: "УОР-нинг", def: "Words that point to danger ahead.", audio: "audio/vocab/13.mp3" },
    { en: "distress", ru: "бедствие", tr: "ди-СТРЭС", def: "Great danger that needs urgent help.", audio: "audio/vocab/14.mp3" },
    { en: "channel 16", ru: "16-й канал (аварийный)", tr: "ЧЭ-нэл сикс-ТИН", def: "The radio channel for distress and calling.", audio: "audio/vocab/15.mp3" },
    { en: "logbook", ru: "судовой журнал", tr: "ЛОГ-бук", def: "A book where the officer writes important events.", audio: "audio/vocab/16.mp3" }
  ],
  textAudio: { src: "audio/full-text-helio.mp3" },
  text: [
    "At sea, clear communication saves lives. Ships, ports and coast stations use Standard Marine Communication Phrases, known as SMCP, so every message is understood the same way by seafarers of every nationality.",
    "SMCP was developed by the International Maritime Organization. It gives short, standard phrases for ship-to-ship and ship-to-shore communication, used on VHF radio, the main means of voice communication at sea.",
    "Every SMCP message begins with a clear call. The caller says the name of the station, then his own name and position: “MV Aurora, this is MV Polaris. My position is two miles south of the fairway buoy. Over.”",
    "Some phrases are used in everyday navigation. “What is your ETA?” asks when a ship will arrive. “I require a tug” asks for help with berthing, and “Keep clear of me” warns a vessel to stay away.",
    "Other phrases are used in emergencies. “I am dragging my anchor” means the anchor no longer holds the ship. “I am aground” means the ship has touched the bottom, and “I require assistance” calls for help.",
    "SMCP also has standard words for the message itself. “Advice” gives information, “Instruction” tells the other ship what to do, and “Warning” points to danger. “Over” ends a message, “Out” ends the conversation.",
    "To avoid mistakes, numbers are spoken digit by digit, and important words are repeated. A receiver answers “Received” or asks “Say again, please” if the message is not clear.",
    "On the bridge, the officer of the watch keeps a listening watch on VHF channel 16, the international distress and calling channel. He writes important messages in the logbook and reports to the Master.",
    "Good SMCP practice is part of good seamanship. Short, standard phrases leave no room for misunderstanding, and clear words on the radio keep ships, crews and cargo safe."
  ],
  outcomes: [
    { title: "Называть фразы SMCP", desc: "“I require a tug”, “What is your ETA?”, “Keep clear of me”, “I am dragging my anchor”." },
    { title: "Рассказывать о радиосвязи", desc: "VHF radio, channel 16, message, logbook." },
    { title: "Объяснять слова сообщения", desc: "advice, instruction, warning, distress." },
    { title: "Использовать 16 слов урока", desc: "в речи, в пересказе текста и в ответах на вопросы." },
    { title: "Отвечать на вопросы по тексту", desc: "True / False и вопросы для обсуждения." }
  ],
  homework: "Пересказ текста «Standard Marine Communication Phrases (SMCP)» с использованием слов урока.",
  discussion: [
    "Why do ships of all nationalities use SMCP?",
    "What is VHF channel 16 used for?",
    "Which SMCP phrases are used in everyday navigation?",
    "What does “I am dragging my anchor” mean?",
    "Why are numbers spoken digit by digit on the radio?"
  ],
  /* Interactive tasks: 36 points total. Grade: 90–100% = 5, 75–89% = 4, 60–74% = 3, <60% = 2.
     Split: True/False 6, Matching 6, Diagram 6, Fill-the-gaps 4, Quiz 4, Logbook cloze 4, Find-the-mistake 3, Listen-and-choose 3. */
  tasks: {
    maxScore: 36,
    trueFalse: [
      { s: "SMCP is used so that every message is understood the same way by seafarers of every nationality.", a: true },
      { s: "SMCP was developed by the International Maritime Organization.", a: true },
      { s: "VHF channel 16 is used only for routine navigation.", a: false },
      { s: "“I require a tug” asks for help with berthing.", a: true },
      { s: "“I am aground” means the anchor no longer holds the ship.", a: false },
      { s: "The word “Out” ends a message, and “Over” ends the conversation.", a: false }
    ],
    matching: [
      { word: "VHF radio", def: "the main means of voice communication at sea" },
      { word: "ETA", def: "the time when a ship is expected to arrive" },
      { word: "tug", def: "a small powerful vessel that helps large ships in port" },
      { word: "distress", def: "great danger that needs urgent help" },
      { word: "warning", def: "a message that points to a danger" },
      { word: "logbook", def: "the book in which the officer records events on the ship" }
    ],
    diagram: {
      title: "Разговор по УКВ",
      markers: ["VHF radio", "message", "tug", "ETA", "anchor", "distress"],
      options: ["VHF radio", "message", "tug", "ETA", "anchor", "distress", "channel 16", "logbook"]
    },
    gaps: [
      { parts: ["Every SMCP message begins with a clear ", ". The caller says the name of the station, then his own name and position."], options: ["call", "warning", "tug"], answer: "call" },
      { parts: ["“What is your ETA?” asks when a ship will ", "."], options: ["arrive", "anchor", "require"], answer: "arrive" },
      { parts: ["“I am dragging my anchor” means the anchor no longer ", " the ship."], options: ["holds", "warns", "calls"], answer: "holds" },
      { parts: ["A receiver answers “Received” or asks “Say again, please” if the message is not ", "."], options: ["clear", "short", "loud"], answer: "clear" }
    ],
    quiz: [
      { q: "Who developed SMCP?", options: ["The International Maritime Organization", "The harbour master", "The shipping company", "The coast guard"], answer: 0 },
      { q: "What does “I require a tug” mean?", options: ["The ship needs a tug for berthing", "The ship is aground", "The ship is in distress", "The ship needs fuel"], answer: 0 },
      { q: "Which word ends a message in SMCP?", options: ["Over", "Out", "Received", "Warning"], answer: 0 },
      { q: "What does the officer of the watch do on VHF channel 16?", options: ["He keeps a listening watch", "He sends cargo documents", "He talks to the agent", "He orders fuel"], answer: 0 }
    ],
    logbook: {
      heading: "21:30 UTC — BRIDGE LOGBOOK ENTRY (M/V POLARIS)",
      parts: ["At 21:30 the officer of the watch received a ", "{0}", " on VHF channel 16 from MV Aurora. The caller said: “What is your ETA?” The officer answered that the ETA was 06:00. At 22:00 MV Aurora called again: “I require a ", "{1}", "” for berthing at dawn. The tug was ordered through the port. At 23:15 the anchor watch reported: “I am dragging my ", "{2}", "”. The Master was called to the bridge at once. The officer wrote all messages in the ", "{3}", " and reported them to the Master."],
      gaps: [
        { options: ["message", "tug", "warning"], answer: "message" },
        { options: ["tug", "anchor", "channel"], answer: "tug" },
        { options: ["anchor", "tug", "message"], answer: "anchor" },
        { options: ["logbook", "VHF radio", "channel"], answer: "logbook" }
      ]
    },
    findError: [
      { text: "Every SMCP message begins with a clear warning. The caller says the name of the station, then his own name and position.", wrong: "warning", options: ["call", "tug", "message"], answer: 0 },
      { text: "“I am dragging my anchor” means the anchor no longer warns the ship.", wrong: "warns", options: ["holds", "calls", "requires"], answer: 0 },
      { text: "The word “Out” ends a message, and “Over” ends the conversation.", wrong: "Out", options: ["Over", "Warning", "Received"], answer: 0 }
    ]
  },
  /* Site photos: [file, caption] per slot. Same photos as the presentation. */
  photos: {
    hero: ["bridge-watch.jpg", "bridge watch — вахта на мостике"],
    spread: ["tugboat.jpg", "tugboat — буксир"],
    vocabSide: ["bridge.jpg", "bridge — ходовой мостик"],
    s2: [["ship-at-sea.jpg", "ship at sea — судно в море"], ["tugboat.jpg", "tugboat — буксир"]],
    s3: [["bridge-watch.jpg", "bridge watch"], ["mooring.jpg", "mooring — швартовка"]],
    s4: [["tugboat.jpg", "tugboat — буксир"], ["bridge.jpg", "bridge — ходовой мостик"]],
    s5: [["bridge-watch.jpg", "bridge watch — вахта на мостике"], ["ship-at-sea.jpg", "ship at sea — судно в море"]],
    s6: [["bulk-carrier.jpg", "bulk carrier — балкер"], ["mooring.jpg", "mooring — швартовка"]]
  },
  pull: "“At sea, clear communication saves lives.”",
  slideTitles: {
    s2: "smcp phrases — фразы smcp",
    s3: "radio words — слова радиосвязи",
    s4: "smcp and vhf radio",
    s5: "emergencies and message words",
    s6: "listening watch — дежурство на укв"
  },
  /* Remote copies of the same photos (Wikimedia Commons). */
  photoRemote: {
    "bridge-watch.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/17/An_officer_stands_bridge_watch_at_sea._%288434693293%29.jpg/1920px-An_officer_stands_bridge_watch_at_sea._%288434693293%29.jpg",
    "tugboat.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1b/2025-05-24_01_Tugboat%2C_CHARLES_H._CATES_IV_-_MMSI_316005724.jpg/1920px-2025-05-24_01_Tugboat%2C_CHARLES_H._CATES_IV_-_MMSI_316005724.jpg",
    "bridge.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d2/2026-11-22_Navigation_bridge_of_Gil_Eannes_1.jpg/1920px-2026-11-22_Navigation_bridge_of_Gil_Eannes_1.jpg",
    "ship-at-sea.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5b/Container_ship_Helga_nearing_Greenock_Ocean_Terminal.jpg/1920px-Container_ship_Helga_nearing_Greenock_Ocean_Terminal.jpg",
    "mooring.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1f/Sailors_Participate_In_Line_Handling_Evolution_%288845687%29.jpg/1920px-Sailors_Participate_In_Line_Handling_Evolution_%288845687%29.jpg",
    "bulk-carrier.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/15/2024-09-11_HAPPINESS_BULKER_-_IMO_9919515_%E2%80%93_Port_Angeles_WA_USA.jpg/1920px-2024-09-11_HAPPINESS_BULKER_-_IMO_9919515_%E2%80%93_Port_Angeles_WA_USA.jpg"
  }
};
