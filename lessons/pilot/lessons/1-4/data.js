/* Content for lesson 1.4 — Business Communication Basics.
   Single source of truth is CONTENT.md. Text, vocabulary, tasks and
   grading scale are copied from it exactly. */
window.ME_DATA = {
  topic: {
    id: "business-communication",
    code: "1.4",
    titleEn: "Business Communication Basics",
    titleRu: "Основы делового общения",
    course: "СГ.02 Иностранный язык в профессиональной деятельности",
    spec: "26.02.03 Судовождение"
  },
  goals: [
    "Узнать основы делового общения: письма, звонки, совещания.",
    "Освоить 16 новых слов по теме.",
    "Написать деловое письмо и провести совещание на английском."
  ],
  vocab: [
    { en: "communication", ru: "общение, связь", tr: "кэ-мью-ни-КЭЙ-шэн", def: "The exchange of information between people at work.", audio: "audio/vocab/01.mp3" },
    { en: "message", ru: "сообщение", tr: "МЭ-сидж", def: "Words you write or say to give information.", audio: "audio/vocab/02.mp3" },
    { en: "meeting", ru: "совещание, встреча", tr: "МИ-тинг", def: "People come together to talk and decide something.", audio: "audio/vocab/03.mp3" },
    { en: "agenda", ru: "повестка дня", tr: "э-ДЖЭН-дэ", def: "A list of things to discuss at a meeting.", audio: "audio/vocab/04.mp3" },
    { en: "email", ru: "электронное письмо", tr: "И-мэйл", def: "A letter you send by computer or phone.", audio: "audio/vocab/05.mp3" },
    { en: "letter", ru: "письмо", tr: "ЛЭ-тэр", def: "A written message you send to another person.", audio: "audio/vocab/06.mp3" },
    { en: "greeting", ru: "приветствие", tr: "ГРИ-тинг", def: "The first polite words of a letter or call.", audio: "audio/vocab/07.mp3" },
    { en: "negotiation", ru: "переговоры", tr: "ни-гоу-ши-ЭЙ-шэн", def: "Talks where two sides try to reach agreement.", audio: "audio/vocab/08.mp3" },
    { en: "agreement", ru: "соглашение, договорённость", tr: "э-ГРИ-мэнт", def: "A decision that both sides accept and follow.", audio: "audio/vocab/09.mp3" },
    { en: "colleague", ru: "коллега", tr: "КО-лиг", def: "A person you work with in the same place.", audio: "audio/vocab/10.mp3" },
    { en: "polite", ru: "вежливый", tr: "по-ЛАЙТ", def: "Kind and respectful in words and actions.", audio: "audio/vocab/11.mp3" },
    { en: "clear", ru: "ясный, чёткий", tr: "клиэр", def: "Easy to understand, with no confusion.", audio: "audio/vocab/12.mp3" },
    { en: "to introduce oneself", ru: "представиться", tr: "ту ин-тро-ДЬЮС уан-СЭЛФ", def: "To tell people your name when you meet them.", audio: "audio/vocab/13.mp3" },
    { en: "to arrange a meeting", ru: "организовать встречу", tr: "ту э-РЭЙНДЖ э МИ-тинг", def: "To organise a meeting and agree its time and place.", audio: "audio/vocab/14.mp3" },
    { en: "to confirm", ru: "подтверждать", tr: "ту кэн-ФЁРМ", def: "To say that something is true or agreed.", audio: "audio/vocab/15.mp3" },
    { en: "to discuss", ru: "обсуждать", tr: "ту дис-КАС", def: "To talk about something with other people.", audio: "audio/vocab/16.mp3" },
  ],
  textAudio: { src: "audio/full-text-helio.mp3" },
  text: [
    "Business communication is the exchange of information at work. People write letters and emails, make telephone calls, hold meetings and take part in negotiations, and good communication helps business to work well.",
    "A business letter or an email has a clear structure. It begins with a greeting, then it states the purpose of the message, gives the necessary information and ends with a polite closing.",
    "Before you write, think about the reader. Use short sentences, clear words and a polite tone, and always check the name of the person, the date and the numbers before you send the message.",
    "A telephone call also needs preparation. Introduce yourself, say why you are calling, speak slowly and clearly, listen carefully and write down the important points, the names and the numbers.",
    "A meeting is a discussion of several people who must decide something together. A good meeting has an agenda, it starts and ends on time, and one person writes the minutes, a short record of the decisions.",
    "Negotiations are talks in which two sides try to reach an agreement. Each side listens to the other, asks questions, offers something and looks for a solution that is good for both sides.",
    "At sea, business communication is often done by radio. The language must be short and clear, because a mistake can be dangerous, and seafarers use standard phrases from the SMCP to avoid misunderstanding.",
    "Politeness is very important in business. Words like please, thank you, could you and would you mind make a message friendly, and a friendly message is answered more quickly than a rude one.",
    "Good communication prevents mistakes. When people write clearly, listen carefully and confirm what they have agreed, they save time, they save money and they keep good relations with their partners."
  ],
  outcomes: [
    { title: "Называть формы делового общения", desc: "letter, email, telephone call, meeting, negotiation." },
    { title: "Строить деловое письмо", desc: "greeting, purpose, information, polite closing." },
    { title: "Вести совещание и переговоры", desc: "agenda, minutes, to discuss, to confirm, agreement." },
    { title: "Использовать 16 слов урока", desc: "в речи, в пересказе текста и в ответах на вопросы." },
    { title: "Отвечать на вопросы по тексту", desc: "True / False и вопросы для обсуждения." }
  ],
  homework: "Пересказ текста «Business Communication Basics» с использованием слов урока.",
  discussion: [
    "What is business communication?",
    "What is the structure of a business letter?",
    "What must you do before a telephone call?",
    "What makes a meeting good?",
    "Why must radio communication at sea be short and clear?"
  ],
  /* Interactive tasks: 36 points total. Grade: 90–100% = 5, 75–89% = 4, 60–74% = 3, <60% = 2.
     Split: True/False 6, Matching 6, Diagram 6, Fill-the-gaps 4, Quiz 4, Logbook cloze 4, Find-the-mistake 3, Listen-and-choose 3. */
  tasks: {
    maxScore: 36,
    trueFalse: [
      { s: "Business communication is the exchange of information at work.", a: true },
      { s: "A business letter begins with a greeting.", a: true },
      { s: "A good meeting has no agenda.", a: false },
      { s: "At sea, business communication is often done by radio.", a: true },
      { s: "Politeness is not important in business.", a: false },
      { s: "Good communication prevents mistakes.", a: true }
    ],
    matching: [
      { word: "agenda", def: "a list of things to discuss at a meeting" },
      { word: "negotiation", def: "talks in which two sides try to reach an agreement" },
      { word: "colleague", def: "a person you work with" },
      { word: "greeting", def: "the first polite words of a letter or a conversation" },
      { word: "to confirm", def: "to say that something is true or that you agree" },
      { word: "to arrange a meeting", def: "to organise a meeting, to agree on its time and place" }
    ],
    diagram: {
      title: "Деловое общение",
      markers: ["greeting", "email", "meeting", "agenda", "negotiation", "agreement"],
      options: ["greeting", "email", "meeting", "agenda", "negotiation", "agreement", "colleague", "message"]
    },
    gaps: [
      { parts: ["A business letter or an email has a clear ", "."], options: ["structure", "agenda", "greeting"], answer: "structure" },
      { parts: ["It begins with a ", ", then it states the purpose of the message."], options: ["greeting", "meeting", "negotiation"], answer: "greeting" },
      { parts: ["A good meeting has an ", ", it starts and ends on time."], options: ["agenda", "letter", "message"], answer: "agenda" },
      { parts: ["Each side listens to the other, asks questions, offers something and looks for a ", " that is good for both sides."], options: ["solution", "greeting", "email"], answer: "solution" }
    ],
    quiz: [
      { q: "What does a business letter begin with?", options: ["An agenda", "A greeting", "A negotiation", "A telephone call"], answer: 1 },
      { q: "What is an agenda?", options: ["A list of things to discuss at a meeting", "A polite closing", "A radio message", "A record of decisions"], answer: 0 },
      { q: "Who writes the minutes of a meeting?", options: ["One person at the meeting", "Everybody at the meeting", "Nobody", "The secretary of the company"], answer: 0 },
      { q: "Why must the language of radio communication at sea be short and clear?", options: ["Because a mistake can be dangerous", "Because the radio is slow", "Because seafarers like short words", "Because the captain orders it"], answer: 0 }
    ],
    logbook: {
      heading: "11:00 UTC — SHIP'S OFFICE: BUSINESS CORRESPONDENCE",
      parts: ["The Master received an ", "{0}", " from the agent with the berthing plan. He wrote a polite reply, confirmed the time of arrival and asked the agent to ", "{1}", " a meeting with the port authorities. The ", "{2}", " of the meeting was the cargo plan and the crew list. After the meeting, the Chief Officer wrote the ", "{3}", " — a short record of the decisions."],
      gaps: [
        { options: ["email", "agenda", "negotiation"], answer: "email" },
        { options: ["arrange", "discuss", "confirm"], answer: "arrange" },
        { options: ["agenda", "greeting", "letter"], answer: "agenda" },
        { options: ["minutes", "message", "agreement"], answer: "minutes" }
      ]
    },
    findError: [
      { text: "A business letter or an email has a clear structure. It begins with an agenda, then it states the purpose of the message.", wrong: "agenda", options: ["greeting", "meeting", "negotiation"], answer: 0 },
      { text: "A good meeting has a greeting, it starts and ends on time, and one person writes the minutes.", wrong: "greeting", options: ["agenda", "letter", "email"], answer: 0 },
      { text: "Negotiations are talks in which two sides try to reach a greeting.", wrong: "greeting", options: ["agreement", "message", "meeting"], answer: 0 }
    ]
  },
  /* Site photos: [file, caption] per slot. Same photos as the presentation. */
  photos: {
    hero: ["business-meeting.jpg", "business meeting — деловая встреча"],
    spread: ["conference.jpg", "conference — конференция"],
    vocabSide: ["handshake.jpg", "handshake — рукопожатие"],
    s2: [["laptop-email.jpg", "email — электронное письмо"], ["office-call.jpg", "telephone call — телефонный звонок"]],
    s3: [["negotiation.jpg", "negotiation — переговоры"], ["business-meeting.jpg", "business meeting"]],
    s4: [["laptop-email.jpg", "email — электронное письмо"], ["handshake.jpg", "handshake — рукопожатие"]],
    s5: [["conference.jpg", "conference — конференция"], ["negotiation.jpg", "negotiation — переговоры"]],
    s6: [["office-call.jpg", "telephone call — телефонный звонок"], ["business-meeting.jpg", "business meeting"]]
  },
  pull: "“Good communication prevents mistakes.”",
  slideTitles: {
    s2: "letters and emails — письма",
    s3: "calls and meetings — звонки и совещания",
    s4: "letters and calls",
    s5: "meetings and negotiations",
    s6: "communication at sea — связь в море"
  },
  /* Remote copies of the same photos (Wikimedia Commons). */
  photoRemote: {
    "business-meeting.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6d/Business_breakfast_meeting._%2854641476579%29.jpg/1920px-Business_breakfast_meeting._%2854641476579%29.jpg",
    "conference.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6b/63rd_General_Conference_%2801117619%29_%2848743381991%29.jpg/1920px-63rd_General_Conference_%2801117619%29_%2848743381991%29.jpg",
    "handshake.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cd/Business_man_and_woman_handshake_in_work_office.jpg/1920px-Business_man_and_woman_handshake_in_work_office.jpg",
    "laptop-email.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f0/Person_writing_in_notebook_while_using_laptop_at_a_modern_workspace.jpg/1920px-Person_writing_in_notebook_while_using_laptop_at_a_modern_workspace.jpg",
    "negotiation.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cb/Informal_meeting_of_environment_ministers._Round_table_Archie_Young_and_Norbert_Kurilla_%2835743458402%29.jpg/1920px-Informal_meeting_of_environment_ministers._Round_table_Archie_Young_and_Norbert_Kurilla_%2835743458402%29.jpg",
    "office-call.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/ba/Woman_on_phone_in_home_office_during_the_day_discussing_work_and_using_a_laptop_while_sitting_at_a_table_with_fruit.jpg/1920px-Woman_on_phone_in_home_office_during_the_day_discussing_work_and_using_a_laptop_while_sitting_at_a_table_with_fruit.jpg"
  }
};
