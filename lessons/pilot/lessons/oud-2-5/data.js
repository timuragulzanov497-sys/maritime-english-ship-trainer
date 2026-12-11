/* Content for lesson 2.5 — Types of Ships.
   Single source of truth is CONTENT.md. Text, vocabulary, tasks and
   grading scale are copied from it exactly. */
window.ME_DATA = {
  topic: {
    id: "types-of-ships",
    code: "2.5",
    titleEn: "Types of Ships",
    titleRu: "Типы судов",
    course: "ОУД.06 Иностранный язык",
    spec: "26.02.03 Судовождение"
  },
  goals: [
    "Узнать основные типы морских судов.",
    "Освоить 16 новых слов по теме.",
    "Рассказать о размерах судна и его грузе."
  ],
  vocab: [
    { en: "tanker", ru: "танкер", tr: "ТЭН-кэр", def: "A big ship that carries oil in large tanks.", audio: "audio/vocab/01.mp3" },
    { en: "bulk carrier", ru: "балкер, судно для навалочных грузов", tr: "балк КЭ-ри-э", def: "A ship that carries grain or coal without boxes.", audio: "audio/vocab/02.mp3" },
    { en: "container ship", ru: "контейнеровоз", tr: "кэн-ТЭЙ-нэ шип", def: "A ship that carries goods in big metal boxes.", audio: "audio/vocab/03.mp3" },
    { en: "passenger ship", ru: "пассажирское судно", tr: "ПЭС-ин-джэ шип", def: "A ship that carries people across the sea.", audio: "audio/vocab/04.mp3" },
    { en: "tug", ru: "буксир", tr: "таг", def: "A small strong ship that helps big ships in port.", audio: "audio/vocab/05.mp3" },
    { en: "fishing vessel", ru: "рыболовное судно", tr: "ФИ-шин ВЭ-сэл", def: "A ship that catches fish at sea.", audio: "audio/vocab/06.mp3" },
    { en: "gas carrier", ru: "газовоз", tr: "гэс КЭ-ри-э", def: "A big ship that carries gas in tanks.", audio: "audio/vocab/07.mp3" },
    { en: "barge", ru: "баржа", tr: "бардж", def: "A flat boat that carries cargo on rivers.", audio: "audio/vocab/08.mp3" },
    { en: "dry cargo ship", ru: "сухогруз", tr: "драй КАР-гоу шип", def: "A ship that carries dry goods in boxes and bags.", audio: "audio/vocab/09.mp3" },
    { en: "draught", ru: "осадка судна", tr: "драфт", def: "How deep a ship sits in the water.", audio: "audio/vocab/10.mp3" },
    { en: "length", ru: "длина", tr: "лэнс", def: "How long a ship is from end to end.", audio: "audio/vocab/11.mp3" },
    { en: "breadth", ru: "ширина", tr: "брэдс", def: "How wide a ship is from side to side.", audio: "audio/vocab/12.mp3" },
    { en: "cargo", ru: "груз", tr: "КАР-гоу", def: "Goods that a ship carries across the sea.", audio: "audio/vocab/13.mp3" },
    { en: "general-purpose ship", ru: "судно общего назначения", tr: "ДЖЭ-нэ-рэл ПЁ-пэс шип", def: "A ship that carries many kinds of cargo.", audio: "audio/vocab/14.mp3" },
    { en: "special-purpose ship", ru: "судно специального назначения", tr: "СПЭ-шэл ПЁ-пэс шип", def: "A ship that does one special job at sea.", audio: "audio/vocab/15.mp3" },
    { en: "hold", ru: "трюм", tr: "хоулд", def: "A big room inside a ship for cargo.", audio: "audio/vocab/16.mp3" }
  ],
  textAudio: { src: "audio/full-text-helio.mp3" },
  text: [
    "There are many types of ships at sea. Each type has its own work and its own cargo. Some ships carry goods, some carry people, and some help other ships in port and at sea. In a big port, we can see many types of ships.",
    "A tanker carries oil and other liquid cargo in big tanks. A gas carrier carries gas. These ships are often very big, and their crews must follow strict safety rules at all times.",
    "A bulk carrier carries dry cargo without boxes, for example grain, coal or ore. The cargo lies in big holds. A dry cargo ship also carries dry goods, often in boxes and bags.",
    "A container ship carries containers with many kinds of goods. Big cranes in port load and unload the containers quickly. Today container ships carry goods between all the big ports of the world. They are fast ships, and their holds and decks are full of containers of different colours.",
    "Ships are different because their work is different.",
    "A passenger ship carries people. It has cabins, restaurants and decks for walks. Some passenger ships are ferries, and some are big cruise ships for holidays at sea.",
    "A tug is a small but very strong ship. It helps big ships to come into port and to leave the port. A fishing vessel catches fish, and a barge carries cargo on rivers. Some fishing vessels work near the coast, others far out at sea.",
    "Every ship has its length, breadth and draught. The draught shows how deep the ship sits in the water. General-purpose ships carry many kinds of cargo, and special-purpose ships do one special job.",
    "When we know the types of ships, we understand the work of the sea better."
  ],
  outcomes: [
    { title: "Называть типы судов", desc: "tanker, bulk carrier, container ship, passenger ship, tug, fishing vessel." },
    { title: "Называть другие суда", desc: "gas carrier, barge, dry cargo ship." },
    { title: "Рассказывать о размерах судна", desc: "length, breadth, draught, hold, cargo." },
    { title: "Различать суда по назначению", desc: "general-purpose ship, special-purpose ship." },
    { title: "Использовать 16 слов урока", desc: "в речи и в пересказе текста." }
  ],
  homework: "Пересказ текста «Types of Ships» с использованием слов урока.",
  discussion: [
    "What cargo does a tanker carry?",
    "What does a bulk carrier carry in its holds?",
    "Why are container ships important today?",
    "What does a tug do in port?",
    "What do length, breadth and draught show?"
  ],
  /* Interactive tasks: 36 points total. Grade: 90–100% = 5, 75–89% = 4, 60–74% = 3, <60% = 2.
     Split: True/False 6, Matching 6, Diagram 6, Fill-the-gaps 4, Quiz 4, Logbook cloze 4, Find-the-mistake 3, Listen-and-choose 3. */
  tasks: {
    maxScore: 36,
    trueFalse: [
      { s: "A tanker carries oil in big tanks.", a: true },
      { s: "A bulk carrier carries passengers on holiday.", a: false },
      { s: "Container ships carry goods between big ports.", a: true },
      { s: "A tug is a small but very strong ship.", a: true },
      { s: "A fishing vessel helps big ships in port.", a: false },
      { s: "The draught shows how deep the ship sits in the water.", a: true }
    ],
    matching: [
      { word: "tanker", def: "a ship that carries oil and liquid cargo in tanks" },
      { word: "bulk carrier", def: "a ship that carries grain, coal or ore in big holds" },
      { word: "container ship", def: "a ship that carries goods in big metal boxes" },
      { word: "tug", def: "a small strong ship that helps big ships in port" },
      { word: "draught", def: "how deep a ship sits in the water" },
      { word: "barge", def: "a flat ship that carries cargo on rivers" }
    ],
    diagram: {
      title: "Типы судов",
      markers: ["tanker", "bulk carrier", "container ship", "passenger ship", "tug", "fishing vessel"],
      options: ["tanker", "bulk carrier", "container ship", "passenger ship", "tug", "fishing vessel", "lifeboat", "anchor"]
    },
    gaps: [
      { parts: ["A tanker carries oil and other liquid cargo in big ", "."], options: ["tanks", "cabins", "holds"], answer: "tanks" },
      { parts: ["A bulk carrier carries dry cargo without boxes, for example grain, coal or ", "."], options: ["ore", "oil", "gas"], answer: "ore" },
      { parts: ["Big cranes in port load and unload the ", " quickly."], options: ["containers", "passengers", "fish"], answer: "containers" },
      { parts: ["A tug helps big ships to come into ", " and to leave the port."], options: ["port", "school", "town"], answer: "port" }
    ],
    quiz: [
      { q: "What does a tanker carry?", options: ["Oil and liquid cargo", "Passengers", "Fish", "Containers only"], answer: 0 },
      { q: "Where does the cargo of a bulk carrier lie?", options: ["In big holds", "In cabins", "On the bridge", "In tanks"], answer: 0 },
      { q: "What ship carries people on holiday?", options: ["A cruise ship", "A tug", "A barge", "A gas carrier"], answer: 0 },
      { q: "What does the draught show?", options: ["How deep the ship sits in the water", "The length of the ship", "The name of the ship", "The speed of the ship"], answer: 0 }
    ],
    logbook: {
      heading: "08:00 UTC — PORT LOG ENTRY (M/V NORTHERN STAR)",
      parts: ["Many ships were in port this morning. A ", "{0}", " with oil stood at the oil terminal, and a container ship was under the big cranes. A small ", "{1}", " helped a bulk carrier to leave the port. Our ship's ", "{2}", " is 120 metres, and her ", "{3}", " is 6 metres."],
      gaps: [
        { options: ["tanker", "tug", "barge"], answer: "tanker" },
        { options: ["tug", "tanker", "ferry"], answer: "tug" },
        { options: ["length", "breadth", "draught"], answer: "length" },
        { options: ["draught", "length", "breadth"], answer: "draught" }
      ]
    },
    findError: [
      { text: "A tanker carries passengers in big tanks.", wrong: "passengers", options: ["oil", "grain", "fish"], answer: 0 },
      { text: "A passenger ship carries people and has cabins, restaurants and holds for walks.", wrong: "holds", options: ["decks", "tanks", "cranes"], answer: 0 },
      { text: "A tug is a big but very weak ship.", wrong: "weak", options: ["strong", "small", "fast"], answer: 0 }
    ]
  },
  /* Site photos: [file, caption] per slot. Same photos as the presentation. */
  photos: {
    hero: ["oud25-container.jpg", "container ship — контейнеровоз"],
    spread: ["oud25-tanker.jpg", "oil tanker — нефтяной танкер"],
    vocabSide: ["oud25-passenger.jpg", "passenger ship — пассажирское судно"],
    s2: [["oud25-tanker.jpg", "oil tanker — нефтяной танкер"], ["oud25-bulk-carrier.jpg", "bulk carrier — балкер"]],
    s3: [["oud25-container.jpg", "container ship — контейнеровоз"], ["oud25-passenger.jpg", "passenger ship — пассажирское судно"]],
    s4: [["oud25-bulk-carrier.jpg", "bulk carrier — балкер"], ["oud25-container.jpg", "container ship — контейнеровоз"]],
    s5: [["oud25-passenger.jpg", "passenger ship — пассажирское судно"], ["oud25-tug.jpg", "tug — буксир"]],
    s6: [["oud25-tug.jpg", "tug — буксир"], ["oud25-fishing.jpg", "fishing vessels — рыболовные суда"]]
  },
  pull: "“Ships are different because their work is different.”",
  slideTitles: {
    s2: "cargo ships — грузовые суда",
    s3: "passenger ships and tugs — пассажирские суда и буксиры",
    s4: "tankers and bulk carriers",
    s5: "container ships",
    s6: "passenger ships, tugs and size — пассажирские суда, буксиры и размеры"
  },
  /* Remote copies of the same photos (Wikimedia Commons). */
  photoRemote: {
    "oud25-bulk-carrier.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/15/2024-09-11_HAPPINESS_BULKER_-_IMO_9919515_%E2%80%93_Port_Angeles_WA_USA.jpg/1920px-2024-09-11_HAPPINESS_BULKER_-_IMO_9919515_%E2%80%93_Port_Angeles_WA_USA.jpg",
    "oud25-container.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/62/MSC_HARMONY_III_%28container_ship%2C_2006%29_in_Port_Koper_%28SIKOP%2C_2024%29.jpg/1920px-MSC_HARMONY_III_%28container_ship%2C_2006%29_in_Port_Koper_%28SIKOP%2C_2024%29.jpg",
    "oud25-fishing.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d6/Two_trawlers_in_S%C3%A8te.jpg/1920px-Two_trawlers_in_S%C3%A8te.jpg",
    "oud25-passenger.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/81/Cruise_ship_in_the_Port_of_Nagasaki%2C_20240814_0829_3199.jpg/1920px-Cruise_ship_in_the_Port_of_Nagasaki%2C_20240814_0829_3199.jpg",
    "oud25-tanker.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/88/Oil_Tanker_in_North_Sea_3928.jpg/1920px-Oil_Tanker_in_North_Sea_3928.jpg",
    "oud25-tug.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4a/Tugboat_Svitzer_Redhead_in_Fremantle_Harbour%2C_July_2023_01.jpg/1920px-Tugboat_Svitzer_Redhead_in_Fremantle_Harbour%2C_July_2023_01.jpg"
  }
};
