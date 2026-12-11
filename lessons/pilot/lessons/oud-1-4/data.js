/* Content for lesson 1.4 — Shopping: Clothes, Shoes and Food.
   Single source of truth is CONTENT.md. Text, vocabulary, tasks and
   grading scale are copied from it exactly. */
window.ME_DATA = {
  topic: {
    id: "shopping",
    code: "1.4",
    titleEn: "Shopping: Clothes, Shoes and Food",
    titleRu: "Покупки: одежда, обувь и продукты питания",
    course: "ОУД.06 Иностранный язык",
    spec: "26.02.03 Судовождение"
  },
  goals: [
    "Рассказать о покупках одежды, обуви и продуктов.",
    "Освоить 16 новых слов по теме.",
    "Спрашивать о цене и сравнивать цены."
  ],
  vocab: [
    { en: "shop", ru: "магазин", tr: "шоп", def: "A place where you buy things you need.", audio: "audio/vocab/01.mp3" },
    { en: "clothes", ru: "одежда", tr: "клоуз", def: "Things people wear, like trousers and sweaters.", audio: "audio/vocab/02.mp3" },
    { en: "shoes", ru: "обувь, туфли", tr: "шуз", def: "Things you wear on your feet.", audio: "audio/vocab/03.mp3" },
    { en: "food", ru: "еда, продукты", tr: "фуд", def: "Things people eat to live and stay strong.", audio: "audio/vocab/04.mp3" },
    { en: "price", ru: "цена", tr: "прайс", def: "The money you must pay for something.", audio: "audio/vocab/05.mp3" },
    { en: "market", ru: "рынок", tr: "МАР-кит", def: "A place where people buy and sell food.", audio: "audio/vocab/06.mp3" },
    { en: "shopping mall", ru: "торговый центр", tr: "ШО-пин мол", def: "A large building with many shops inside.", audio: "audio/vocab/07.mp3" },
    { en: "department store", ru: "универмаг", tr: "ди-ПАРТ-мэнт стор", def: "A large shop with many departments inside.", audio: "audio/vocab/08.mp3" },
    { en: "trousers", ru: "брюки", tr: "ТРАУ-зэрз", def: "Clothes that cover your legs and waist.", audio: "audio/vocab/09.mp3" },
    { en: "sweater", ru: "свитер", tr: "СУЭ-тэр", def: "A warm piece of clothing for cold weather.", audio: "audio/vocab/10.mp3" },
    { en: "skirt", ru: "юбка", tr: "скёрт", def: "A piece of clothing worn around the waist.", audio: "audio/vocab/11.mp3" },
    { en: "bread", ru: "хлеб", tr: "брэд", def: "A food made from flour and baked in an oven.", audio: "audio/vocab/12.mp3" },
    { en: "milk", ru: "молоко", tr: "милк", def: "A white drink that comes from a cow.", audio: "audio/vocab/13.mp3" },
    { en: "butter", ru: "сливочное масло", tr: "БА-тэр", def: "A soft yellow food made from milk.", audio: "audio/vocab/14.mp3" },
    { en: "cheap", ru: "дешёвый", tr: "чип", def: "Something that costs little money.", audio: "audio/vocab/15.mp3" },
    { en: "expensive", ru: "дорогой", tr: "икс-ПЭН-сив", def: "Something that costs a lot of money.", audio: "audio/vocab/16.mp3" }
  ],
  textAudio: { src: "audio/full-text-helio.mp3" },
  text: [
    "Every week people go shopping. They buy food for the family, and sometimes they buy new clothes and shoes. In a big city there are many shops for everything we need. Shopping is a part of our everyday life.",
    "Food shops and supermarkets sell bread, milk, butter, meat, fruit and vegetables. Before we go to the shop, we usually make a list, so we do not forget anything important. We pay at the cash desk and take our food home in bags.",
    "Many people buy food at the market. Fruit and vegetables at the market are fresh, and the price is often lower than in a supermarket. Sellers let you taste the fruit before you buy it.",
    "For clothes, people go to a shopping mall or a department store. There are departments for men, women and children, with trousers, sweaters, skirts, dresses and coats of many colours in one building.",
    "Shoes have their own department. When I buy shoes, I always try them on and walk a little in the shop. Good shoes must be comfortable, because we wear them every day.",
    "Prices are different in different shops. The same sweater can be cheap in one shop and expensive in another. That is why my mother compares prices before she buys anything.",
    "Some people like shopping very much, but others do not. I do not like long shopping, but I enjoy buying food at the market with my grandmother on Saturday mornings.",
    "Today many people buy clothes and food on the Internet. It is quick and easy, but you cannot try on shoes or taste fruit, and delivery sometimes takes several days.",
    "Good shopping is simple: make a list, compare prices, and buy only what you really need."
  ],
  outcomes: [
    { title: "Называть виды магазинов", desc: "shop, market, shopping mall, department store." },
    { title: "Называть одежду, обувь и продукты", desc: "clothes, shoes, trousers, sweater, skirt, bread, milk, butter." },
    { title: "Говорить о ценах", desc: "price, cheap, expensive." },
    { title: "Использовать 16 слов урока", desc: "в речи и в пересказе текста." },
    { title: "Отвечать на вопросы по тексту", desc: "True / False и вопросы для обсуждения." }
  ],
  homework: "Пересказ текста «Shopping: Clothes, Shoes and Food» с использованием слов урока.",
  discussion: [
    "What do people buy every week?",
    "Why do many people buy food at the market?",
    "Where do people buy clothes?",
    "Why must good shoes be comfortable?",
    "What is good shopping?"
  ],
  /* Interactive tasks: 36 points total. Grade: 90–100% = 5, 75–89% = 4, 60–74% = 3, <60% = 2.
     Split: True/False 6, Matching 6, Diagram 6, Fill-the-gaps 4, Quiz 4, Logbook cloze 4, Find-the-mistake 3, Listen-and-choose 3. */
  tasks: {
    maxScore: 36,
    trueFalse: [
      { s: "People buy food for the family every week.", a: true },
      { s: "Fruit and vegetables at the market are not fresh.", a: false },
      { s: "A department store has departments for men, women and children.", a: true },
      { s: "The same sweater has the same price in every shop.", a: false },
      { s: "The writer enjoys buying food at the market with his grandmother.", a: true },
      { s: "On the Internet you can try on shoes before you buy them.", a: false }
    ],
    matching: [
      { word: "clothes", def: "things that people wear, such as trousers and sweaters" },
      { word: "market", def: "a place where people buy and sell food and other things" },
      { word: "shopping mall", def: "a large building with many shops inside" },
      { word: "price", def: "the money you must pay for something" },
      { word: "cheap", def: "costing little money" },
      { word: "expensive", def: "costing a lot of money" }
    ],
    diagram: {
      title: "Покупки: одежда, обувь и продукты",
      markers: ["shop", "clothes", "shoes", "food", "price", "market"],
      options: ["shop", "clothes", "shoes", "food", "price", "market", "sweater", "bread"]
    },
    gaps: [
      { parts: ["Before we go to the shop, we usually make a ", ", so we do not forget anything."], options: ["list", "price", "market"], answer: "list" },
      { parts: ["Fruit and vegetables at the ", " are fresh."], options: ["market", "mall", "department"], answer: "market" },
      { parts: ["When I buy shoes, I always try them ", " and walk a little in the shop."], options: ["on", "in", "at"], answer: "on" },
      { parts: ["The same sweater can be cheap in one shop and ", " in another."], options: ["expensive", "comfortable", "fresh"], answer: "expensive" }
    ],
    quiz: [
      { q: "What do supermarkets sell?", options: ["Bread, milk, butter and other food", "Only clothes", "Only shoes", "Books"], answer: 0 },
      { q: "Why is the price at the market often lower?", options: ["The text does not say why", "Because food is old", "Because there are no sellers", "Because it is a mall"], answer: 0 },
      { q: "What does the writer do when he buys shoes?", options: ["He tries them on", "He buys them on the Internet", "He compares colours", "He asks his grandmother"], answer: 0 },
      { q: "What does good shopping mean?", options: ["Buy everything you see", "Make a list and compare prices", "Shop only on the Internet", "Never buy food"], answer: 1 }
    ],
    logbook: {
      heading: "SATURDAY — MY DIARY",
      parts: ["Today I went shopping with my grandmother. First we bought ", "{0}", ", milk and butter at the supermarket. Then we went to the ", "{1}", " for fresh fruit and vegetables. In the shopping mall I tried on new ", "{2}", ", but the ", "{3}", " was too high, so we did not buy them."],
      gaps: [
        { options: ["bread", "trousers", "shoes"], answer: "bread" },
        { options: ["market", "cinema", "college"], answer: "market" },
        { options: ["shoes", "skirts", "sweaters"], answer: "shoes" },
        { options: ["price", "list", "colour"], answer: "price" }
      ]
    },
    findError: [
      { text: "Fruit and vegetables at the supermarket are fresh, and the price is often lower than at the market.", wrong: "supermarket", options: ["market", "mall", "shop"], answer: 0 },
      { text: "When I buy shoes, I always try them on and run a little in the shop.", wrong: "run", options: ["walk", "sit", "stand"], answer: 0 },
      { text: "Good shopping is simple: make a list, compare colours, and buy only what you really need.", wrong: "colours", options: ["prices", "shops", "lists"], answer: 0 }
    ]
  },
  /* Site photos: [file, caption] per slot. Same photos as the presentation. */
  photos: {
    hero: ["oud14-shopping-mall.jpg", "shopping mall — торговый центр"],
    spread: ["oud14-food-market.jpg", "food market — продуктовый рынок"],
    vocabSide: ["oud14-clothes.jpg", "clothes in a shop — одежда в магазине"],
    s2: [["oud14-supermarket.jpg", "supermarket — супермаркет"], ["oud14-bread.jpg", "bread at the market — хлеб на рынке"]],
    s3: [["oud14-shoes.jpg", "shoes in a shop — обувь в магазине"], ["oud14-clothes.jpg", "clothes in a shop — одежда в магазине"]],
    s4: [["oud14-shopping-mall.jpg", "shopping mall — торговый центр"], ["oud14-supermarket.jpg", "supermarket — супермаркет"]],
    s5: [["oud14-clothes.jpg", "clothes in a shop — одежда в магазине"], ["oud14-shoes.jpg", "shoes in a shop — обувь в магазине"]],
    s6: [["oud14-food-market.jpg", "food market — продуктовый рынок"], ["oud14-bread.jpg", "bread at the market — хлеб на рынке"]]
  },
  pull: "“Good shopping is simple: make a list, compare prices, and buy only what you really need.”",
  slideTitles: {
    s2: "food shopping — покупки продуктов",
    s3: "clothes and shoes — одежда и обувь",
    s4: "shopping",
    s5: "clothes, shoes and prices",
    s6: "good shopping — разумные покупки"
  },
  /* Remote copies of the same photos (Wikimedia Commons). */
  photoRemote: {
    "oud14-bread.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8e/Fresh_Bread_stall_at_Islington_Farmers%27_Market_-_geograph.org.uk_-_6364026.jpg/1920px-Fresh_Bread_stall_at_Islington_Farmers%27_Market_-_geograph.org.uk_-_6364026.jpg",
    "oud14-clothes.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/87/Clothing_racks_in_second_hand_shop%2C_Prague.jpg/1920px-Clothing_racks_in_second_hand_shop%2C_Prague.jpg",
    "oud14-food-market.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/35/Fruit_and_vegetables._Market._-_V%C3%A1c.JPG/1920px-Fruit_and_vegetables._Market._-_V%C3%A1c.JPG",
    "oud14-shoes.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3e/Shoes_in_a_spanish_shoe_store.jpg/1920px-Shoes_in_a_spanish_shoe_store.jpg",
    "oud14-shopping-mall.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/80/Shopping_Cidade_S%C3%A3o_Paulo.jpg/1920px-Shopping_Cidade_S%C3%A3o_Paulo.jpg",
    "oud14-supermarket.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2d/FrozenFoodSupermarket6.jpg/1920px-FrozenFoodSupermarket6.jpg"
  }
};
