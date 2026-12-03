/* Content for lesson 1.8 — Labour Market. Employment.
   Single source of truth is CONTENT.md. Text, vocabulary, tasks and
   grading scale are copied from it exactly. */
window.ME_DATA = {
  topic: {
    id: "job-market",
    code: "1.8",
    titleEn: "Labour Market. Employment",
    titleRu: "Рынок труда, трудоустройство",
    course: "СГ.02 Иностранный язык в профессиональной деятельности",
    spec: "26.02.03 Судовождение",
    level: "A2"
  },
  goals: [
    "Узнать, как моряк ищет работу и устраивается на судно.",
    "Освоить 16 новых слов по теме.",
    "Рассказать о документах, контракте и зарплате моряка."
  ],
  vocab: [
    { en: "labour market", ru: "рынок труда", audio: "audio/vocab/01.mp3" },
    { en: "vacancy", ru: "вакансия", audio: "audio/vocab/02.mp3" },
    { en: "employer", ru: "работодатель", audio: "audio/vocab/03.mp3" },
    { en: "crewing company", ru: "крюинговая компания", audio: "audio/vocab/04.mp3" },
    { en: "CV", ru: "резюме", audio: "audio/vocab/05.mp3" },
    { en: "interview", ru: "собеседование", audio: "audio/vocab/06.mp3" },
    { en: "contract", ru: "контракт, трудовой договор", audio: "audio/vocab/07.mp3" },
    { en: "salary", ru: "зарплата (оклад)", audio: "audio/vocab/08.mp3" },
    { en: "to apply for a job", ru: "подавать заявку на работу", audio: "audio/vocab/09.mp3" },
    { en: "to hire", ru: "нанимать на работу", audio: "audio/vocab/10.mp3" },
    { en: "experience", ru: "опыт работы", audio: "audio/vocab/11.mp3" },
    { en: "certificate", ru: "сертификат, свидетельство", audio: "audio/vocab/12.mp3" },
    { en: "seaman's book", ru: "мореходная книжка", audio: "audio/vocab/13.mp3" },
    { en: "probation", ru: "испытательный срок", audio: "audio/vocab/14.mp3" },
    { en: "wages", ru: "заработная плата", audio: "audio/vocab/15.mp3" },
    { en: "to sign a contract", ru: "подписывать контракт", audio: "audio/vocab/16.mp3" }
  ],
  textAudio: { src: "audio/full-text-helio.mp3" },
  text: [
    "Many young people want to work at sea. The labour market for seafarers is very big. Ships need officers, engineers and ratings.",
    "A seafarer can find a job in different ways. A crewing company helps seafarers to find work. It shows vacancies on ships and talks to employers.",
    "To apply for a job, a seafarer writes a CV. A CV is a short text about a person: name, education, experience and certificates. The employer reads the CV and chooses good candidates.",
    "Then the employer invites the seafarer to an interview. At the interview, they talk about experience, English and the job. Good English is very important at sea.",
    "If the interview is good, the employer offers a contract. The contract is a document about the job: the ship, the position, the salary and the time of work. It is important to sign a contract before you go to sea.",
    "The salary is the money for the work. Wages are often high at sea, because the work is hard and long.",
    "To work at sea, a seafarer needs documents. The main documents are a seaman's book, STCW certificates and a medical certificate. A seaman's book shows the sea service of the seafarer.",
    "A company needs these documents to hire a seafarer. New seafarers often start with a short contract. The first months are probation. During probation, the company checks the work of the seafarer.",
    "Good experience helps a seafarer to find a better job. After each contract, he can look for a new vacancy with a higher salary."
  ],
  outcomes: [
    { title: "Называть слова по теме трудоустройства", desc: "labour market, vacancy, employer, crewing company, CV, interview, contract, salary." },
    { title: "Рассказывать, как моряк ищет работу", desc: "to apply for a job, CV, interview, to hire." },
    { title: "Называть документы моряка", desc: "seaman's book, STCW certificates, medical certificate." },
    { title: "Рассказывать о контракте и зарплате", desc: "contract, salary, wages, probation, to sign a contract." },
    { title: "Использовать 16 слов урока", desc: "в речи, в пересказе текста и в ответах на вопросы." }
  ],
  homework: "Пересказ текста «Labour Market. Employment» с использованием слов урока.",
  discussion: [
    "How can a seafarer find a job?",
    "What is a CV? What do you write in your CV?",
    "What do people talk about at an interview?",
    "What documents does a seafarer need to work at sea?",
    "Why are wages often high at sea?"
  ],
  /* Interactive tasks: 30 points total. Grade: 90–100% = 5, 75–89% = 4, 60–74% = 3, <60% = 2. */
  tasks: {
    maxScore: 30,
    trueFalse: [
      { s: "Crewing companies help seafarers to find work.", a: true },
      { s: "A CV is a document about the ship.", a: false },
      { s: "The employer invites the seafarer to an interview.", a: true },
      { s: "A seafarer can work at sea without a seaman's book.", a: false },
      { s: "Probation is the first months of work.", a: true },
      { s: "Wages at sea are often low.", a: false }
    ],
    matching: [
      { word: "labour market", def: "where people look for a job" },
      { word: "vacancy", def: "a free job in a company" },
      { word: "employer", def: "a person or a company that gives work" },
      { word: "crewing company", def: "a company that helps seafarers to find work" },
      { word: "interview", def: "a talk about the job before work" },
      { word: "contract", def: "a document about the job" },
      { word: "salary", def: "the money for the work every month" },
      { word: "probation", def: "the first months of work, a test time" }
    ],
    diagramTerms: ["bow", "stern", "hull", "deck", "propeller", "bridge", "funnel", "anchor"],
    gaps: [
      { parts: ["To apply for a job, a seafarer writes a ", "."], options: ["CV", "contract", "book"], answer: "CV" },
      { parts: ["The ", " is the money for the work."], options: ["salary", "vacancy", "interview"], answer: "salary" },
      { parts: ["A company needs these documents to ", " a seafarer."], options: ["hire", "sign", "apply"], answer: "hire" },
      { parts: ["The first months are ", "."], options: ["probation", "wages", "experience"], answer: "probation" }
    ],
    quiz: [
      { q: "Who helps seafarers to find work?", options: ["A crewing company", "A tanker", "A ship's propeller", "A seaman's book"], answer: 0 },
      { q: "What does a seafarer write to apply for a job?", options: ["A contract", "A CV", "A seaman's book", "A ticket"], answer: 1 },
      { q: "What documents does a seafarer need to work at sea?", options: ["Only a CV", "A seaman's book, STCW certificates and a medical certificate", "Only an interview", "A contract and wages"], answer: 1 },
      { q: "What is probation?", options: ["The salary", "The interview", "The first months of work", "The end of the contract"], answer: 2 }
    ]
  },
  /* Site photos: [file, caption] per slot. Same photos as the presentation. */
  photos: {
    hero: ["container-ship.jpg", "container ship — контейнеровоз"],
    spread: ["port-cranes.jpg", "container terminal — контейнерный терминал"],
    vocabSide: ["crew-members.jpg", "crew — экипаж"],
    s2: [["crew-on-deck.jpg", "crew on deck — экипаж на палубе"], ["bridge.jpg", "bridge"]],
    s3: [["bulk-carrier.jpg", "bulk carrier — балкер"], ["bridge.jpg", "bridge"]],
    s4: [["port-cranes.jpg", "container terminal — контейнерный терминал"], ["container-ship.jpg", "container ship — контейнеровоз"]],
    s5: [["crew-members.jpg", "crew — экипаж"], ["crew-on-deck.jpg", "crew on deck — экипаж на палубе"]],
    s6: [["bulk-carrier.jpg", "bulk carrier — балкер"], ["bridge.jpg", "bridge"]]
  },
  pull: "“The labour market for seafarers is very big.”",
  slideTitles: {
    s2: "looking for a job — поиск работы",
    s3: "contract and documents — контракт и документы",
    s4: "looking for a job",
    s5: "interview and contract",
    s6: "documents and probation — документы"
  },
  /* Remote copies of the same photos (Wikimedia Commons). */
  photoRemote: {
    "container-ship.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c9/Container_ship_Express_Black_Sea_in_Fremantle_Harbour%2C_April_2026_01.jpg/1920px-Container_ship_Express_Black_Sea_in_Fremantle_Harbour%2C_April_2026_01.jpg",
    "bridge.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d2/2026-11-22_Navigation_bridge_of_Gil_Eannes_1.jpg/1920px-2026-11-22_Navigation_bridge_of_Gil_Eannes_1.jpg",
    "crew-on-deck.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/95/Working_on_the_deck_of_the_USS_Peleliu_DVIDS118100.jpg/1920px-Working_on_the_deck_of_the_USS_Peleliu_DVIDS118100.jpg",
    "port-cranes.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/aa/Container-Terminal_Bremerhaven_01.jpg/1920px-Container-Terminal_Bremerhaven_01.jpg",
    "crew-members.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ce/Crew_members%2C_the_Queen_Victoria_Cruise_Ship_%2850496919841%29.jpg/1920px-Crew_members%2C_the_Queen_Victoria_Cruise_Ship_%2850496919841%29.jpg",
    "bulk-carrier.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5a/Bulk_carrier_Sea_Etiquette_at_the_Kwinana_Bulk_Terminal%2C_August_2021_02.jpg/1920px-Bulk_carrier_Sea_Etiquette_at_the_Kwinana_Bulk_Terminal%2C_August_2021_02.jpg",
    "seaman-mooring.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b8/US_Navy_080104-N-2832L-025_Boatswain%27s_Mate_Seaman_Jay_Meers_scrubs_the_mooring_lines_on_the_flight_deck_of_amphibious_assault_ship_USS_Tarawa_%28LHA_1%29.jpg/1920px-US_Navy_080104-N-2832L-025_Boatswain%27s_Mate_Seaman_Jay_Meers_scrubs_the_mooring_lines_on_the_flight_deck_of_amphibious_assault_ship_USS_Tarawa_%28LHA_1%29.jpg"
  }
};
