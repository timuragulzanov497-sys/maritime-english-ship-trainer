/* Content for lesson 1.9 — People and Nature.
   Single source of truth is CONTENT.md. Text, vocabulary, tasks and
   grading scale are copied from it exactly. */
window.ME_DATA = {
  topic: {
    id: "people-and-nature",
    code: "1.9",
    titleEn: "People and Nature",
    titleRu: "Человек и природа",
    course: "ОУД.06 Иностранный язык",
    spec: "26.02.03 Судовождение"
  },
  goals: [
    "Узнать, как человек влияет на природу.",
    "Освоить 16 новых слов по теме.",
    "Рассказать о защите окружающей среды."
  ],
  vocab: [
    { en: "nature", ru: "природа", tr: "НЭЙ-чэ", def: "The world of plants, animals, water and air.", audio: "audio/vocab/01.mp3" },
    { en: "environment", ru: "окружающая среда", tr: "ин-ВАЙ-рэн-мэнт", def: "The air, water, land and nature around us.", audio: "audio/vocab/02.mp3" },
    { en: "ecology", ru: "экология", tr: "и-КО-лэ-джи", def: "The science of people, animals, plants and nature.", audio: "audio/vocab/03.mp3" },
    { en: "protection", ru: "защита, охрана", tr: "прэ-ТЭК-шэн", def: "Keeping something safe from danger and harm.", audio: "audio/vocab/04.mp3" },
    { en: "to protect", ru: "защищать, охранять", tr: "ту прэ-ТЭКТ", def: "To keep something safe from danger.", audio: "audio/vocab/05.mp3" },
    { en: "pollution", ru: "загрязнение", tr: "пэ-ЛУ-шэн", def: "Dirty air, water or land made by people.", audio: "audio/vocab/06.mp3" },
    { en: "air", ru: "воздух", tr: "эа", def: "The gas around us that we breathe.", audio: "audio/vocab/07.mp3" },
    { en: "forest", ru: "лес", tr: "ФО-рист", def: "A large area with many trees and plants.", audio: "audio/vocab/08.mp3" },
    { en: "animals", ru: "животные", tr: "Э-ни-мэлз", def: "Living things that are not people or plants.", audio: "audio/vocab/09.mp3" },
    { en: "energy", ru: "энергия", tr: "Э-нё-джи", def: "Power for light, heat, machines and transport.", audio: "audio/vocab/10.mp3" },
    { en: "to save", ru: "экономить; спасать", tr: "ту сэйв", def: "To use less of something and keep it safe.", audio: "audio/vocab/11.mp3" },
    { en: "waste", ru: "отходы, мусор", tr: "уэйст", def: "Things that people throw away.", audio: "audio/vocab/12.mp3" },
    { en: "plastic", ru: "пластик", tr: "ПЛЭ-стик", def: "A light material used for bottles and bags.", audio: "audio/vocab/13.mp3" },
    { en: "human", ru: "человек; человеческий", tr: "ХЬЮ-мэн", def: "A person, or something about people.", audio: "audio/vocab/14.mp3" },
    { en: "natural resources", ru: "природные ресурсы", tr: "НЭ-чэ-рэл ри-СО-сиз", def: "Oil, gas, metals and timber from nature.", audio: "audio/vocab/15.mp3" },
    { en: "river", ru: "река", tr: "РИ-вэ", def: "A long line of water flowing across the land.", audio: "audio/vocab/16.mp3" }
  ],
  textAudio: { src: "audio/full-text-helio.mp3" },
  text: [
    "Nature gives people air, water, food and energy. Forests, rivers, seas and fields are our home. But human activity often harms nature, and today ecology is a very important science for everyone.",
    "Pollution is a serious problem. Factories and cars pollute the air, and waste and plastic get into rivers and seas. Dirty water and dirty air are dangerous for people, animals and plants.",
    "Many animals are in danger today. When people cut forests and pollute rivers, animals lose their home and food. Some kinds of animals can disappear forever if we do not protect them.",
    "People use many natural resources: oil, gas, coal, timber and water. These resources are not endless. We must save energy and water at home, at college and at work every day.",
    "To protect nature is to protect our own future and health.",
    "Every person can help the environment. Do not throw waste in the street or in the forest. Use a bag many times, take plastic bottles for recycling, and plant trees near your home.",
    "Clean energy from the sun, wind and water helps nature. Scientists work on new technologies that pollute less. Cities plant parks, clean rivers and teach children to love and respect nature.",
    "Near Astrakhan, the Volga delta is a home for birds, fish and lotus flowers. People must keep this rich nature clean, because the river and the Caspian Sea give life to our region.",
    "People and nature must live together in harmony. If we protect the environment today, our children will breathe clean air and drink clean water tomorrow. Small good actions by many people can save forests, rivers, animals and the whole planet for our children and grandchildren in the future every day."
  ],
  outcomes: [
    { title: "Рассказывать о природе и экологии", desc: "nature, environment, ecology, human." },
    { title: "Называть проблемы природы", desc: "pollution, waste, plastic, air." },
    { title: "Рассказывать о защите природы", desc: "protection, to protect, to save, energy." },
    { title: "Использовать 16 слов урока", desc: "в речи и в пересказе текста." },
    { title: "Отвечать на вопросы по тексту", desc: "True / False и вопросы для обсуждения." }
  ],
  homework: "Пересказ текста «People and Nature» с использованием слов урока.",
  discussion: [
    "What does nature give people?",
    "Why is pollution dangerous?",
    "Why are many animals in danger?",
    "How can you save energy and water?",
    "How can students protect nature near Astrakhan?"
  ],
  /* Interactive tasks: 36 points total. Grade: 90–100% = 5, 75–89% = 4, 60–74% = 3, <60% = 2.
     Split: True/False 6, Matching 6, Diagram 6, Fill-the-gaps 4, Quiz 4, Logbook cloze 4, Find-the-mistake 3, Listen-and-choose 3. */
  tasks: {
    maxScore: 36,
    trueFalse: [
      { s: "Nature gives people air, water, food and energy.", a: true },
      { s: "Plastic in rivers is good for fish.", a: false },
      { s: "Many animals are in danger today.", a: true },
      { s: "Natural resources are endless.", a: false },
      { s: "Clean energy comes from the sun, wind and water.", a: true },
      { s: "The Volga delta is a home for birds and fish.", a: true }
    ],
    matching: [
      { word: "environment", def: "the air, water, land and nature around us" },
      { word: "ecology", def: "the science of people, animals, plants and nature" },
      { word: "pollution", def: "dirty air, water or land made by people" },
      { word: "to protect", def: "to keep something safe from danger" },
      { word: "waste", def: "things that people throw away" },
      { word: "energy", def: "power for light, heat, machines and transport" }
    ],
    diagram: {
      title: "Человек и природа",
      markers: ["nature", "river", "forest", "air", "animals", "protection"],
      options: ["nature", "river", "forest", "air", "animals", "protection", "plastic", "waste"]
    },
    gaps: [
      { parts: ["Factories and cars pollute the ", ", and waste gets into rivers."], options: ["air", "forest", "energy"], answer: "air" },
      { parts: ["When people cut forests, animals lose their ", " and food."], options: ["home", "energy", "plastic"], answer: "home" },
      { parts: ["We must save ", " and water at home and at college."], options: ["energy", "waste", "pollution"], answer: "energy" },
      { parts: ["Clean energy comes from the sun, ", " and water."], options: ["wind", "plastic", "waste"], answer: "wind" }
    ],
    quiz: [
      { q: "What does nature give people?", options: ["Air, water, food and energy", "Only plastic", "Only cars", "Nothing"], answer: 0 },
      { q: "What pollutes the air?", options: ["Trees", "Factories and cars", "Rivers", "Birds"], answer: 1 },
      { q: "Why are animals in danger?", options: ["They lose their home and food", "They sleep too much", "They like plastic", "They live in cities"], answer: 0 },
      { q: "What can every person do?", options: ["Throw waste in the forest", "Plant trees and recycle plastic", "Pollute rivers", "Cut all forests"], answer: 1 }
    ],
    logbook: {
      heading: "SUNDAY — MY NATURE DIARY",
      parts: ["Today we cleaned the bank of the ", "{0}", " with our group. We collected plastic and other ", "{1}", " in big bags. Then we planted young ", "{2}", " near the college. Clean ", "{3}", " and clean water are important for everyone."],
      gaps: [
        { options: ["river", "forest road", "city"], answer: "river" },
        { options: ["waste", "energy", "air"], answer: "waste" },
        { options: ["trees", "flowers only", "stones"], answer: "trees" },
        { options: ["air", "plastic", "pollution"], answer: "air" }
      ]
    },
    findError: [
      { text: "Factories and cars protect the air, and waste gets into rivers.", wrong: "protect", options: ["pollute", "clean", "save"], answer: 0 },
      { text: "Natural resources are endless, so we need not save energy.", wrong: "endless", options: ["limited", "clean", "rich"], answer: 0 },
      { text: "Do throw waste in the street or in the forest.", wrong: "Do", options: ["Never", "Always", "Often"], answer: 0 }
    ]
  },
  /* Site photos: [file, caption] per slot. Same photos as the presentation. */
  photos: {
    hero: ["oud19-forest.jpg", "sunlight in the forest — солнечный свет в лесу"],
    spread: ["oud19-river.jpg", "river valley — долина реки"],
    vocabSide: ["oud19-deer.jpg", "red deer — благородный олень"],
    s2: [["oud19-forest.jpg", "sunlight in the forest — солнечный свет в лесу"], ["oud19-deer.jpg", "red deer"]],
    s3: [["oud19-river.jpg", "river valley"], ["oud19-wetland.jpg", "wetland reserve — водно-болотный заповедник"]],
    s4: [["oud19-forest.jpg", "sunlight in the forest — солнечный свет в лесу"], ["oud19-river.jpg", "river valley"]],
    s5: [["oud19-cleanup.jpg", "beach cleanup — уборка пляжа"], ["oud19-deer.jpg", "red deer"]],
    s6: [["oud19-planting.jpg", "planting trees — посадка деревьев"], ["oud19-wetland.jpg", "wetland reserve"]]
  },
  pull: "“To protect nature is to protect our own future and health.”",
  slideTitles: {
    s2: "people and nature — человек и природа",
    s3: "pollution and animals — загрязнение и животные",
    s4: "nature gives us life",
    s5: "problems of ecology",
    s6: "help the environment — помоги окружающей среде"
  },
  /* Remote copies of the same photos (Wikimedia Commons). */
  photoRemote: {
    "oud19-cleanup.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5b/Beach-cleanup-reusable-bags-no-plastic-bags-by-ocean-blue-project.jpg/1920px-Beach-cleanup-reusable-bags-no-plastic-bags-by-ocean-blue-project.jpg",
    "oud19-deer.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/66/014_Wild_Red_Deer_Switzerland_Photo_by_Giles_Laurent.jpg/1920px-014_Wild_Red_Deer_Switzerland_Photo_by_Giles_Laurent.jpg",
    "oud19-forest.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9a/Sunlight_in_the_forest.jpg/1920px-Sunlight_in_the_forest.jpg",
    "oud19-planting.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/28/DUSAFO_planting_trees.jpg/1920px-DUSAFO_planting_trees.jpg",
    "oud19-river.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b0/Valley_of_Tasman_River_NZ_12.jpg/1920px-Valley_of_Tasman_River_NZ_12.jpg",
    "oud19-wetland.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b8/Marfield_Wetland_nature_reserve%2C_Masham._02.jpg/1920px-Marfield_Wetland_nature_reserve%2C_Masham._02.jpg"
  }
};
