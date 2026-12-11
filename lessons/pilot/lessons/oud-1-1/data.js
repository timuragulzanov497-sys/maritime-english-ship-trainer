/* Content for lesson 1.1 — Family Life. Appearance and Character.
   Single source of truth is CONTENT.md. Text, vocabulary, tasks and
   grading scale are copied from it exactly. */
window.ME_DATA = {
  topic: {
    id: "family-life",
    code: "1.1",
    titleEn: "Family Life. Appearance and Character",
    titleRu: "Повседневная жизнь семьи. Внешность и характер членов семьи",
    course: "ОУД.06 Иностранный язык",
    spec: "26.02.03 Судовождение"
  },
  goals: [
    "Рассказать о своей семье и её повседневной жизни.",
    "Освоить 16 новых слов по теме.",
    "Описать внешность и характер членов семьи."
  ],
  vocab: [
    { en: "parents", ru: "родители", tr: "ПЭА-рэнтс", def: "A father and a mother of a child.", audio: "audio/vocab/01.mp3" },
    { en: "mother", ru: "мать, мама", tr: "МА-зэр", def: "A woman who is the parent of a child.", audio: "audio/vocab/02.mp3" },
    { en: "father", ru: "отец, папа", tr: "ФА-зэр", def: "A man who is the parent of a child.", audio: "audio/vocab/03.mp3" },
    { en: "sister", ru: "сестра", tr: "СИС-тэр", def: "A girl or woman with the same parents as you.", audio: "audio/vocab/04.mp3" },
    { en: "brother", ru: "брат", tr: "БРА-зэр", def: "A boy or man with the same parents as you.", audio: "audio/vocab/05.mp3" },
    { en: "grandmother", ru: "бабушка", tr: "ГРЭНД-ма-зэр", def: "The mother of your father or your mother.", audio: "audio/vocab/06.mp3" },
    { en: "grandfather", ru: "дедушка", tr: "ГРЭНД-фа-зэр", def: "The father of your father or your mother.", audio: "audio/vocab/07.mp3" },
    { en: "nephew", ru: "племянник", tr: "НЭФь-ю", def: "The son of your brother or your sister.", audio: "audio/vocab/08.mp3" },
    { en: "tall", ru: "высокий", tr: "тол", def: "A person who is high and not short.", audio: "audio/vocab/09.mp3" },
    { en: "slim", ru: "стройный", tr: "слим", def: "A person who is thin in a good way.", audio: "audio/vocab/10.mp3" },
    { en: "appearance", ru: "внешность", tr: "э-ПИЭ-рэнс", def: "The way a person looks from outside.", audio: "audio/vocab/11.mp3" },
    { en: "character", ru: "характер", tr: "КЭ-рик-тэр", def: "The qualities that make a person special.", audio: "audio/vocab/12.mp3" },
    { en: "confident", ru: "уверенный в себе", tr: "КОН-фи-дэнт", def: "A person who believes in himself and acts calmly.", audio: "audio/vocab/13.mp3" },
    { en: "shy", ru: "застенчивый", tr: "шай", def: "A person who feels nervous with other people.", audio: "audio/vocab/14.mp3" },
    { en: "kind", ru: "добрый", tr: "кайнд", def: "A person who is good and helps other people.", audio: "audio/vocab/15.mp3" },
    { en: "strict", ru: "строгий", tr: "стрикт", def: "A person who wants rules to be followed.", audio: "audio/vocab/16.mp3" }
  ],
  textAudio: { src: "audio/full-text-helio.mp3" },
  text: [
    "My name is Alex, and I live in Astrakhan with my family. There are five people in our family: my parents, my elder sister, my younger brother and me. We live in a small flat.",
    "My mother Anna is a teacher at a school. She is slim, with dark hair and kind brown eyes. She gets up early, cooks breakfast and helps my brother with his lessons.",
    "My father Igor is a cook in a cafe. He is tall and strong, with short grey hair. He works in the evening, so in the morning he often takes my brother to school and buys food.",
    "My sister Maria is nineteen. She studies at college and wants to be a doctor. In appearance she looks like our mother, but her character is different: she is confident, speaks with people, and never gives up.",
    "My brother Dima is twelve. He is a little shy with strangers, but at home he talks a lot and tells stories. He loves football, and on Sundays we play together in the yard.",
    "Our grandmother and grandfather live in a village. Grandmother is kind and patient, and grandfather is strict but fair. They keep a garden and often give us vegetables and fruit.",
    "On Sundays the whole family meets at our flat. My aunt comes with her son, my nephew Tim, who is six. We cook dinner together, drink tea, and talk about work, school and plans.",
    "Every family has its traditions. In our family we always celebrate birthdays together and help each other with work. My parents say a family is strong when people listen to each other.",
    "I am proud of my family. We are different in appearance and character, but we love and support each other every day."
  ],
  outcomes: [
    { title: "Называть членов семьи", desc: "parents, mother, father, sister, brother, grandmother, grandfather, nephew." },
    { title: "Описывать внешность человека", desc: "appearance, tall, slim, dark hair, brown eyes." },
    { title: "Описывать характер человека", desc: "character, confident, shy, kind, strict." },
    { title: "Использовать 16 слов урока", desc: "в речи и в пересказе текста." },
    { title: "Отвечать на вопросы по тексту", desc: "True / False и вопросы для обсуждения." }
  ],
  homework: "Пересказ текста «Family Life. Appearance and Character» с использованием слов урока.",
  discussion: [
    "How many people are there in Alex's family?",
    "What does Alex's mother do, and what does she look like?",
    "How is Maria's character different from her mother's?",
    "Where do the grandmother and grandfather live?",
    "What tradition does Alex's family have?"
  ],
  /* Interactive tasks: 36 points total. Grade: 90–100% = 5, 75–89% = 4, 60–74% = 3, <60% = 2.
     Split: True/False 6, Matching 6, Diagram 6, Fill-the-gaps 4, Quiz 4, Logbook cloze 4, Find-the-mistake 3, Listen-and-choose 3. */
  tasks: {
    maxScore: 36,
    trueFalse: [
      { s: "There are five people in Alex's family.", a: true },
      { s: "Alex's mother is a cook in a cafe.", a: false },
      { s: "Maria wants to be a doctor.", a: true },
      { s: "Dima is confident with strangers.", a: false },
      { s: "The grandmother and grandfather live in a village.", a: true },
      { s: "Tim is Alex's nephew.", a: true }
    ],
    matching: [
      { word: "parents", def: "a mother and a father" },
      { word: "nephew", def: "the son of your brother or sister" },
      { word: "appearance", def: "the way a person looks" },
      { word: "character", def: "the qualities that make a person different from others" },
      { word: "confident", def: "sure about yourself and your abilities" },
      { word: "shy", def: "nervous and quiet with other people" }
    ],
    diagram: {
      title: "Семья Алекса",
      markers: ["parents", "mother", "father", "sister", "brother", "character"],
      options: ["parents", "mother", "father", "sister", "brother", "character", "nephew", "village"]
    },
    gaps: [
      { parts: ["There are five people in our family: my ", ", my elder sister, my younger brother and me."], options: ["parents", "neighbours", "friends"], answer: "parents" },
      { parts: ["My mother Anna is a ", " at a school near our house."], options: ["teacher", "cook", "doctor"], answer: "teacher" },
      { parts: ["In appearance she looks like our mother, but her ", " is different."], options: ["character", "hair", "family"], answer: "character" },
      { parts: ["My aunt comes with her son, my ", " Tim, who is six."], options: ["nephew", "brother", "father"], answer: "nephew" }
    ],
    quiz: [
      { q: "Where does Alex live?", options: ["In Astrakhan", "In a village", "In Moscow", "At college"], answer: 0 },
      { q: "What is Alex's father?", options: ["A teacher", "A cook", "A doctor", "A driver"], answer: 1 },
      { q: "How old is Maria?", options: ["Twelve", "Six", "Nineteen", "Twenty-five"], answer: 2 },
      { q: "What do the grandparents keep?", options: ["A cafe", "A garden", "A shop", "A school"], answer: 1 }
    ],
    logbook: {
      heading: "SUNDAY — MY DIARY",
      parts: ["Today the whole family met at our flat. My ", "{0}", " cooked dinner, and my father helped her in the kitchen. My ", "{1}", " Maria told us about her studies at college. Grandmother and ", "{2}", " brought vegetables from their garden. In the evening we drank tea and talked. I love Sundays with my ", "{3}", "."],
      gaps: [
        { options: ["mother", "sister", "aunt"], answer: "mother" },
        { options: ["sister", "brother", "nephew"], answer: "sister" },
        { options: ["grandfather", "father", "brother"], answer: "grandfather" },
        { options: ["family", "school", "village"], answer: "family" }
      ]
    },
    findError: [
      { text: "My mother Anna is a cook at a school near our house.", wrong: "cook", options: ["teacher", "doctor", "driver"], answer: 0 },
      { text: "My brother Dima is twelve. He loves tennis, and on Sundays we play together in the yard.", wrong: "tennis", options: ["football", "music", "chess"], answer: 0 },
      { text: "Our grandmother and grandfather live in a city near the river.", wrong: "city", options: ["village", "flat", "school"], answer: 0 }
    ]
  },
  /* Site photos: [file, caption] per slot. Same photos as the presentation. */
  photos: {
    hero: ["oud11-family-picnic.jpg", "family picnic — семейный пикник"],
    spread: ["oud11-family-cooking.jpg", "family cooking — семья готовит вместе"],
    vocabSide: ["oud11-brother-sister.jpg", "brother and sister — брат и сестра"],
    s2: [["oud11-mother-daughter.jpg", "mother and daughter — мама и дочь"], ["oud11-father-son.jpg", "father and son — отец и сын"]],
    s3: [["oud11-grandmother.jpg", "grandmother — бабушка"], ["oud11-brother-sister.jpg", "brother and sister — брат и сестра"]],
    s4: [["oud11-family-picnic.jpg", "family picnic — семейный пикник"], ["oud11-mother-daughter.jpg", "mother and daughter — мама и дочь"]],
    s5: [["oud11-father-son.jpg", "father and son — отец и сын"], ["oud11-family-cooking.jpg", "family cooking — семья готовит вместе"]],
    s6: [["oud11-grandmother.jpg", "grandmother — бабушка"], ["oud11-family-picnic.jpg", "family picnic — семейный пикник"]]
  },
  pull: "“We are different in appearance and character, but we love and support each other every day.”",
  slideTitles: {
    s2: "my family — моя семья",
    s3: "appearance and character — внешность и характер",
    s4: "my family",
    s5: "appearance and character",
    s6: "family traditions — семейные традиции"
  },
  /* Remote copies of the same photos (Wikimedia Commons). */
  photoRemote: {
    "oud11-brother-sister.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/75/Brother_%26_Sister_on_the_rock_%2850781789301%29.jpg/1920px-Brother_%26_Sister_on_the_rock_%2850781789301%29.jpg",
    "oud11-family-cooking.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/91/Family_cooking_activity_with_kids_preparing_homemade_fries_in_a_cozy_kitchen_setting.jpg/1920px-Family_cooking_activity_with_kids_preparing_homemade_fries_in_a_cozy_kitchen_setting.jpg",
    "oud11-family-picnic.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f9/Family_picnic_Kulanaokuaiki_Campground_NPS_Photo_Janice_Wei_%2843852400890%29.jpg/1920px-Family_picnic_Kulanaokuaiki_Campground_NPS_Photo_Janice_Wei_%2843852400890%29.jpg",
    "oud11-father-son.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c8/Dad_teaching_child_to_ride_a_bike.jpg/1920px-Dad_teaching_child_to_ride_a_bike.jpg",
    "oud11-grandmother.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/df/Baby_Mother_Grandmother_and_Great_Grandmother.jpg/1920px-Baby_Mother_Grandmother_and_Great_Grandmother.jpg",
    "oud11-mother-daughter.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f3/Cute_girl_in_the_kitchen%2C_using_hand_mixer_with_her_mother.jpg/1920px-Cute_girl_in_the_kitchen%2C_using_hand_mixer_with_her_mother.jpg"
  }
};
