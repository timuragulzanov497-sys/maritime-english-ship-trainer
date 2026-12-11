/* Content for lesson 3.19 — Business Correspondence. Technical Documentation.
   Single source of truth is CONTENT.md. Text, vocabulary, tasks and
   grading scale are copied from it exactly. */
window.ME_DATA = {
  topic: {
    id: "correspondence",
    code: "3.19",
    titleEn: "Business Correspondence. Technical Documentation",
    titleRu: "Ведение деловой переписки. Техническая документация",
    course: "СГ.02 Иностранный язык в профессиональной деятельности",
    spec: "26.02.03 Судовождение"
  },
  goals: [
    "Узнать формы деловых писем и документов.",
    "Освоить 16 новых слов по теме.",
    "Рассказать о переписке и технической документации."
  ],
  vocab: [
    { en: "business correspondence", ru: "деловая переписка", tr: "БИЗ-нэс ко-рэ-СПОН-дэнс", def: "Letters and emails between companies and ships.", audio: "audio/vocab/01.mp3" },
    { en: "enquiry", ru: "запрос", tr: "ин-КВАЙ-э-ри", def: "A letter that asks about goods or services.", audio: "audio/vocab/02.mp3" },
    { en: "quotation", ru: "предложение цен, котировка", tr: "куо-ТЭЙ-шэн", def: "A document that gives prices and terms.", audio: "audio/vocab/03.mp3" },
    { en: "order", ru: "заказ", tr: "ОР-дэр", def: "A document that confirms a purchase.", audio: "audio/vocab/04.mp3" },
    { en: "letter of complaint", ru: "письмо-претензия", tr: "ЛЭ-тэр ов ком-ПЛЭЙНТ", def: "A letter about goods that arrived damaged or late.", audio: "audio/vocab/05.mp3" },
    { en: "letter of protest", ru: "письмо-протест", tr: "ЛЭ-тэр ов ПРОУ-тэст", def: "A letter that records facts to protect the shipowner.", audio: "audio/vocab/06.mp3" },
    { en: "addressee", ru: "адресат", tr: "э-дрэ-СИ", def: "The person who receives the letter.", audio: "audio/vocab/07.mp3" },
    { en: "subject line", ru: "тема письма", tr: "САБ-джект лайн", def: "A short line that tells the topic.", audio: "audio/vocab/08.mp3" },
    { en: "signature", ru: "подпись", tr: "СИГ-нэ-чэр", def: "A name written at the end of a letter.", audio: "audio/vocab/09.mp3" },
    { en: "discount", ru: "скидка", tr: "ДИС-каунт", def: "A lower price given to the buyer.", audio: "audio/vocab/10.mp3" },
    { en: "replacement", ru: "замена", tr: "ри-ПЛЭЙС-мэнт", def: "A new item given instead of a damaged one.", audio: "audio/vocab/11.mp3" },
    { en: "refund", ru: "возврат денег", tr: "РИ-фанд", def: "Money given back to the buyer.", audio: "audio/vocab/12.mp3" },
    { en: "manual", ru: "руководство, инструкция", tr: "МЭНЬ-ю-эл", def: "A book that explains how machinery works.", audio: "audio/vocab/13.mp3" },
    { en: "certificate", ru: "сертификат, свидетельство", tr: "сэр-ТИ-фи-кэт", def: "A document that proves something is true.", audio: "audio/vocab/14.mp3" },
    { en: "supplier", ru: "поставщик", tr: "сэ-ПЛАЙ-эр", def: "A company that sells goods to the ship.", audio: "audio/vocab/15.mp3" },
    { en: "validity", ru: "срок действия", tr: "вэ-ЛИ-ди-ти", def: "The time during which a document is good.", audio: "audio/vocab/16.mp3" }
  ],
  textAudio: { src: "audio/full-text-helio.mp3" },
  text: [
    "Much of a seafarer's work is done on paper and by email. Business correspondence connects the ship, the company, the charterer and the port, and every letter must be clear and correct.",
    "A business letter has this form: the sender, the date, the addressee, a subject line, a greeting, the body, a closing phrase and a signature. The subject line tells the reader the topic.",
    "An email enquiry asks a company about goods or services. It states what the writer needs, asks for a quotation — a document with prices and terms — and ends with a request for a quick reply.",
    "A quotation answers an enquiry. It gives the price, delivery terms and the time of validity. If the price is too high, the writer may ask for a discount or find another supplier.",
    "An order confirms a purchase. It lists the goods, the quantity, the price and the port of delivery. A correct order prevents mistakes: the supplier sends exactly what the ship needs.",
    "A complaint is written when goods arrive damaged or late. It describes the problem, gives the order number and date, and asks for a replacement or a refund. The tone stays polite, even when the writer is unhappy.",
    "Technical documentation is also part of the job. Manuals, drawings and certificates describe the machinery and when it must be checked. The Chief Engineer keeps them in order and shows them to inspectors.",
    "The Master writes a letter of protest when cargo is damaged or the ship is delayed in port. The letter records the facts, time and place, and protects the shipowner in case of a claim.",
    "Clear correspondence saves time and money. Short sentences, correct numbers and polite words make letters easy to understand, and a good file proves what was agreed."
  ],
  outcomes: [
    { title: "Называть виды деловых писем", desc: "enquiry, quotation, order, letter of complaint, letter of protest." },
    { title: "Рассказывать о форме письма", desc: "addressee, subject line, signature." },
    { title: "Называть техническую документацию", desc: "manual, certificate, drawings." },
    { title: "Использовать 16 слов урока", desc: "в речи, в пересказе текста и в ответах на вопросы." },
    { title: "Отвечать на вопросы по тексту", desc: "True / False и вопросы для обсуждения." }
  ],
  homework: "Пересказ текста «Business Correspondence. Technical Documentation» с использованием слов урока.",
  discussion: [
    "What does a business letter consist of?",
    "What is the difference between an enquiry and a quotation?",
    "What does an order list?",
    "When is a letter of complaint written?",
    "Why is technical documentation important on board?"
  ],
  /* Interactive tasks: 36 points total. Grade: 90–100% = 5, 75–89% = 4, 60–74% = 3, <60% = 2.
     Split: True/False 6, Matching 6, Diagram 6, Fill-the-gaps 4, Quiz 4, Logbook cloze 4, Find-the-mistake 3, Listen-and-choose 3. */
  tasks: {
    maxScore: 36,
    trueFalse: [
      { s: "Every business letter must be clear and correct.", a: true },
      { s: "The subject line tells the reader the topic of the letter.", a: true },
      { s: "A quotation answers an enquiry and gives the price and terms.", a: true },
      { s: "An order lists the goods, the quantity and the price.", a: true },
      { s: "A letter of complaint is written when goods arrive in good condition.", a: false },
      { s: "The Chief Engineer keeps technical documentation in order.", a: true }
    ],
    matching: [
      { word: "enquiry", def: "a letter that asks a company about its goods or services" },
      { word: "quotation", def: "a document with prices and terms that answers an enquiry" },
      { word: "subject line", def: "the line that tells the reader what a letter is about" },
      { word: "discount", def: "a reduction in price" },
      { word: "refund", def: "money returned when goods are damaged or late" },
      { word: "manual", def: "a book that describes how machinery works" }
    ],
    diagram: {
      title: "Деловое письмо",
      markers: ["enquiry", "quotation", "order", "letter of complaint", "letter of protest", "manual"],
      options: ["enquiry", "quotation", "order", "letter of complaint", "letter of protest", "manual", "discount", "certificate"]
    },
    gaps: [
      { parts: ["An email enquiry asks a company about goods or services. It states what the writer needs, asks for a ", " — a document with prices and terms — and ends with a request for a quick reply."], options: ["quotation", "complaint", "manual"], answer: "quotation" },
      { parts: ["A quotation answers an enquiry. It gives the price, delivery terms and the time of ", "."], options: ["validity", "discount", "refund"], answer: "validity" },
      { parts: ["An order confirms a purchase. It lists the goods, the quantity, the price and the port of ", "."], options: ["delivery", "validity", "protest"], answer: "delivery" },
      { parts: ["The Chief Engineer keeps them in order and shows them to ", "."], options: ["inspectors", "suppliers", "charterers"], answer: "inspectors" }
    ],
    quiz: [
      { q: "What does the subject line do?", options: ["It tells the reader the topic of the letter", "It gives the price", "It signs the letter", "It lists the goods"], answer: 0 },
      { q: "What does a quotation give?", options: ["The price, delivery terms and time of validity", "The order number", "The name of the supplier", "The date of the letter"], answer: 0 },
      { q: "When is a letter of complaint written?", options: ["When goods arrive damaged or late", "When goods arrive in good condition", "When the price is low", "When the supplier is new"], answer: 0 },
      { q: "What is a manual?", options: ["A book that describes how machinery works", "A letter to the port", "A list of prices", "A certificate"], answer: 0 }
    ],
    logbook: {
      heading: "10:00 UTC — OFFICE RECORD (M/V ATLANTIC STAR)",
      parts: ["At 10:00 the Master received a ", "{0}", " from the supplier with prices for spare parts. The Chief Engineer checked the ", "{1}", ": the price was high, so the Master asked for a discount. At 11:00 the supplier sent a new quotation with a 10% discount. The Master signed the ", "{2}", " for two pumps and one generator. The goods will be delivered in the next port. The ", "{3}", " was also checked: the safety certificates are valid until December, and the manuals for the new pumps were filed with the technical documentation."],
      gaps: [
        { options: ["enquiry", "quotation", "order"], answer: "quotation" },
        { options: ["quotation", "complaint", "manual"], answer: "quotation" },
        { options: ["order", "enquiry", "refund"], answer: "order" },
        { options: ["documentation", "correspondence", "signature"], answer: "documentation" }
      ]
    },
    findError: [
      { text: "An email enquiry asks a company about goods or services. It states what the writer needs, asks for a discount — a document with prices and terms — and ends with a request for a quick reply.", wrong: "discount", options: ["quotation", "refund", "manual"], answer: 0 },
      { text: "A quotation answers an enquiry. It gives the price, delivery terms and the time of protest.", wrong: "protest", options: ["validity", "discount", "refund"], answer: 0 },
      { text: "The Master writes a letter of protest when cargo is damaged or the ship is delayed in port. The letter records the facts, time and signature, and protects the shipowner in case of a claim.", wrong: "signature", options: ["place", "discount", "refund"], answer: 0 }
    ]
  },
  /* Site photos: [file, caption] per slot. Same photos as the presentation. */
  photos: {
    hero: ["chart-work.jpg", "chart work — работа с картой"],
    spread: ["port-cranes.jpg", "container terminal — контейнерный терминал"],
    vocabSide: ["container-handling.jpg", "container handling — обработка контейнеров"],
    s2: [["mooring-lines.jpg", "mooring lines — швартовы"], ["chart-work.jpg", "chart work"]],
    s3: [["container-ship.jpg", "container ship — контейнеровоз"], ["port-cranes.jpg", "container terminal"]],
    s4: [["chart-work.jpg", "chart work — работа с картой"], ["container-handling.jpg", "container handling"]],
    s5: [["port-cranes.jpg", "container terminal — контейнерный терминал"], ["mooring-lines.jpg", "mooring lines — швартовы"]],
    s6: [["container-ship.jpg", "container ship — контейнеровоз"], ["gangway.jpg", "gangway — трап"]]
  },
  pull: "“Much of a seafarer's work is done on paper and by email.”",
  slideTitles: {
    s2: "letters — письма",
    s3: "orders and complaints — заказы и претензии",
    s4: "letter form and enquiry",
    s5: "order and complaint",
    s6: "documents — документы"
  },
  /* Remote copies of the same photos (Wikimedia Commons). */
  photoRemote: {
    "chart-work.jpg": "https://upload.wikimedia.org/wikipedia/commons/e/e1/US_Navy_041207-N-2805L-069_Signalman_2nd_Class_Jessica_Pulido_plots_USS_Harry_S._Truman%27s_%28CVN_75%29_position_on_a_navigation_chart_on_the_bridge.jpg",
    "port-cranes.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/aa/Container-Terminal_Bremerhaven_01.jpg/1920px-Container-Terminal_Bremerhaven_01.jpg",
    "container-handling.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3f/Container_handling--6103%E3%80%90_Pictures_taken_in_Japan_%E3%80%91.jpg/1920px-Container_handling--6103%E3%80%90_Pictures_taken_in_Japan_%E3%80%91.jpg",
    "mooring-lines.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b9/Sailors_Prepare_Mooring_Lines_%287893966%29.jpg/1920px-Sailors_Prepare_Mooring_Lines_%287893966%29.jpg",
    "container-ship.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c9/Container_ship_Express_Black_Sea_in_Fremantle_Harbour%2C_April_2026_01.jpg/1920px-Container_ship_Express_Black_Sea_in_Fremantle_Harbour%2C_April_2026_01.jpg",
    "gangway.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1f/2016-06-13_MV-LISA_119_Gangway.jpg/1920px-2016-06-13_MV-LISA_119_Gangway.jpg"
  }
};
