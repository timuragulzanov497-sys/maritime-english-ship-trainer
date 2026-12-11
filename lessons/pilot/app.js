/* Maritime English — teacher site (47 lessons: 1st course, ОУД.06, 14 topics;
   2nd course, СГ.02, 33 topics 1.1–3.19).
   Backend: Cloudflare Worker + KV when ME_API_BASE is set (see worker/README.md).
   Without it the site runs in clearly labelled DEMO mode: sessions and results
   live only in this browser (localStorage) and are NOT shared with other devices.
   Lesson data: pilot data.js (1.6, loaded by index.html) + lessons/<code>/data.js,
   loaded on demand when a lesson route opens. */
(function () {
  "use strict";

  /* ---------- lesson registry ---------- */
  var LESSONS = [
    { id: "education", course: "2", code: "1.1", titleEn: "Education", titleRu: "Образование",
      base: "lessons/1-1/", dataPath: "lessons/1-1/data.js",
      pdf: "Education_Tema_1-1.pdf", pptx: "Education_Tema_1-1.pptx" },
    { id: "russia-cities", course: "2", code: "1.2", titleEn: "Russia. Cities", titleRu: "Российская Федерация. Города",
      base: "lessons/1-2/", dataPath: "lessons/1-2/data.js",
      pdf: "Russia_Cities_Tema_1-2.pdf", pptx: "Russia_Cities_Tema_1-2.pptx" },
    { id: "uk-usa", course: "2", code: "1.3", titleEn: "English-Speaking Countries: the UK and the USA", titleRu: "Страны изучаемого языка: Великобритания, США",
      base: "lessons/1-3/", dataPath: "lessons/1-3/data.js",
      pdf: "English_Speaking_Countries_UK_and_USA_Tema_1-3.pdf", pptx: "English_Speaking_Countries_UK_and_USA_Tema_1-3.pptx" },
    { id: "business-communication", course: "2", code: "1.4", titleEn: "Business Communication Basics", titleRu: "Основы делового общения",
      base: "lessons/1-4/", dataPath: "lessons/1-4/data.js",
      pdf: "Business_Communication_Basics_Tema_1-4.pdf", pptx: "Business_Communication_Basics_Tema_1-4.pptx" },
    { id: "voyage-emergency", course: "2", code: "1.5", titleEn: "Voyage. Emergency at Sea", titleRu: "Рейс. Случай в море",
      base: "lessons/1-5/", dataPath: "lessons/1-5/data.js",
      pdf: "Voyage_Emergency_at_Sea_Tema_1-5.pdf", pptx: "Voyage_Emergency_at_Sea_Tema_1-5.pptx" },
    { id: "water-transport", course: "2", code: "1.6", titleEn: "Water Transport and Ships", titleRu: "Водный транспорт и суда",
      base: "", dataPath: "data.js",
      pdf: "Water_Transport_and_Ships_Tema_1-6.pdf", pptx: "Water_Transport_and_Ships_Tema_1-6.pptx" },
    { id: "crew-visit", course: "2", code: "1.7", titleEn: "Ship's Crew. Visiting a Ship", titleRu: "Экипаж судна. Посещение судна",
      base: "lessons/1-7/", dataPath: "lessons/1-7/data.js",
      pdf: "Ships_Crew_and_Visiting_a_Ship_Tema_1-7.pdf", pptx: "Ships_Crew_and_Visiting_a_Ship_Tema_1-7.pptx" },
    { id: "job-market", course: "2", code: "1.8", titleEn: "Labour Market. Employment", titleRu: "Рынок труда, трудоустройство",
      base: "lessons/1-8/", dataPath: "lessons/1-8/data.js",
      pdf: "Labour_Market_and_Employment_Tema_1-8.pdf", pptx: "Labour_Market_and_Employment_Tema_1-8.pptx" },
    { id: "sea-practice", course: "2", code: "2.1", titleEn: "Sea Practice", titleRu: "Плавательная практика",
      base: "lessons/2-1/", dataPath: "lessons/2-1/data.js",
      pdf: "Sea_Practice_Tema_2-1.pdf", pptx: "Sea_Practice_Tema_2-1.pptx" },
    { id: "duties", course: "2", code: "2.2", titleEn: "Duties of the Navigator and the Engineer", titleRu: "Должностные обязанности судоводителя и судомеханика",
      base: "lessons/2-2/", dataPath: "lessons/2-2/data.js",
      pdf: "Duties_of_the_Navigator_and_the_Engineer_Tema_2-2.pdf", pptx: "Duties_of_the_Navigator_and_the_Engineer_Tema_2-2.pptx" },
    { id: "self-development", course: "2", code: "2.3", titleEn: "Professional Self-Development", titleRu: "Саморазвитие в профессии",
      base: "lessons/2-3/", dataPath: "lessons/2-3/data.js",
      pdf: "Professional_Self-Development_Tema_2-3.pdf", pptx: "Professional_Self-Development_Tema_2-3.pptx" },
    { id: "helm-orders", course: "2", code: "2.4", titleEn: "Helm and Engine Orders", titleRu: "Команды на руль. Команды в машину",
      base: "lessons/2-4/", dataPath: "lessons/2-4/data.js",
      pdf: "Helm_and_Engine_Orders_Tema_2-4.pdf", pptx: "Helm_and_Engine_Orders_Tema_2-4.pptx" },
    { id: "pilot", course: "2", code: "2.5", titleEn: "Taking the Pilot on Board", titleRu: "Приём лоцмана на борт",
      base: "lessons/2-5/", dataPath: "lessons/2-5/data.js",
      pdf: "Taking_the_Pilot_on_Board_Tema_2-5.pdf", pptx: "Taking_the_Pilot_on_Board_Tema_2-5.pptx" },
    { id: "anchoring-orders", course: "2", code: "2.6", titleEn: "Anchoring and Mooring Orders", titleRu: "Команды у якоря. Команды швартовки",
      base: "lessons/2-6/", dataPath: "lessons/2-6/data.js",
      pdf: "Anchoring_and_Mooring_Orders_Tema_2-6.pdf", pptx: "Anchoring_and_Mooring_Orders_Tema_2-6.pptx" },
    { id: "marpol", course: "2", code: "2.7", titleEn: "Environment Protection. MARPOL 73/78", titleRu: "Защита окружающей среды. MARPOL 73/78",
      base: "lessons/2-7/", dataPath: "lessons/2-7/data.js",
      pdf: "Environment_Protection_MARPOL_Tema_2-7.pdf", pptx: "Environment_Protection_MARPOL_Tema_2-7.pptx" },
    { id: "lights", course: "2", code: "3.1", titleEn: "Lights. Abbreviations. English Pilots", titleRu: "Огни. Сокращения. Английские лоции",
      base: "lessons/3-1/", dataPath: "lessons/3-1/data.js",
      pdf: "Lights_Abbreviations_and_English_Pilots_Tema_3-1.pdf", pptx: "Lights_Abbreviations_and_English_Pilots_Tema_3-1.pptx" },
    { id: "anchorages", course: "2", code: "3.2", titleEn: "Anchorages. General Abbreviations", titleRu: "Якорные стоянки. Общие сокращения",
      base: "lessons/3-2/", dataPath: "lessons/3-2/data.js",
      pdf: "Anchorages_and_General_Abbreviations_Tema_3-2.pdf", pptx: "Anchorages_and_General_Abbreviations_Tema_3-2.pptx" },
    { id: "buoys", course: "2", code: "3.3", titleEn: "Buoys and Shore Marks. Abbreviations", titleRu: "Буи и береговые знаки. Сокращения",
      base: "lessons/3-3/", dataPath: "lessons/3-3/data.js",
      pdf: "Buoys_and_Shore_Marks_Tema_3-3.pdf", pptx: "Buoys_and_Shore_Marks_Tema_3-3.pptx" },
    { id: "tides", course: "2", code: "3.4", titleEn: "Tidal Streams", titleRu: "Приливо-отливные течения",
      base: "lessons/3-4/", dataPath: "lessons/3-4/data.js",
      pdf: "Tidal_Streams_Tema_3-4.pdf", pptx: "Tidal_Streams_Tema_3-4.pptx" },
    { id: "dangers-charts", course: "2", code: "3.5", titleEn: "Dangers. Abbreviations. English Charts", titleRu: "Опасности. Сокращения. Английские морские карты",
      base: "lessons/3-5/", dataPath: "lessons/3-5/data.js",
      pdf: "Dangers_Abbreviations_and_English_Charts_Tema_3-5.pdf", pptx: "Dangers_Abbreviations_and_English_Charts_Tema_3-5.pptx" },
    { id: "narrow-channels", course: "2", code: "3.6", titleEn: "Narrow Channels and Canals", titleRu: "Прохождение узкостей и каналов",
      base: "lessons/3-6/", dataPath: "lessons/3-6/data.js",
      pdf: "Narrow_Channels_and_Canals_Tema_3-6.pdf", pptx: "Narrow_Channels_and_Canals_Tema_3-6.pptx" },
    { id: "mooring", course: "2", code: "3.7", titleEn: "Mooring", titleRu: "Швартовка",
      base: "lessons/3-7/", dataPath: "lessons/3-7/data.js",
      pdf: "Mooring_Tema_3-7.pdf", pptx: "Mooring_Tema_3-7.pptx" },
    { id: "towing", course: "2", code: "3.8", titleEn: "Towing", titleRu: "Буксировка",
      base: "lessons/3-8/", dataPath: "lessons/3-8/data.js",
      pdf: "Towing_Tema_3-8.pdf", pptx: "Towing_Tema_3-8.pptx" },
    { id: "cargo-claims", course: "2", code: "3.9", titleEn: "Cargo Work. Claims", titleRu: "Грузовые работы. Приём и сдача груза. Иски и претензии",
      base: "lessons/3-9/", dataPath: "lessons/3-9/data.js",
      pdf: "Cargo_Work_and_Claims_Tema_3.9.pdf", pptx: "Cargo_Work_and_Claims_Tema_3.9.pptx" },
    { id: "sanitary", course: "2", code: "3.10", titleEn: "Sanitary Inspection", titleRu: "Санитарный осмотр судна",
      base: "lessons/3-10/", dataPath: "lessons/3-10/data.js",
      pdf: "Sanitary_Inspection_Tema_3.10.pdf", pptx: "Sanitary_Inspection_Tema_3.10.pptx" },
    { id: "customs", course: "2", code: "3.11", titleEn: "Customs Inspection", titleRu: "Таможенный досмотр судна",
      base: "lessons/3-11/", dataPath: "lessons/3-11/data.js",
      pdf: "Customs_Inspection_Tema_3.11.pdf", pptx: "Customs_Inspection_Tema_3.11.pptx" },
    { id: "innovations", course: "2", code: "3.12", titleEn: "Science and Technology Achievements", titleRu: "Достижения и инновации в науке и технике",
      base: "lessons/3-12/", dataPath: "lessons/3-12/data.js",
      pdf: "Science_and_Technology_Achievements_Tema_3.12.pdf", pptx: "Science_and_Technology_Achievements_Tema_3.12.pptx" },
    { id: "safety", course: "2", code: "3.13", titleEn: "Safety and Labour Protection", titleRu: "Техника безопасности и охрана труда",
      base: "lessons/3-13/", dataPath: "lessons/3-13/data.js",
      pdf: "Safety_and_Labour_Protection_Tema_3.13.pdf", pptx: "Safety_and_Labour_Protection_Tema_3.13.pptx" },
    { id: "engines", course: "2", code: "3.14", titleEn: "Internal Combustion Engines", titleRu: "Двигатели внутреннего сгорания",
      base: "lessons/3-14/", dataPath: "lessons/3-14/data.js",
      pdf: "Internal_Combustion_Engines_Tema_3.14.pdf", pptx: "Internal_Combustion_Engines_Tema_3.14.pptx" },
    { id: "smcp", course: "2", code: "3.16", titleEn: "Standard Marine Communication Phrases (SMCP)", titleRu: "Стандартный морской навигационный словарь-разговорник",
      base: "lessons/3-16/", dataPath: "lessons/3-16/data.js",
      pdf: "Standard_Marine_Communication_Phrases_Tema_3-16.pdf", pptx: "Standard_Marine_Communication_Phrases_Tema_3-16.pptx" },
    { id: "weather", course: "2", code: "3.17", titleEn: "Weather Forecasts", titleRu: "Метеосводки",
      base: "lessons/3-17/", dataPath: "lessons/3-17/data.js",
      pdf: "Weather_Forecasts_Tema_3-17.pdf", pptx: "Weather_Forecasts_Tema_3-17.pptx" },
    { id: "port-communication", course: "2", code: "3.18", titleEn: "Business Communication in Port", titleRu: "Деловое общение в порту",
      base: "lessons/3-18/", dataPath: "lessons/3-18/data.js",
      pdf: "Business_Communication_in_Port_Tema_3-18.pdf", pptx: "Business_Communication_in_Port_Tema_3-18.pptx" },
    { id: "correspondence", course: "2", code: "3.19", titleEn: "Business Correspondence. Technical Documentation", titleRu: "Ведение деловой переписки. Техническая документация",
      base: "lessons/3-19/", dataPath: "lessons/3-19/data.js",
      pdf: "Business_Correspondence_and_Technical_Documentation_Tema_3-19.pdf", pptx: "Business_Correspondence_and_Technical_Documentation_Tema_3-19.pptx" },
    { id: "family-life", course: "1", code: "1.1", titleEn: "Family Life. Appearance and Character", titleRu: "Повседневная жизнь семьи. Внешность и характер членов семьи",
      base: "lessons/oud-1-1/", dataPath: "lessons/oud-1-1/data.js",
      pdf: "Family_Life_Tema_1-1.pdf", pptx: "Family_Life_Tema_1-1.pptx" },
    { id: "youth-leisure", course: "1", code: "1.2", titleEn: "Youth and Leisure", titleRu: "Молодёжь в современном обществе. Досуг молодёжи, увлечения и интересы",
      base: "lessons/oud-1-2/", dataPath: "lessons/oud-1-2/data.js",
      pdf: "Youth_and_Leisure_Tema_1-2.pdf", pptx: "Youth_and_Leisure_Tema_1-2.pptx" },
    { id: "housing", course: "1", code: "1.3", titleEn: "Housing in the City and the Country", titleRu: "Условия проживания в городской и сельской местности",
      base: "lessons/oud-1-3/", dataPath: "lessons/oud-1-3/data.js",
      pdf: "Housing_in_the_City_and_the_Country_Tema_1-3.pdf", pptx: "Housing_in_the_City_and_the_Country_Tema_1-3.pptx" },
    { id: "shopping", course: "1", code: "1.4", titleEn: "Shopping: Clothes, Shoes and Food", titleRu: "Покупки: одежда, обувь и продукты питания",
      base: "lessons/oud-1-4/", dataPath: "lessons/oud-1-4/data.js",
      pdf: "Shopping_Clothes_Shoes_and_Food_Tema_1-4.pdf", pptx: "Shopping_Clothes_Shoes_and_Food_Tema_1-4.pptx" },
    { id: "healthy-lifestyle", course: "1", code: "1.5", titleEn: "Healthy Lifestyle and Sport", titleRu: "Здоровый образ жизни и забота о здоровье: сбалансированное питание. Спорт",
      base: "lessons/oud-1-5/", dataPath: "lessons/oud-1-5/data.js",
      pdf: "Healthy_Lifestyle_and_Sport_Tema_1-5.pdf", pptx: "Healthy_Lifestyle_and_Sport_Tema_1-5.pptx" },
    { id: "tourism", course: "1", code: "1.6", titleEn: "Tourism and Holidays", titleRu: "Туризм. Виды отдыха",
      base: "lessons/oud-1-6/", dataPath: "lessons/oud-1-6/data.js",
      pdf: "Tourism_and_Holidays_Tema_1-6.pdf", pptx: "Tourism_and_Holidays_Tema_1-6.pptx" },
    { id: "english-speaking-country", course: "1", code: "1.7", titleEn: "Great Britain", titleRu: "Страна изучаемого языка",
      base: "lessons/oud-1-7/", dataPath: "lessons/oud-1-7/data.js",
      pdf: "Great_Britain_Tema_1-7.pdf", pptx: "Great_Britain_Tema_1-7.pptx" },
    { id: "russia", course: "1", code: "1.8", titleEn: "Russia", titleRu: "Россия",
      base: "lessons/oud-1-8/", dataPath: "lessons/oud-1-8/data.js",
      pdf: "Russia_Tema_1-8.pdf", pptx: "Russia_Tema_1-8.pptx" },
    { id: "people-and-nature", course: "1", code: "1.9", titleEn: "People and Nature", titleRu: "Человек и природа",
      base: "lessons/oud-1-9/", dataPath: "lessons/oud-1-9/data.js",
      pdf: "People_and_Nature_Tema_1-9.pdf", pptx: "People_and_Nature_Tema_1-9.pptx" },
    { id: "navigator-profession", course: "1", code: "2.1", titleEn: "The Navigator's Profession", titleRu: "Профессия «Судоводитель». Занятие в Мореходном колледже. Роль иностранного языка в специальности",
      base: "lessons/oud-2-1/", dataPath: "lessons/oud-2-1/data.js",
      pdf: "The_Navigators_Profession_Tema_2-1.pdf", pptx: "The_Navigators_Profession_Tema_2-1.pptx" },
    { id: "ships-crew", course: "1", code: "2.2", titleEn: "The Ship's Crew", titleRu: "Экипаж судна",
      base: "lessons/oud-2-2/", dataPath: "lessons/oud-2-2/data.js",
      pdf: "The_Ships_Crew_Tema_2-2.pdf", pptx: "The_Ships_Crew_Tema_2-2.pptx" },
    { id: "visiting-a-ship", course: "1", code: "2.3", titleEn: "Visiting a Ship", titleRu: "Посещение судна",
      base: "lessons/oud-2-3/", dataPath: "lessons/oud-2-3/data.js",
      pdf: "Visiting_a_Ship_Tema_2-3.pdf", pptx: "Visiting_a_Ship_Tema_2-3.pptx" },
    { id: "sea-training", course: "1", code: "2.4", titleEn: "Sea Training Practice", titleRu: "Плавательная практика",
      base: "lessons/oud-2-4/", dataPath: "lessons/oud-2-4/data.js",
      pdf: "Sea_Training_Practice_Tema_2-4.pdf", pptx: "Sea_Training_Practice_Tema_2-4.pptx" },
    { id: "types-of-ships", course: "1", code: "2.5", titleEn: "Types of Ships", titleRu: "Типы судов",
      base: "lessons/oud-2-5/", dataPath: "lessons/oud-2-5/data.js",
      pdf: "Types_of_Ships_Tema_2-5.pdf", pptx: "Types_of_Ships_Tema_2-5.pptx" }
  ];
  function lessonById(id) {
    for (var i = 0; i < LESSONS.length; i++) if (LESSONS[i].id === id) return LESSONS[i];
    return LESSONS[0];
  }

  var PILOT_DATA = window.ME_DATA; /* 1.6, loaded by index.html; holds topicsSoon */
  var lessonCache = { "water-transport": PILOT_DATA };
  var D = PILOT_DATA;   /* active lesson data */
  var CUR = LESSONS[0]; /* active lesson registry entry */
  var app = document.getElementById("app");
  var lessonLoad = 0;
  app.addEventListener('error', function (event) {
    var img = event.target;
    if (img.tagName !== 'IMG' || img.dataset.fallback) return;
    img.dataset.fallback = 'true';
    img.src = 'assets/image-unavailable.svg';
  }, true);

  function setLesson(L, data) {
    CUR = L; D = data; D._base = L.base;
  }
  function loadLesson(id, cb) {
    var ticket = ++lessonLoad;
    var L = lessonById(id);
    if (lessonCache[id]) { setLesson(L, lessonCache[id]); cb(); return; }
    var s = document.createElement("script");
    s.src = L.dataPath;
    s.onload = function () { lessonCache[id] = window.ME_DATA; if (ticket !== lessonLoad) return; setLesson(L, window.ME_DATA); cb(); };
    s.onerror = function () { alert("Не удалось загрузить урок " + L.code + "."); };
    document.head.appendChild(s);
  }
  /* Path inside the active lesson folder ("" for the pilot at the root). */
  function res(p) { return (D._base || "") + p; }

  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  /* Photos: local assets/ normally; the same Wikimedia Commons files when the
     site runs on *.vercel.app or *.pages.dev (local assets are not in the
     git deploy yet). */
  function photoURL(file) {
    var remote = (D.photoRemote || {})[file];
    if (remote) return remote;
    return res("assets/" + file);
  }
  /* Speech fallback: if an mp3 file is missing (e.g. the Vercel deploy without
     local audio), read the words with the browser's own English voice instead
     of failing silently. Labelled as such wherever it is used. */
  function speakText(text, btn) {
    if (!("speechSynthesis" in window)) { alert("В этом браузере нет синтеза речи, а файл озвучки недоступен."); return; }
    window.speechSynthesis.cancel();
    var parts = String(text).match(/[^.!?]+[.!?]+/g) || [text];
    var i = 0;
    function next() {
      if (i >= parts.length) { if (btn) btn.textContent = "▶ Слушать голосом браузера"; return; }
      var u = new SpeechSynthesisUtterance(parts[i].trim());
      u.lang = "en-GB"; u.rate = 0.9;
      u.onend = function () { i++; next(); };
      u.onerror = function () { if (btn) btn.textContent = "▶ Слушать голосом браузера"; };
      window.speechSynthesis.speak(u);
    }
    if (btn) btn.textContent = "❚❚ Стоп";
    next();
    if (btn) btn.onclick = function () { window.speechSynthesis.cancel(); btn.textContent = "▶ Слушать голосом браузера"; btn.onclick = function () { speakText(text, btn); }; };
  }
  function apiBase() {
    return (localStorage.getItem("me_api_base") || window.ME_API_BASE || "").replace(/\/$/, "");
  }
  function isLive() { return !!apiBase(); }

  /* ---------- backend adapter ---------- */
  function demoKey(k) { return "me_demo_" + k; }
  function demoSessions() {
    try { return JSON.parse(localStorage.getItem(demoKey("sessions")) || "{}"); } catch (e) { return {}; }
  }
  function demoSaveSessions(o) { localStorage.setItem(demoKey("sessions"), JSON.stringify(o)); }
  function demoResults(code) {
    try { return JSON.parse(localStorage.getItem(demoKey("results_" + code)) || "[]"); } catch (e) { return []; }
  }
  function demoSaveResults(code, arr) { localStorage.setItem(demoKey("results_" + code), JSON.stringify(arr)); }
  function demoProgress(code) {
    try { return JSON.parse(localStorage.getItem(demoKey("progress_" + code)) || "[]"); } catch (e) { return []; }
  }
  function demoSaveProgress(code, arr) { localStorage.setItem(demoKey("progress_" + code), JSON.stringify(arr)); }

  function genCode() {
    var chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789", out = "";
    for (var i = 0; i < 6; i++) out += chars[Math.floor(Math.random() * chars.length)];
    return out;
  }
  var Backend = {
    mode: function () { return isLive() ? "live" : "demo"; },
    createSession: function (topic) {
      if (isLive()) {
        var secret = prompt('Введите ключ преподавателя для создания урока:');
        if (!secret) return Promise.reject(new Error('Ключ преподавателя не введён'));
        return fetch(apiBase() + "/api/session", { method: "POST", headers: { "Content-Type": "application/json", "Authorization": "Bearer " + secret }, body: JSON.stringify({ topic: topic }) })
          .then(function (r) { if (!r.ok) throw new Error("HTTP " + r.status); return r.json(); })
          .then(function (s) { localStorage.setItem('me_teacher_' + s.code, s.teacherToken); return s; });
      }
      return new Promise(function (res) {
        var code = genCode(), ss = demoSessions();
        ss[code] = { topic: topic, createdAt: Date.now() };
        demoSaveSessions(ss);
        res({ code: code });
      });
    },
    getSession: function (code) {
      if (isLive()) {
        return fetch(apiBase() + "/api/session/" + code).then(function (r) {
          if (r.status === 404) return null;
          if (!r.ok) throw new Error("HTTP " + r.status);
          return r.json();
        });
      }
      return Promise.resolve(demoSessions()[code] || null);
    },
    submitResult: function (code, result) {
      if (isLive()) {
        return fetch(apiBase() + "/api/session/" + code + "/submit", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(result) })
          .then(function (r) { if (!r.ok) throw new Error("HTTP " + r.status); return r.json(); });
      }
      return new Promise(function (res) {
        var arr = demoResults(code);
        result.id = "r" + Date.now() + Math.floor(Math.random() * 1000);
        result.submittedAt = new Date().toISOString();
        arr.push(result); demoSaveResults(code, arr);
        res({ ok: true });
      });
    },
    listResults: function (code) {
      if (isLive()) {
        return fetch(apiBase() + "/api/session/" + code + "/results", {headers: teacherHeaders(code)}).then(function (r) {
          if (!r.ok) throw new Error("HTTP " + r.status); return r.json();
        });
      }
      return Promise.resolve(demoResults(code));
    },
    /* Live progress: upsert one student's progress record (keyed by
       surname+group), list all progress records for a session. Demo mode
       keeps them in localStorage, same browser only. */
    saveProgress: function (code, progress) {
      if (isLive()) {
        return fetch(apiBase() + "/api/session/" + code + "/progress", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(progress) })
          .then(function (r) { if (!r.ok) throw new Error("HTTP " + r.status); return r.json(); });
      }
      return new Promise(function (res) {
        var arr = demoProgress(code), found = false;
        for (var i = 0; i < arr.length; i++) {
          if (arr[i].surname === progress.surname && arr[i].group === progress.group) { arr[i] = progress; found = true; break; }
        }
        if (!found) arr.push(progress);
        demoSaveProgress(code, arr);
        res({ ok: true });
      });
    },
    listProgress: function (code) {
      if (isLive()) {
        return fetch(apiBase() + "/api/session/" + code + "/progress", {headers: teacherHeaders(code)}).then(function (r) {
          if (!r.ok) throw new Error("HTTP " + r.status); return r.json();
        });
      }
      return Promise.resolve(demoProgress(code));
    },
    finishSession: function (code) {
      if (isLive()) {
        return fetch(apiBase() + "/api/session/" + code, { method: "DELETE", headers: teacherHeaders(code) }).then(function (r) {
          if (!r.ok && r.status !== 404) throw new Error("HTTP " + r.status); return { ok: true };
        });
      }
      return new Promise(function (res) {
        var ss = demoSessions(); delete ss[code]; demoSaveSessions(ss);
        localStorage.removeItem(demoKey("results_" + code));
        localStorage.removeItem(demoKey("progress_" + code));
        res({ ok: true });
      });
    }
  };

  /* ---------- shared bits ---------- */
  function gradeOf(pct) {
    if (pct >= 90) return 5; if (pct >= 75) return 4; if (pct >= 60) return 3; return 2;
  }
  function playAudio(src, btn, fallbackText) {
    var a = new Audio(src);
    if (btn) { btn.textContent = "❚❚"; a.onended = function () { btn.textContent = "▶"; }; }
    a.onerror = function () {
      if (btn) btn.textContent = "▶";
      if (fallbackText) speakText(fallbackText, btn);
    };
    a.play().catch(function () {
      if (btn) btn.textContent = "▶";
      if (fallbackText) speakText(fallbackText, btn);
    });
  }

  /* ---------- slides (same 8 as the PDF) ---------- */
  function slideTitleHtml(title) {
    /* Last word of the English title gets the red underline. */
    var words = String(title).split(" ");
    var last = words.pop();
    var head = words.join(" ");
    return (head ? esc(head) + " " : "") + '<span class="u-red">' + esc(last) + "</span>";
  }
  function photoFigure(ph) {
    return '<figure><img src="' + photoURL(ph[0]) + '" alt="' + esc(ph[1]) + '"><figcaption>' + esc(ph[1]) + '</figcaption></figure>';
  }
  function slideHTML(n) {
    var t = D.topic;
    var ph = D.photos;
    if (n === 1) return '<div class="slide-head"><div class="kicker">' + esc(t.course || "") + '</div><h3>' + slideTitleHtml(t.titleEn) + '</h3></div>' +
      '<div class="slide-body"><p class="en"><b>' + esc(t.titleRu) + '.</b> Тема ' + esc(t.code) + ' • Специальность 26.02.03 Судовождение</p>' +
      '<img class="hero" src="' + photoURL(ph.hero[0]) + '" alt="' + esc(ph.hero[1]) + '">' +
      '<h3 style="margin-top:16px">Цели урока</h3><p class="en">' + D.goals.map(function (g, i) { return (i + 1) + '. ' + esc(g); }).join("<br>") + '</p></div>';
    if (n === 2) return '<div class="slide-head"><div class="kicker">Vocabulary • Слова урока</div><h3>' + esc(D.slideTitles.s2) + '</h3></div>' +
      '<div class="slide-body">' + vocabRows(0, 6) +
      '<div class="photo-row">' + ph.s2.map(photoFigure).join("") + '</div></div>';
    if (n === 3) return '<div class="slide-head"><div class="kicker">Vocabulary • Слова урока</div><h3>' + esc(D.slideTitles.s3) + '</h3></div>' +
      '<div class="slide-body">' + vocabRows(6, 16) +
      '<h3 style="margin-top:14px">' + esc((D.tasks.diagram && D.tasks.diagram.title) || "Ключевые понятия") + '</h3>' + topicSVG(false) +
      '<div class="photo-row">' + ph.s3.map(photoFigure).join("") + '</div></div>';
    if (n === 4) return textSlide(4, "Текст, часть 1 — " + D.slideTitles.s4, [0, 1], ph.s4);
    if (n === 5) return textSlide(5, "Текст, часть 2 — " + D.slideTitles.s5, [2, 3], ph.s5);
    if (n === 6) return textSlide(6, "Текст, часть 3 — " + D.slideTitles.s6, [4, 5, 6, 7, 8], ph.s6);
    if (n === 7) {
      var tk = D.tasks;
      var feN = (tk.findError && tk.findError.length) || 3;
      var taskRows = [
        ["1. True or False?", tk.trueFalse.length],
        ["2. Сопоставь слово и значение", tk.matching.length],
        ["3. " + ((tk.diagram && tk.diagram.title) || "Схема"), tk.diagram.markers.length],
        ["4. Заполни пропуски", tk.gaps.length],
        ["5. Квиз — выбери ответ", tk.quiz.length],
        ["6. Логбук — выбери слово", tk.logbook.gaps.length],
        ["7. Найди ошибку", feN],
        ["8. Послушай и выбери", 3]
      ];
      return '<div class="slide-head"><div class="kicker">Tasks • Задания на уроке</div><h3>Задания — ' + tk.maxScore + ' баллов</h3></div>' +
        '<div class="slide-body">' + taskRows.map(function (r) {
          return '<p class="en">' + esc(r[0]) + ' — <b>' + r[1] + (r[1] === 1 ? ' балл' : (r[1] >= 2 && r[1] <= 4 ? ' балла' : ' баллов')) + '</b></p>';
        }).join("") +
        '<p class="en"><b>Всего: ' + tk.maxScore + ' баллов.</b></p>' +
        '<p class="muted">Оценка: 90–100% = 5, 75–89% = 4, 60–74% = 3, меньше 60% = 2.</p><h3>Обсуждение — Discussion</h3>' +
        D.discussion.map(function (q, i) { return '<p class="en">' + (i + 1) + '. ' + esc(q) + '</p>'; }).join("") +
        '</div>';
    }
    return '<div class="slide-head"><div class="kicker">Итог урока • Learning outcomes</div><h3>Что должен освоить курсант</h3></div>' +
      '<div class="slide-body">' + D.outcomes.map(function (o, i) {
        return '<div class="outcome-row"><span class="vnum">0' + (i + 1) + '</span><div><b>' + esc(o.title) + '</b><br>' + esc(o.desc) + '</div></div>';
      }).join("") +
      '<div class="homework-bar"><b>Домашнее задание</b><br>' + esc(D.homework) + '</div></div>';
  }
  function vocabRows(a, b) {
    return D.vocab.slice(a, b).map(function (v, i) {
      var num = ("0" + (a + i + 1)).slice(-2);
      return '<div class="vrow"><span class="vnum">' + num + '</span><span class="vcell"><b class="ven">' + esc(v.en) + '</b>' +
        (v.tr ? '<span class="vtr">' + esc(v.tr) + '</span>' : '') +
        (v.def ? '<span class="vdef">' + esc(v.def) + '</span>' : '') + '</span><span class="vru">' + esc(v.ru) + '</span>' +
        '<button class="play-btn" data-audio="' + esc(res(v.audio)) + '" data-word="' + esc(v.en) + '" aria-label="Listen: ' + esc(v.en) + '">▶</button></div>';
    }).join("");
  }
  function textSlide(n, title, paras, photos) {
    var html = '<div class="slide-head"><div class="kicker">Text • Текст урока</div><h3>' + esc(title) + '</h3></div><div class="slide-body">';
    paras.forEach(function (pi) {
      var p = D.text[pi];
      var firstEnd = p.indexOf(". ") + 1;
      html += '<p class="en"><b>' + esc(p.slice(0, firstEnd)) + '</b>' + esc(p.slice(firstEnd)) + '</p>';
    });
    html += '<div class="photo-row">' + photos.map(photoFigure).join("") + '</div></div>';
    return html;
  }
  function topicSVG(interactive, markers) {
    var ship = { bow: [690, 150], stern: [70, 150], hull: [380, 200], deck: [380, 120], propeller: [640, 245], bridge: [545, 55], funnel: [470, 75], anchor: [120, 240] };
    var configs = {
      "crew-visit": { pts: { permission: [120, 85], gangway: [360, 85], "safety briefing": [640, 85], bridge: [120, 215], "engine room": [380, 215], logbook: [640, 215] }, links: [["permission", "gangway"], ["gangway", "safety briefing"], ["safety briefing", "bridge"], ["bridge", "engine room"], ["engine room", "logbook"]] },
      "job-market": { pts: { vacancy: [120, 85], CV: [360, 85], interview: [640, 85], contract: [120, 215], probation: [380, 215], promotion: [640, 215] }, links: [["vacancy", "CV"], ["CV", "interview"], ["interview", "contract"], ["contract", "probation"], ["probation", "promotion"]] },
      "sea-practice": { pts: { "training record book": [120, 85], mentor: [360, 85], "bridge team": [640, 85], chart: [120, 215], mooring: [380, 215], "muster station": [640, 215] }, links: [["training record book", "mentor"], ["mentor", "bridge team"], ["bridge team", "chart"], ["chart", "mooring"], ["mooring", "muster station"]] },
      "education": { pts: { school: [120, 85], academy: [360, 85], semester: [640, 85], examination: [120, 215], diploma: [380, 215], certificate: [640, 215] }, links: [["school", "academy"], ["academy", "semester"], ["semester", "examination"], ["examination", "diploma"], ["diploma", "certificate"]] },
      "russia-cities": { pts: { Moscow: [120, 85], "Saint Petersburg": [360, 85], Kazan: [640, 85], Astrakhan: [120, 215], Volga: [380, 215], "Caspian Sea": [640, 215] }, links: [["Moscow", "Saint Petersburg"], ["Saint Petersburg", "Kazan"], ["Kazan", "Astrakhan"], ["Astrakhan", "Volga"], ["Volga", "Caspian Sea"]] },
      "uk-usa": { pts: { London: [120, 85], Thames: [360, 85], Edinburgh: [640, 85], Washington: [120, 215], "New York": [380, 215], "Statue of Liberty": [640, 215] }, links: [["London", "Thames"], ["Thames", "Edinburgh"], ["Edinburgh", "Washington"], ["Washington", "New York"], ["New York", "Statue of Liberty"]] },
      "business-communication": { pts: { greeting: [120, 85], email: [360, 85], meeting: [640, 85], agenda: [120, 215], negotiation: [380, 215], agreement: [640, 215] }, links: [["greeting", "email"], ["email", "meeting"], ["meeting", "agenda"], ["agenda", "negotiation"], ["negotiation", "agreement"]] },
      "voyage-emergency": { pts: { alarm: [120, 85], "muster station": [360, 85], lifeboat: [640, 85], "life raft": [120, 215], "distress signal": [380, 215], Mayday: [640, 215] }, links: [["alarm", "muster station"], ["muster station", "lifeboat"], ["lifeboat", "life raft"], ["life raft", "distress signal"], ["distress signal", "Mayday"]] },
      "duties": { pts: { duty: [120, 85], navigation: [360, 85], "cargo operations": [640, 85], "engine room": [120, 215], "to maintain": [380, 215], logbook: [640, 215] }, links: [["duty", "navigation"], ["navigation", "cargo operations"], ["cargo operations", "engine room"], ["engine room", "to maintain"], ["to maintain", "logbook"]] },
      "self-development": { pts: { skill: [120, 85], mentor: [360, 85], simulator: [640, 85], manual: [120, 215], goal: [380, 215], "self-assessment": [640, 215] }, links: [["skill", "mentor"], ["mentor", "simulator"], ["simulator", "manual"], ["manual", "goal"], ["goal", "self-assessment"]] },
      "helm-orders": { pts: { "hard a-starboard": [120, 85], steady: [360, 85], midships: [640, 85], "dead slow ahead": [120, 215], "full ahead": [380, 215], "stop engines": [640, 215] }, links: [["hard a-starboard", "steady"], ["steady", "midships"], ["midships", "dead slow ahead"], ["dead slow ahead", "full ahead"], ["full ahead", "stop engines"]] },
      "pilot": { pts: { "pilot boat": [120, 85], "pilot ladder": [360, 85], alongside: [640, 85], "to advise": [120, 215], tug: [380, 215], berth: [640, 215] }, links: [["pilot boat", "pilot ladder"], ["pilot ladder", "alongside"], ["alongside", "to advise"], ["to advise", "tug"], ["tug", "berth"]] },
      "anchoring-orders": { pts: { anchor: [120, 85], windlass: [360, 85], "anchor chain": [640, 85], headline: [120, 215], bollard: [380, 215], "all fast fore and aft": [640, 215] }, links: [["anchor", "windlass"], ["windlass", "anchor chain"], ["anchor chain", "headline"], ["headline", "bollard"], ["bollard", "all fast fore and aft"]] },
      "marpol": { pts: { oil: [120, 85], garbage: [360, 85], sewage: [640, 85], plastic: [120, 215], discharge: [380, 215], "special area": [640, 215] }, links: [["oil", "garbage"], ["garbage", "sewage"], ["sewage", "plastic"], ["plastic", "discharge"], ["discharge", "special area"]] },
      "lights": { pts: { lighthouse: [120, 85], "flashing light": [360, 85], "sector light": [640, 85], "leading lights": [120, 215], "masthead light": [380, 215], "pilot book": [640, 215] }, links: [["lighthouse", "flashing light"], ["flashing light", "sector light"], ["sector light", "leading lights"], ["leading lights", "masthead light"], ["masthead light", "pilot book"]] },
      "anchorages": { pts: { anchorage: [120, 85], anchor: [360, 85], windlass: [640, 85], scope: [120, 215], "anchor watch": [380, 215], "to weigh anchor": [640, 215] }, links: [["anchorage", "anchor"], ["anchor", "windlass"], ["windlass", "scope"], ["scope", "anchor watch"], ["anchor watch", "to weigh anchor"]] },
      "buoys": { pts: { buoy: [120, 85], "port hand mark": [360, 85], "starboard hand mark": [640, 85], "cardinal mark": [120, 215], "safe water mark": [380, 215], topmark: [640, 215] }, links: [["buoy", "port hand mark"], ["port hand mark", "starboard hand mark"], ["starboard hand mark", "cardinal mark"], ["cardinal mark", "safe water mark"], ["safe water mark", "topmark"]] },
      "tides": { pts: { tide: [120, 85], "flood tide": [360, 85], "ebb tide": [640, 85], "slack water": [120, 215], "spring tide": [380, 215], "tide table": [640, 215] }, links: [["tide", "flood tide"], ["flood tide", "ebb tide"], ["ebb tide", "slack water"], ["slack water", "spring tide"], ["spring tide", "tide table"]] },
      "dangers-charts": { pts: { rock: [120, 85], reef: [360, 85], shoal: [640, 85], wreck: [120, 215], "danger line": [380, 215], "under-keel clearance": [640, 215] }, links: [["rock", "reef"], ["reef", "shoal"], ["shoal", "wreck"], ["wreck", "danger line"], ["danger line", "under-keel clearance"]] },
      "narrow-channels": { pts: { canal: [120, 85], lock: [360, 85], convoy: [640, 85], pilotage: [120, 215], "speed limit": [380, 215], "bank effect": [640, 215] }, links: [["canal", "lock"], ["lock", "convoy"], ["convoy", "pilotage"], ["pilotage", "speed limit"], ["speed limit", "bank effect"]] },
      "mooring": { pts: { mooring: [120, 85], "head line": [360, 85], "stern line": [640, 85], spring: [120, 215], bollard: [380, 215], fender: [640, 215] }, links: [["mooring", "head line"], ["head line", "stern line"], ["stern line", "spring"], ["spring", "bollard"], ["bollard", "fender"]] },
      "towing": { pts: { tug: [120, 85], towline: [360, 85], "bollard pull": [640, 85], "dead ship": [120, 215], "towage plan": [380, 215], "escort tug": [640, 215] }, links: [["tug", "towline"], ["towline", "bollard pull"], ["bollard pull", "dead ship"], ["dead ship", "towage plan"], ["towage plan", "escort tug"]] },
      "cargo-claims": { pts: { loading: [120, 85], "bill of lading": [360, 85], discharge: [640, 85], damage: [120, 215], claim: [380, 215], "charter party": [640, 215] }, links: [["loading", "bill of lading"], ["bill of lading", "discharge"], ["discharge", "damage"], ["damage", "claim"], ["claim", "charter party"]] },
      "sanitary": { pts: { quarantine: [120, 85], "free pratique": [360, 85], "health declaration": [640, 85], inspection: [120, 215], deratting: [380, 215], disinfection: [640, 215] }, links: [["quarantine", "free pratique"], ["free pratique", "health declaration"], ["health declaration", "inspection"], ["inspection", "deratting"], ["deratting", "disinfection"]] },
      "customs": { pts: { "customs declaration": [120, 85], manifest: [360, 85], inspection: [640, 85], duty: [120, 215], clearance: [380, 215], seizure: [640, 215] }, links: [["customs declaration", "manifest"], ["manifest", "inspection"], ["inspection", "duty"], ["duty", "clearance"], ["clearance", "seizure"]] },
      "innovations": { pts: { sensors: [120, 85], automation: [360, 85], "remote control": [640, 85], ECDIS: [120, 215], satellite: [380, 215], innovation: [640, 215] }, links: [["sensors", "automation"], ["automation", "remote control"], ["remote control", "ECDIS"], ["ECDIS", "satellite"], ["satellite", "innovation"]] },
      "safety": { pts: { PPE: [120, 85], "enclosed space": [360, 85], permit: [640, 85], "risk assessment": [120, 215], drill: [380, 215], "first aid": [640, 215] }, links: [["PPE", "enclosed space"], ["enclosed space", "permit"], ["permit", "risk assessment"], ["risk assessment", "drill"], ["drill", "first aid"]] },
      "engines": { pts: { "fuel injection": [120, 85], crankshaft: [360, 85], piston: [640, 85], cylinder: [120, 215], turbocharger: [380, 215], exhaust: [640, 215] }, links: [["fuel injection", "crankshaft"], ["crankshaft", "piston"], ["piston", "cylinder"], ["cylinder", "turbocharger"], ["turbocharger", "exhaust"]] },
      "smcp": { pts: { "VHF radio": [120, 85], message: [360, 85], tug: [640, 85], ETA: [120, 215], anchor: [380, 215], distress: [640, 215] }, links: [["VHF radio", "message"], ["message", "tug"], ["tug", "ETA"], ["ETA", "anchor"], ["anchor", "distress"]] },
      "weather": { pts: { "weather forecast": [120, 85], wind: [360, 85], barometer: [640, 85], visibility: [120, 215], fog: [380, 215], storm: [640, 215] }, links: [["weather forecast", "wind"], ["wind", "barometer"], ["barometer", "visibility"], ["visibility", "fog"], ["fog", "storm"]] },
      "port-communication": { pts: { "notice of readiness": [120, 85], berth: [360, 85], agent: [640, 85], stevedore: [120, 215], laytime: [380, 215], "letter of protest": [640, 215] }, links: [["notice of readiness", "berth"], ["berth", "agent"], ["agent", "stevedore"], ["stevedore", "laytime"], ["laytime", "letter of protest"]] },
      "correspondence": { pts: { enquiry: [120, 85], quotation: [360, 85], order: [640, 85], "letter of complaint": [120, 215], "letter of protest": [380, 215], manual: [640, 215] }, links: [["enquiry", "quotation"], ["quotation", "order"], ["order", "letter of complaint"], ["letter of complaint", "letter of protest"], ["letter of protest", "manual"]] },
      "family-life": { pts: { parents: [120, 85], mother: [360, 85], father: [640, 85], sister: [120, 215], brother: [380, 215], character: [640, 215] }, links: [["parents", "mother"], ["mother", "father"], ["father", "sister"], ["sister", "brother"], ["brother", "character"]] },
      "youth-leisure": { pts: { friends: [120, 85], hobby: [360, 85], music: [640, 85], sport: [120, 215], cinema: [380, 215], "free time": [640, 215] }, links: [["friends", "hobby"], ["hobby", "music"], ["music", "sport"], ["sport", "cinema"], ["cinema", "free time"]] },
      "housing": { pts: { city: [120, 85], village: [360, 85], flat: [640, 85], house: [120, 215], street: [380, 215], neighbours: [640, 215] }, links: [["city", "village"], ["village", "flat"], ["flat", "house"], ["house", "street"], ["street", "neighbours"]] },
      "shopping": { pts: { shop: [120, 85], clothes: [360, 85], shoes: [640, 85], food: [120, 215], price: [380, 215], market: [640, 215] }, links: [["shop", "clothes"], ["clothes", "shoes"], ["shoes", "food"], ["food", "price"], ["price", "market"]] },
      "healthy-lifestyle": { pts: { health: [120, 85], food: [360, 85], sport: [640, 85], sleep: [120, 215], doctor: [380, 215], exercise: [640, 215] }, links: [["health", "food"], ["food", "sport"], ["sport", "sleep"], ["sleep", "doctor"], ["doctor", "exercise"]] },
      "tourism": { pts: { travel: [120, 85], hotel: [360, 85], beach: [640, 85], mountains: [120, 215], tour: [380, 215], holiday: [640, 215] }, links: [["travel", "hotel"], ["hotel", "beach"], ["beach", "mountains"], ["mountains", "tour"], ["tour", "holiday"]] },
      "english-speaking-country": { pts: { London: [120, 85], Thames: [360, 85], museum: [640, 85], university: [120, 215], capital: [380, 215], tradition: [640, 215] }, links: [["London", "Thames"], ["Thames", "museum"], ["museum", "university"], ["university", "capital"], ["capital", "tradition"]] },
      "russia": { pts: { Moscow: [120, 85], Volga: [360, 85], Astrakhan: [640, 85], "Caspian Sea": [120, 215], capital: [380, 215], history: [640, 215] }, links: [["Moscow", "Volga"], ["Volga", "Astrakhan"], ["Astrakhan", "Caspian Sea"], ["Caspian Sea", "capital"], ["capital", "history"]] },
      "people-and-nature": { pts: { nature: [120, 85], river: [360, 85], forest: [640, 85], air: [120, 215], animals: [380, 215], protection: [640, 215] }, links: [["nature", "river"], ["river", "forest"], ["forest", "air"], ["air", "animals"], ["animals", "protection"]] },
      "navigator-profession": { pts: { navigator: [120, 85], college: [360, 85], navigation: [640, 85], English: [120, 215], cadet: [380, 215], profession: [640, 215] }, links: [["navigator", "college"], ["college", "navigation"], ["navigation", "English"], ["English", "cadet"], ["cadet", "profession"]] },
      "ships-crew": { pts: { master: [120, 85], "chief officer": [360, 85], engineer: [640, 85], cook: [120, 215], bosun: [380, 215], crew: [640, 215] }, links: [["master", "chief officer"], ["chief officer", "engineer"], ["engineer", "cook"], ["cook", "bosun"], ["bosun", "crew"]] },
      "visiting-a-ship": { pts: { gangway: [120, 85], permission: [360, 85], bridge: [640, 85], "engine room": [120, 215], logbook: [380, 215], safety: [640, 215] }, links: [["gangway", "permission"], ["permission", "bridge"], ["bridge", "engine room"], ["engine room", "logbook"], ["logbook", "safety"]] },
      "sea-training": { pts: { practice: [120, 85], mentor: [360, 85], watch: [640, 85], logbook: [120, 215], report: [380, 215], certificate: [640, 215] }, links: [["practice", "mentor"], ["mentor", "watch"], ["watch", "logbook"], ["logbook", "report"], ["report", "certificate"]] },
      "types-of-ships": { pts: { tanker: [120, 85], "bulk carrier": [360, 85], "container ship": [640, 85], "passenger ship": [120, 215], tug: [380, 215], "fishing vessel": [640, 215] }, links: [["tanker", "bulk carrier"], ["bulk carrier", "container ship"], ["container ship", "passenger ship"], ["passenger ship", "tug"], ["tug", "fishing vessel"]] }
    };
    var cfg = configs[D.topic.id] || { pts: ship, links: [] };
    var pts = cfg.pts;
    var keys = interactive ? (markers || Object.keys(pts)) : Object.keys(pts);
    var dots = "";
    /* v8: bigger tap targets in the student task view only — interactive
       markers r=14, static slide diagram keeps r=11. */
    var markR = interactive ? 14 : 11;
    var links = (cfg.links || []).map(function (pair) {
      var a = pts[pair[0]], b = pts[pair[1]];
      return '<path d="M' + a[0] + ' ' + a[1] + ' L' + b[0] + ' ' + b[1] + '" stroke="#B23A25" stroke-width="2" stroke-dasharray="5 7" fill="none"></path>';
    }).join("");
    keys.forEach(function (k, i) {
      if (!pts[k]) return;
      if (interactive) {
        dots += '<g class="hot" data-term="' + k + '"><circle cx="' + pts[k][0] + '" cy="' + pts[k][1] + '" r="' + markR + '"></circle>' +
          '<text x="' + pts[k][0] + '" y="' + (pts[k][1] + 5) + '" text-anchor="middle" style="fill:#F6F4EE">' + (i + 1) + '</text></g>';
      } else {
        dots += '<g class="hot" data-term="' + k + '"><circle cx="' + pts[k][0] + '" cy="' + pts[k][1] + '" r="' + markR + '"></circle>' +
          '<text x="' + pts[k][0] + '" y="' + (pts[k][1] + 38) + '" text-anchor="middle">' + esc(k) + '</text></g>';
      }
    });
    if (!cfg.links.length) {
      links = '<path d="M60 130 L640 130 L690 175 L640 225 L80 225 Z" fill="#0F2340"></path>' +
        '<rect x="520" y="55" width="70" height="75" fill="#0F2340"></rect><rect x="450" y="85" width="45" height="45" fill="#B23A25"></rect>' +
        '<circle cx="640" cy="245" r="14" fill="#0F2340"></circle><path d="M120 225 L120 255 M105 240 L135 240" stroke="#0F2340" stroke-width="5" fill="none"></path>';
    }
    return '<svg class="diagram" viewBox="0 0 760 300" role="img" aria-label="' + esc((D.tasks.diagram && D.tasks.diagram.title) || "Lesson diagram") + '">' +
      '<rect x="10" y="10" width="740" height="280" fill="#EAE6DB" stroke="#D8D2C2" rx="4"></rect>' +
      links +
      dots + '</svg>';
  }

  /* PDF/PPTX download links only work where the files/ folder was deployed.
     On http(s), hide them (with a note) when the PDF answers 404. */
  function checkDownloads() {
    if (location.protocol.indexOf("http") !== 0) return;
    fetch((CUR.base || "") + "files/" + CUR.pdf, { method: "HEAD" }).then(function (r) {
      if (r.ok) return;
      document.querySelectorAll(".dl-btn").forEach(function (el) { el.style.display = "none"; });
      document.querySelectorAll(".dl-note").forEach(function (el) { el.style.display = ""; });
    }).catch(function () {
      document.querySelectorAll(".dl-btn").forEach(function (el) { el.style.display = "none"; });
      document.querySelectorAll(".dl-note").forEach(function (el) { el.style.display = ""; });
    });
  }

  /* ---------- home ---------- */
  /* Home page course departments: both collapsed by default so the page
     stays short; state survives re-renders within the session. */
  var openDept = { "1": false, "2": false };

  function renderHome() {
    stopProgressTimer();
    D = PILOT_DATA;
    var firstCourse = LESSONS.filter(function (L) { return L.course === "1"; });
    var secondCourse = LESSONS.filter(function (L) { return L.course === "2"; });
    var first = firstCourse[0] || LESSONS[0];
    CUR = first;
    var activeCodes = LESSONS.map(function (L) { return L.code + " "; });
    var soonRows = "";
    (PILOT_DATA.topicsSoon || []).forEach(function (g) {
      g.items.forEach(function (it) {
        for (var i = 0; i < activeCodes.length; i++) if (it.indexOf(activeCodes[i]) === 0) return;
        soonRows += '<tr><td data-label="тема">' + esc(it) + '</td><td data-label="статус"><span class="muted">скоро</span></td></tr>';
      });
    });
    function lessonRows(list, discipline) {
      return list.map(function (L) {
        return '<tr class="active-row"><td data-label="тема"><b>Тема ' + esc(L.code) + ' — ' + esc(L.titleEn) + '</b><br><span class="muted">' + esc(L.titleRu) + ' · ' + esc(discipline) + '</span></td>' +
          '<td data-label="статус"><a href="#/lesson/' + esc(L.id) + '">открыть урок →</a></td></tr>';
      }).join("");
    }
    var firstRows = lessonRows(firstCourse, "ОУД.06 Иностранный язык");
    var secondRows = lessonRows(secondCourse, "СГ.02 Иностранный язык в профессиональной деятельности");
    function topicsWord(n) {
      var d = n % 10, h = n % 100;
      if (d === 1 && h !== 11) return "тема";
      if (d >= 2 && d <= 4 && (h < 12 || h > 14)) return "темы";
      return "тем";
    }
    function deptSection(key, kicker, title, count, rows) {
      var open = !!openDept[key];
      return '<section class="log-section course-dept">' +
        '<button type="button" class="dept-head" data-dept="' + key + '" aria-expanded="' + (open ? "true" : "false") + '">' +
        '<span class="dept-main"><span class="kicker">' + esc(kicker) + '</span>' +
        '<span class="dept-title">' + esc(title) + '</span>' +
        '<span class="dept-count">' + count + ' ' + topicsWord(count) + '</span></span>' +
        '<span class="dept-chevron" aria-hidden="true">▸</span></button>' +
        '<div class="dept-body"' + (open ? "" : " hidden") + '>' +
        '<table class="log-table"><thead><tr><th>тема</th><th>статус</th></tr></thead><tbody>' +
        rows +
        '</tbody></table></div></section>';
    }
    app.innerHTML =
      '<section class="hero"><div class="hero-panel"><span class="kicker">готовые уроки · 1 и 2 курс</span>' +
      '<h2>maritime english</h2>' +
      '<p>Готовые уроки по темам программы: слайды, вокабуляр с озвучкой, текст с озвучкой.</p>' +
      '<p class="hero-meta">ОУД.06 · СГ.02 · 26.02.03 Судовождение</p>' +
      '<div class="hero-author">Автор-составитель: Нечаева Екатерина Юрьевна, КАМРТ ВГУВТ</div></div>' +
      '<figure class="hero-photo"><img src="' + photoURL('container-ship.jpg') + '" alt="Container ship in port"><figcaption>container ship — контейнеровоз</figcaption></figure></section>' +
      deptSection("1", "журнал тем · оуд.06 иностранный язык", "1 курс", firstCourse.length, firstRows) +
      deptSection("2", "журнал тем · сг.02 иностранный язык в профессиональной деятельности", "2 курс", secondCourse.length, secondRows + soonRows);
    app.querySelectorAll(".dept-head").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var key = btn.getAttribute("data-dept");
        openDept[key] = !openDept[key];
        btn.setAttribute("aria-expanded", openDept[key] ? "true" : "false");
        btn.nextElementSibling.hidden = !openDept[key];
      });
    });
  }

  /* Teacher-only answer key (lesson page only — never rendered on the
     student page). Content-based: correct words/answers, so it stays valid
     no matter how the student page shuffles questions and options. Uses the
     loaded lesson's own data object D, never window.ME_DATA. */
  function teacherAnswerKeyHTML() {
    var tk = D.tasks;
    var h = '<section class="card" id="answerKey"><h3>Ответы к заданиям — только для преподавателя</h3>' +
      '<p><button class="btn small" id="keyToggle">Показать ответы</button></p><div id="keyBody" style="display:none">';
    h += '<p><b>1. True or False?</b></p><ol>' + tk.trueFalse.map(function (q) {
      return '<li>' + esc(q.s) + ' — <b>' + (q.a ? "True" : "False") + '</b></li>';
    }).join("") + '</ol>';
    h += '<p><b>2. Сопоставь слово и значение</b></p><ol>' + tk.matching.map(function (m) {
      return '<li><b>' + esc(m.word) + '</b> — ' + esc(m.def) + '</li>';
    }).join("") + '</ol>';
    h += '<p><b>3. ' + esc((tk.diagram && tk.diagram.title) || "Схема") + '</b></p><ol>' + tk.diagram.markers.map(function (k) {
      return '<li>Маркер №' + (tk.diagram.markers.indexOf(k) + 1) + ' — <b>' + esc(k) + '</b></li>';
    }).join("") + '</ol>';
    h += '<p><b>4. Заполни пропуски</b></p><ol>' + tk.gaps.map(function (g) {
      return '<li>' + esc(g.parts[0]) + '<b>' + esc(g.answer) + '</b>' + esc(g.parts[1]) + '</li>';
    }).join("") + '</ol>';
    h += '<p><b>5. Квиз</b></p><ol>' + tk.quiz.map(function (q) {
      return '<li>' + esc(q.q) + ' — <b>' + esc(q.options[q.answer]) + '</b></li>';
    }).join("") + '</ol>';
    h += '<p><b>6. Логбук</b></p><ol>' + tk.logbook.gaps.map(function (g, i) {
      return '<li>Пропуск №' + (i + 1) + ' — <b>' + esc(g.answer) + '</b></li>';
    }).join("") + '</ol>';
    if (tk.findError && tk.findError.length) {
      h += '<p><b>7. Найди ошибку</b></p><ol>' + tk.findError.map(function (it) {
        return '<li>' + esc(it.text) + ' — неверное слово: <b>' + esc(it.wrong) + '</b>, правильно: <b>' + esc(it.options[it.answer]) + '</b></li>';
      }).join("") + '</ol>';
    } else {
      h += '<p><b>7. Найди ошибку</b></p><p class="muted">Задания этого типа пока не добавлены в материалы урока.</p>';
    }
    h += '<p><b>8. Послушай и выбери</b></p><p class="muted">Три случайных слова из вокабуляра урока (16 слов): правильный ответ — то слово, которое звучит. Слова урока: ' +
      D.vocab.map(function (v) { return esc(v.en); }).join(", ") + '.</p>';
    h += '<p class="muted">Всего: ' + tk.maxScore + ' баллов. Оценка: 90–100% = 5, 75–89% = 4, 60–74% = 3, меньше 60% = 2.</p>';
    return h + '</div></section>';
  }

  /* ---------- teacher lesson ---------- */
  var curSlide = 1, curSession = null, slidesBuilt = false, slideResizeBound = false;
  function renderLesson() {
    stopProgressTimer();
    slidesBuilt = false;
    var t = D.topic;
    var ph = D.photos;
    app.innerHTML =
      '<section class="spread"><div class="spread-text"><span class="kicker">тема ' + esc(t.code) + ' · ' + esc(t.spec) + '</span>' +
      '<h2>' + esc(t.titleEn) + ' — ' + esc(t.titleRu) + '</h2>' +
      '<p class="lede">Цели урока: ' + D.goals.map(esc).join(" ") + '</p>' +
      '<p class="lesson-links"><a class="btn ghost" href="#/">← все темы</a> ' +
      '<a class="btn ghost dl-btn" href="' + esc(res("files/" + CUR.pdf)) + '">Скачать PDF</a> ' +
      '<a class="btn ghost dl-btn" href="' + esc(res("files/" + CUR.pptx)) + '">Скачать PPTX</a><span class="muted dl-note" style="display:none">PDF и PPTX — в папке pres/ проекта.</span></p></div>' +
      '<figure class="spread-photo"><img src="' + photoURL(ph.spread[0]) + '" alt="' + esc(ph.spread[1]) + '"><figcaption>' + esc(ph.spread[1]) + '</figcaption></figure></section>' +
      '<section class="spread"><div class="spread-side"><span class="kicker">слайды урока</span><h3>8 слайдов</h3>' +
      '</div>' +
      '<div class="spread-main"><div class="slide-wrap"><div class="slide" id="slideBox"></div>' +
      '<div class="slide-nav"><button class="btn small" id="prevSlide">← Назад</button>' +
      '<span class="count" id="slideCount"></span>' +
      '<button class="btn small" id="nextSlide">Вперёд →</button></div></div></div></section>' +
      '<section class="spread wide-side"><figure class="spread-photo"><img src="' + photoURL(ph.vocabSide[0]) + '" alt="' + esc(ph.vocabSide[1]) + '"><figcaption>' + esc(ph.vocabSide[1]) + '</figcaption></figure>' +
      '<div><div class="section-head"><span class="kicker">вокабуляр</span><h2>16 слов</h2>' +
      '</div>' +
      '<p><button class="btn ghost small" id="playAllVocab">▶ Прослушать все слова</button></p>' +
      '<div class="vocab-log"><div class="vrow vhead"><span>№</span><span>слово</span><span>перевод</span><span>слушать</span></div>' +
      vocabRows(0, 16) + '</div></div></section>' +
      '<section><div class="section-head"><span class="kicker">текст урока</span><h2>' + esc(t.titleEn.toLowerCase()) + '</h2></div>' +
      '<p class="pull">' + esc(D.pull) + '</p>' +
      '<div class="text-cols"><div>' +
      D.text.slice(0, 4).map(function (p) { return '<p>' + esc(p) + '</p>'; }).join("") + '</div><div>' +
      D.text.slice(4).map(function (p) { return '<p>' + esc(p) + '</p>'; }).join("") + '</div></div>' +
      '<div class="audio-box"><p><b>▶ Озвучка текста</b></p>' +
      '<audio id="fullAudio" controls preload="none" src="' + esc(res(D.textAudio.src)) + '"></audio>' +
      '<p id="audioFallback" style="display:none;margin-top:10px"><button class="btn small" id="speakFull">▶ Слушать голосом браузера</button> <span class="muted">Файл озвучки недоступен в этой копии сайта — текст читает голос браузера.</span></p>' +
      '</div></section>' +
      '<section class="outcomes"><div class="section-head"><span class="kicker">итог урока</span><h2>что должен освоить курсант</h2></div>' +
      D.outcomes.map(function (o, i) { return '<div class="outcome-row"><span class="vnum">0' + (i + 1) + '</span><div><b>' + esc(o.title) + '</b><br>' + esc(o.desc) + '</div></div>'; }).join("") +
      '<p style="margin-top:16px"><b>Домашнее задание:</b> ' + esc(D.homework) + '</p></section>' +
      '<section class="spread" id="sessionCard"><div class="spread-side"><span class="kicker">задания для учеников</span><h3>начать задания</h3>' +
      '</div>' +
      '<div class="spread-main"><p><button class="btn" id="startSession">Начать задания — создать сессию и QR-код</button> ' +
      '<span id="resumeBox"></span></p>' +
      '<div id="sessionBox"></div></div></section>' +
      teacherAnswerKeyHTML() +
      '<div class="closing-bar"><span>maritime english · тема ' + esc(t.code) + ' · ' + esc(t.titleEn.toLowerCase()) + '</span></div>';
    bindSlideNav();
    var keyBtn = document.getElementById("keyToggle");
    if (keyBtn) keyBtn.onclick = function () {
      var body = document.getElementById("keyBody");
      var open = body.style.display === "none";
      body.style.display = open ? "" : "none";
      keyBtn.textContent = open ? "Скрыть ответы" : "Показать ответы";
    };
    document.querySelectorAll(".play-btn").forEach(function (b) {
      b.onclick = function () { playAudio(b.getAttribute("data-audio"), b, b.getAttribute("data-word")); };
    });
    /* Play all 16 vocab words in order, highlighting the current row. */
    var playAllBtn = document.getElementById("playAllVocab");
    if (playAllBtn) playAllBtn.onclick = function () {
      if (playAllBtn.disabled) return;
      var rows = Array.prototype.slice.call(document.querySelectorAll(".vocab-log .vrow:not(.vhead)"));
      var i = 0;
      playAllBtn.disabled = true;
      playAllBtn.textContent = "❚❚ Играет…";
      function next() {
        rows.forEach(function (r) { r.classList.remove("playing"); });
        if (i >= D.vocab.length || i >= rows.length) {
          playAllBtn.disabled = false;
          playAllBtn.textContent = "▶ Прослушать все слова";
          return;
        }
        rows[i].classList.add("playing");
        var a = new Audio(res(D.vocab[i].audio));
        i++;
        a.onended = next;
        a.onerror = next;
        a.play().catch(next);
      }
      next();
    };
    var fa = document.getElementById("fullAudio");
    if (fa) {
      fa.addEventListener("error", function () {
        fa.style.display = "none";
        var fb = document.getElementById("audioFallback");
        if (fb) fb.style.display = "block";
      });
      var sf = document.getElementById("speakFull");
      if (sf) sf.onclick = function () { speakText(D.text.join(" "), sf); };
    }
    checkDownloads();
    document.getElementById("startSession").onclick = startSession;
    var last = null;
    try { last = localStorage.getItem("me_last_session"); } catch (e) {}
    if (last) {
      var rb = document.getElementById("resumeBox");
      rb.innerHTML = '<button class="btn ghost small" id="resumeSession">Продолжить сессию ' + esc(last) + '</button>';
      document.getElementById("resumeSession").onclick = function () {
        Backend.getSession(last).then(function (sess) {
          if (!sess) { alert("Сессия " + last + " уже завершена или истекла."); try { localStorage.removeItem("me_last_session"); } catch (e) {} return; }
          curSession = last;
          document.getElementById("startSession").disabled = true;
          renderSessionBox();
        });
      };
    }
    showSlide(1);
  }
  /* Slides: all 8 are built once when the lesson opens, so switching
     slides only shows/hides them instead of rebuilding the slide and
     re-downloading its photos (that rebuild + photo reload is what made
     the page look like it was restarting). The slide box height follows
     the current slide and glides to it (CSS transition on min-height),
     so there is no empty field under short slides and the nav buttons
     move smoothly instead of jumping. */
  function buildSlides() {
    var box = document.getElementById("slideBox");
    if (!box) return;
    var html = "";
    for (var n = 1; n <= 8; n++) {
      html += '<div class="slide-page" data-slide="' + n + '"' + (n === 1 ? "" : ' style="display:none"') + ">" + slideHTML(n) + "</div>";
    }
    box.innerHTML = html;
    box.querySelectorAll(".play-btn").forEach(function (b) {
      b.onclick = function () { playAudio(b.getAttribute("data-audio"), b, b.getAttribute("data-word")); };
    });
    slidesBuilt = true;
    fitSlideHeight();
    /* Re-measure as photos finish loading and on resize: heights settle
       once images arrive, so the box glides to the true current height. */
    box.querySelectorAll("img").forEach(function (img) {
      img.addEventListener("load", fitSlideHeight);
    });
    setTimeout(fitSlideHeight, 1000);
    if (!slideResizeBound) {
      slideResizeBound = true;
      window.addEventListener("resize", function () { setTimeout(fitSlideHeight, 150); });
    }
  }
  function fitSlideHeight() {
    var box = document.getElementById("slideBox");
    if (!box || !slidesBuilt) return;
    var cur = box.querySelector('.slide-page[data-slide="' + curSlide + '"]');
    if (!cur) return;
    var h = cur.offsetHeight;
    if (h > 0) box.style.minHeight = h + "px";
  }
  function showSlide(n) {
    curSlide = Math.max(1, Math.min(8, n));
    var box = document.getElementById("slideBox");
    if (!box) return;
    if (!slidesBuilt) buildSlides();
    box.querySelectorAll(".slide-page").forEach(function (el) {
      el.style.display = (+el.getAttribute("data-slide") === curSlide) ? "" : "none";
    });
    document.getElementById("slideCount").textContent = "Слайд " + curSlide + " из 8";
    fitSlideHeight();
  }
  function bindSlideNav() {
    document.getElementById("prevSlide").onclick = function () { showSlide(curSlide - 1); };
    document.getElementById("nextSlide").onclick = function () { showSlide(curSlide + 1); };
  }
  function teacherHeaders(code) { return {Authorization: 'Bearer ' + (localStorage.getItem('me_teacher_' + code) || '')}; }
  function studentURL(code) {
    return location.href.split("#")[0] + "#/student/" + code;
  }
  function startSession() {
    var btn = document.getElementById("startSession");
    btn.disabled = true; btn.textContent = "Создание сессии…";
    Backend.createSession(D.topic.id).then(function (s) {
      curSession = s.code;
      try { localStorage.setItem("me_last_session", s.code); } catch (e) {}
      renderSessionBox();
    }).catch(function (e) {
      btn.disabled = false; btn.textContent = "Начать задания — создать сессию и QR-код";
      document.getElementById("sessionBox").innerHTML = '<p class="demo-note">Не удалось создать сессию: ' + esc(e.message) + '. Проверьте адрес Worker в настройках или работайте в демо-режиме.</p>';
    });
  }
  function renderSessionBox() {
    var box = document.getElementById("sessionBox");
    var url = studentURL(curSession);
    box.innerHTML = '<div class="qr-box"><div id="qr"></div><div>' +
      '<p><b>Код сессии:</b></p><p class="code">' + esc(curSession) + '</p>' +
      '<p class="muted">Ученики сканируют QR-код или открывают ссылку:<br><a href="' + esc(url) + '">' + esc(url) + '</a></p>' +
      '<p><button class="btn small" id="refreshGrades">Обновить оценки</button> ' +
      '<button class="btn danger small" id="finishLesson">Завершить урок</button></p>' +
      '<p class="muted">«Завершить урок» удаляет сессию и все оценки (' + Backend.mode() + ' режим). Сессии также удаляются автоматически через 24 часа.</p></div></div>' +
      '<div id="gradesBox"><p class="muted">Оценок пока нет.</p></div>' +
      '<div id="progressBox"></div>';
    try {
      var qr = qrcode(0, "M");
      qr.addData(url); qr.make();
      document.getElementById("qr").innerHTML = qr.createImgTag(5, 8);
    } catch (e) {
      document.getElementById("qr").innerHTML = '<p class="muted">QR-код не построился, используйте ссылку и код выше.</p>';
    }
    document.getElementById("refreshGrades").onclick = function () { loadGrades(); loadProgress(); };
    var finishArmed = false, finishTimer = null;
    document.getElementById("finishLesson").onclick = function () {
      var btn = this;
      if (!finishArmed) {
        finishArmed = true;
        btn.textContent = "Точно завершить? Нажми ещё раз";
        finishTimer = setTimeout(function () {
          finishArmed = false;
          btn.textContent = "Завершить урок";
        }, 4000);
        return;
      }
      clearTimeout(finishTimer);
      finishArmed = false;
      stopProgressTimer();
      Backend.finishSession(curSession).then(function () {
        localStorage.removeItem('me_teacher_' + curSession);
        curSession = null;
        try { localStorage.removeItem("me_last_session"); } catch (e) {}
        document.getElementById("sessionBox").innerHTML = '<p class="muted">Урок завершён, сессия удалена.</p>';
        var b = document.getElementById("startSession");
        b.disabled = false; b.textContent = "Начать задания — создать сессию и QR-код";
      }).catch(function (e) {
        btn.textContent = 'Завершить урок';
        alert('Не удалось завершить урок: ' + e.message);
        progressTimer = setInterval(loadProgress, 15000);
      });
    };
    loadGrades();
    loadProgress();
    stopProgressTimer();
    progressTimer = setInterval(loadProgress, 15000);
  }
  function loadGrades() {
    if (!curSession) return;
    var box = document.getElementById("gradesBox");
    box.innerHTML = '<p class="muted">Загрузка…</p>';
    Backend.listResults(curSession).then(function (rows) {
      if (!rows.length) { box.innerHTML = '<p class="muted">Оценок пока нет.</p>'; return; }
      rows.sort(function (a, b) { return String(a.surname).localeCompare(String(b.surname)); });
      box.innerHTML = '<table class="grades"><tr><th>Фамилия</th><th>Группа</th><th>Баллы</th><th>%</th><th>Оценка</th></tr>' +
        rows.map(function (r) {
          return '<tr><td>' + esc(r.surname) + '</td><td>' + esc(r.group) + '</td><td>' + r.score + ' / ' + r.max + '</td><td>' + r.pct + '%</td>' +
            '<td class="grade' + r.grade + '">' + r.grade + '</td></tr>';
        }).join("") + '</table><p class="muted">Всего сдавших: ' + rows.length + ' • Режим: ' + Backend.mode() + '</p>';
    }).catch(function (e) {
      box.innerHTML = '<p class="demo-note">Не удалось загрузить оценки: ' + esc(e.message) + '</p>';
    });
  }

  /* ---------- teacher live progress ---------- */
  var progressTimer = null;
  function stopProgressTimer() { if (progressTimer) { clearInterval(progressTimer); progressTimer = null; } }
  var PROG_TICKS = [["tf", "True/False"], ["matching", "Сопоставление"], ["diagram", "Схема"], ["gaps", "Пропуски"], ["quiz", "Квиз"], ["logbook", "Логбук"], ["findError", "Найди ошибку"], ["listen", "Послушай"]];
  function loadProgress() {
    if (!curSession) return;
    var box = document.getElementById("progressBox");
    if (!box) return;
    Promise.all([Backend.listProgress(curSession), Backend.listResults(curSession)]).then(function (res) {
      var box2 = document.getElementById("progressBox");
      if (!box2) return;
      var prog = res[0] || [], grades = res[1] || [];
      var head = '<h3 style="margin-top:20px">Прогресс учеников</h3>' +
        (isLive() ? "" : '<p class="muted">Демо-режим: прогресс виден только в этом браузере.</p>');
      if (!prog.length) { box2.innerHTML = head + '<p class="muted">Пока никто не начал задания.</p>'; return; }
      var doneByKey = {};
      grades.forEach(function (r) { doneByKey[r.surname + "|" + r.group] = r; });
      prog.sort(function (a, b) { return (b.updatedAt || 0) - (a.updatedAt || 0); });
      box2.innerHTML = head + prog.map(function (p) {
        var done = doneByKey[p.surname + "|" + p.group];
        var pct = p.total ? Math.round(p.answered / p.total * 100) : 0;
        var ticks = PROG_TICKS.map(function (t) {
          return t[1] + " " + ((p.perTask && p.perTask[t[0]]) || "0");
        }).join(" · ");
        var cur = p.currentTask ? esc(p.currentTask.name) : "";
        return '<div style="border-bottom:1px solid var(--line);padding:12px 0">' +
          '<b>' + esc(p.surname) + '</b> · ' + esc(p.group) +
          (cur ? ' — ' + cur : "") +
          (done ? ' · <b class="grade' + done.grade + '">сдано: ' + done.score + '/' + done.max + ', оценка ' + done.grade + '</b>' : ' · <span class="muted">в работе</span>') +
          '<br><span class="muted">' + p.answered + ' / ' + p.total + '</span>' +
          '<div class="progress" style="margin:8px 0"><div style="width:' + pct + '%"></div></div>' +
          '<p class="muted" style="margin:0">' + esc(ticks) + '</p></div>';
      }).join("");
    }).catch(function (e) {
      var box3 = document.getElementById("progressBox");
      if (box3) box3.innerHTML = '<h3 style="margin-top:20px">Прогресс учеников</h3><p class="demo-note">Не удалось загрузить прогресс: ' + esc(e.message) + '</p>';
    });
  }

  /* ---------- student ---------- */
  var st = null;
  function renderStudent(code) {
    stopProgressTimer();
    Backend.getSession(code).then(function (sess) {
      if (!sess) {
        app.innerHTML = '<div class="card"><h2>Сессия не найдена</h2><p>Код <b>' + esc(code) + '</b> не активен: урок завершён или код введён неверно. Попросите преподавателя показать новый QR-код.</p></div>';
        return;
      }
      loadLesson(sess.topic, function () {
        var t = D.topic;
        app.innerHTML = '<div class="card"><span class="kicker">Задания • Тема ' + esc(t.code) + '</span><h2>' + esc(t.titleEn) + '</h2>' +
          '<p class="muted">' + esc(t.titleRu) + ' • 8 заданий • ' + D.tasks.maxScore + ' баллов • Оценка: 90–100% = 5, 75–89% = 4, 60–74% = 3, меньше 60% = 2.</p></div>' +
          '<div id="studentBox"></div>';
        var box = document.getElementById("studentBox");
        st = { code: code, surname: "", group: "", startedAt: null, submitted: false,
          data: D, /* lesson data captured at task start; scoring/feedback use this, never window.ME_DATA */
          diagramSelected: null, diagramAns: {},
          listen: sess.listen || null,
          att: null /* per-attempt shuffle map, built in renderTasks */ };
        box.innerHTML = '<div class="card"><h2>Кто проходит задания?</h2>' +
          (isLive() ? "" : '<p class="demo-note"><b>ДЕМО-РЕЖИМ.</b> Результаты сохраняются только в этом браузере (демо). На уроке с бэкендом они уйдут преподавателю.</p>') +
          '<label>Фамилия</label><input type="text" id="stSurname" placeholder="Например, Иванов">' +
          '<label>Группа</label><input type="text" id="stGroup" placeholder="Например, 15 ММ">' +
          '<p><button class="btn gold" id="stStart">Начать задания</button></p></div>';
        document.getElementById("stStart").onclick = function () {
          var s = document.getElementById("stSurname").value.trim();
          var g = document.getElementById("stGroup").value.trim();
          if (!s || !g) { alert("Введите фамилию и группу."); return; }
          st.surname = s; st.group = g; st.startedAt = Date.now();
          renderTasks();
        };
      });
    }).catch(function (e) {
      app.innerHTML = '<div class="card"><h2>Ошибка</h2><p>Не удалось проверить сессию: ' + esc(e.message) + '</p></div>';
    });
  }
  /* Lesson data for the student flow: the data object captured when the
     student started the tasks (see the req-8 quirk: window.ME_DATA can stay
     stale after hash-only navigation, so never use it here). */
  function TD() { return (st && st.data) ? st.data : D; }
  /* Fresh Math.random shuffle on every call — no seed, no persistence, so
     every page load reshuffles question and option order. */
  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = a[i]; a[i] = a[j]; a[j] = tmp;
    }
    return a;
  }
  function shuffledIdx(n) {
    var a = [];
    for (var i = 0; i < n; i++) a.push(i);
    return shuffle(a);
  }
  /* Find-the-mistake: highlight the wrong word (it occurs exactly once in
     the sentence, per the data contract). */
  function highlightWrong(text, wrong) {
    var idx = String(text).indexOf(wrong);
    if (idx < 0) return esc(text);
    return esc(text.slice(0, idx)) + '<b style="color:#B23A25;background:#F7E8E4;padding:0 4px;border-radius:3px">' + esc(wrong) + '</b>' + esc(text.slice(idx + wrong.length));
  }
  function renderTasks() {
    var box = document.getElementById("studentBox");
    var tk = TD().tasks;
    /* Per-attempt shuffle map: display order (original indices) and option
       order for every task. Scoring/feedback always resolve through the
       ORIGINAL index, so shuffling never changes the right answer. */
    var att = {
      tfOrder: shuffledIdx(tk.trueFalse.length),
      matchOrder: shuffledIdx(tk.matching.length),
      defOrder: shuffledIdx(tk.matching.length),
      diagOptOrder: shuffle(tk.diagram.options.slice()),
      gapsOrder: shuffledIdx(tk.gaps.length),
      gapsOpt: {},
      quizOrder: shuffledIdx(tk.quiz.length),
      quizOpt: {},
      logOpt: {},
      feOrder: [],
      feOpt: {},
      listen: []
    };
    tk.gaps.forEach(function (g, i) { att.gapsOpt[i] = shuffle(g.options.slice()); });
    tk.quiz.forEach(function (q, i) { att.quizOpt[i] = shuffledIdx(q.options.length); });
    tk.logbook.gaps.forEach(function (g, i) { att.logOpt[i] = shuffle(g.options.slice()); });
    if (tk.findError) {
      att.feOrder = shuffledIdx(tk.findError.length);
      tk.findError.forEach(function (it, i) { att.feOpt[i] = shuffledIdx(it.options.length); });
    }
    /* Listen-and-choose: 3 random words from the lesson's 16 vocab entries;
       each item plays that word's own mp3, options = the word + 2 random
       distractors from the same vocab list. No data.js entry needed. */
    (st.listen || shuffledIdx(TD().vocab.length).slice(0, 3)).forEach(function (wi) {
      var distract = shuffledIdx(TD().vocab.length).filter(function (x) { return x !== wi; }).slice(0, 2);
      att.listen.push({ wordIdx: wi, options: shuffle([wi].concat(distract)) });
    });
    st.att = att;

    var tf = att.tfOrder.map(function (orig, d) {
      var q = tk.trueFalse[orig];
      return '<div class="tf-row" data-tf-row="' + orig + '"><span>' + (d + 1) + '. ' + esc(q.s) + '</span><span class="opts">' +
        '<label><input type="radio" name="tf' + orig + '" value="true"> True</label>' +
        '<label><input type="radio" name="tf' + orig + '" value="false"> False</label></span></div>';
    }).join("");
    var defs = att.defOrder.map(function (orig) { return tk.matching[orig].def; });
    var match = att.matchOrder.map(function (orig) {
      var m = tk.matching[orig];
      return '<div class="match-row" data-match-row="' + orig + '"><b>' + esc(m.word) + '</b><select data-match="' + orig + '">' +
        '<option value="">— выбери значение —</option>' +
        defs.map(function (d) { return '<option value="' + esc(d) + '">' + esc(d) + '</option>'; }).join("") + '</select></div>';
    }).join("");
    var gaps = att.gapsOrder.map(function (orig, d) {
      var g = tk.gaps[orig];
      return '<p class="en" data-gap-row="' + orig + '">' + (d + 1) + '. ' + esc(g.parts[0]) +
        '<select data-gap="' + orig + '"><option value="">…</option>' + att.gapsOpt[orig].map(function (o) { return '<option>' + esc(o) + '</option>'; }).join("") + '</select>' +
        esc(g.parts[1]) + '</p>';
    }).join("");
    var quiz = att.quizOrder.map(function (orig, d) {
      var q = tk.quiz[orig];
      return '<div class="quiz-q" data-quiz-row="' + orig + '"><b>' + (d + 1) + '. ' + esc(q.q) + '</b>' +
        att.quizOpt[orig].map(function (oi) {
          return '<label><input type="radio" name="quiz' + orig + '" value="' + oi + '"> ' + esc(q.options[oi]) + '</label>';
        }).join("") + '</div>';
    }).join("");
    var lb = tk.logbook;
    var lbParts = lb.parts.map(function (p) {
      var m = /^\{(\d+)\}$/.exec(p);
      if (!m) return esc(p);
      var gi = parseInt(m[1], 10);
      return '<select data-log="' + gi + '"><option value="">—</option>' +
        att.logOpt[gi].map(function (o) { return '<option>' + esc(o) + '</option>'; }).join("") + '</select>';
    }).join("");
    var diag = tk.diagram;
    var diagList = diag.markers.map(function (k, i) {
      return '<p class="muted" data-diag-item="' + esc(k) + '">Маркер №' + (i + 1) + ' — …</p>';
    }).join("");
    var feBlock = "";
    if (tk.findError) {
      var fe = att.feOrder.map(function (orig, d) {
        var it = tk.findError[orig];
        return '<div class="quiz-q" data-fe-row="' + orig + '"><b>' + (d + 1) + '. ' + highlightWrong(it.text, it.wrong) + '</b>' +
          '<p class="muted" style="margin:6px 0">Выделенное слово неверное — выбери слово, которое должно стоять вместо него.</p>' +
          att.feOpt[orig].map(function (oi) {
            return '<label><input type="radio" name="fe' + orig + '" value="' + oi + '"> ' + esc(it.options[oi]) + '</label>';
          }).join("") + '</div>';
      }).join("");
      feBlock = '<div class="task"><h3>7. Найди ошибку — 3 балла</h3><p class="task-ru">Прочитай предложение и выбери правильный вариант.</p>' + fe + '</div>';
    }
    var listenBlock = '<div class="task"><h3>8. Послушай и выбери — 3 балла</h3><p class="task-ru">Нажми ▶, послушай слово и выбери его из вариантов.</p>' +
      att.listen.map(function (item, k) {
        var v = TD().vocab[item.wordIdx];
        return '<div class="quiz-q" data-listen-row="' + k + '"><b>' + (k + 1) + '. Послушай и выбери слово, которое звучит: </b>' +
          '<button class="play-btn" data-audio="' + esc(res(v.audio)) + '" data-word="' + esc(v.en) + '" aria-label="Listen">▶</button>' +
          item.options.map(function (wi) {
            return '<label><input type="radio" name="listen' + k + '" value="' + wi + '"> ' + esc(TD().vocab[wi].en) + '</label>';
          }).join("") + '</div>';
      }).join("") + '</div>';
    box.innerHTML =
      '<div class="progress"><div id="taskProg" style="width:0%"></div></div>' +
      '<p class="muted" id="taskProgLabel">0 из ' + tk.maxScore + '</p>' +
      '<div class="task"><h3>1. True or False? — 6 баллов</h3><p class="task-ru">Прочитай утверждение и выбери True (верно) или False (неверно).</p>' + tf + '</div>' +
      '<div class="task"><h3>2. Сопоставь слово и значение — 6 баллов</h3><p class="task-ru">Выбери для каждого слова его значение из списка.</p>' + match + '</div>' +
      '<div class="task"><h3>3. ' + esc(diag.title || "Ключевые понятия") + ' — 6 баллов</h3><p class="task-ru">Нажми на маркер на схеме, потом выбери слово в списке.</p>' +
      '<div id="diagBox">' + topicSVG(true, diag.markers) + '</div>' +
      '<p id="diagLabel"><b>Выбери маркер на схеме, потом слово в списке — ответ запишется сразу.</b></p>' +
      '<p><select id="diagTerm"><option value="">— выбери слово —</option>' +
      att.diagOptOrder.map(function (o) { return '<option>' + esc(o) + '</option>'; }).join("") + '</select></p>' +
      '<div id="diagList">' + diagList + '</div></div>' +
      '<div class="task"><h3>4. Заполни пропуски — 4 балла</h3><p class="task-ru">Выбери слово для каждого пропуска.</p>' + gaps + '</div>' +
      '<div class="task"><h3>5. Квиз — выбери ответ — 4 балла</h3><p class="task-ru">Прочитай вопрос и выбери правильный ответ.</p>' + quiz + '</div>' +
      '<div class="task"><h3>6. Логбук — выбери слово — 4 балла</h3><p class="task-ru">Выбери слово для каждого пропуска в записи.</p>' +
      '<p><b>' + esc(lb.heading) + '</b></p>' +
      '<div id="logText" style="font-family:\'Martian Mono\',monospace;background:var(--surface);border:1px solid var(--line);padding:20px;border-radius:4px;line-height:2.1">' + lbParts + '</div></div>' +
      feBlock + listenBlock +
      '<p><button class="btn gold" id="stSubmit">Отправить результат</button></p>' +
      '<p class="muted">Баллы считаются один раз — при отправке. Можно отправить, даже если ответил не на всё: без ответа — 0 баллов за задание. После отправки результат уйдёт преподавателю. Вернуться и исправить уже нельзя.</p>';
    document.querySelectorAll("#diagBox .hot").forEach(function (g) {
      g.addEventListener("click", function () { diagramSelect(g.getAttribute("data-term")); });
    });
    document.getElementById("diagTerm").addEventListener("change", diagramAnswer);
    box.querySelectorAll(".listen-play, .play-btn").forEach(function (b) {
      if (!b.closest("[data-listen-row]")) return;
      b.onclick = function () { playAudio(b.getAttribute("data-audio"), b, b.getAttribute("data-word")); };
    });
    box.querySelectorAll('input[type="radio"], select').forEach(function (el) {
      el.addEventListener("change", updateProgress);
      if (el.tagName === "SELECT") el.addEventListener("change", refreshUsedMarks);
    });
    document.getElementById("stSubmit").onclick = submitStudent;
    updateProgress();
    refreshUsedMarks();
  }

  /* ---------- diagram (task 3): pick a numbered marker, pick its term.
     No check button: choosing a term records the answer for the selected
     marker at once; the answer can be changed any time before submitting
     by clicking the marker again. Marker POSITIONS stay fixed. ---------- */
  function diagramSelect(term) {
    if (st.submitted) return;
    st.diagramSelected = term;
    document.querySelectorAll("#diagBox .hot").forEach(function (g) {
      var c = g.querySelector("circle");
      if (c) { c.style.stroke = ""; c.style.strokeWidth = ""; }
    });
    var g = document.querySelector('#diagBox .hot[data-term="' + term + '"]');
    if (g) {
      var c = g.querySelector("circle");
      if (c) { c.style.stroke = "#B23A25"; c.style.strokeWidth = "4"; }
    }
    var idx = TD().tasks.diagram.markers.indexOf(term);
    var lbl = document.getElementById("diagLabel");
    if (lbl) lbl.innerHTML = "Маркер №" + (idx + 1) + " — выбери слово в списке, ответ запишется сразу" +
      (st.diagramAns[term] ? " (сейчас: " + esc(st.diagramAns[term]) + ")." : ".");
    var sel = document.getElementById("diagTerm");
    if (sel) sel.value = st.diagramAns[term] || "";
  }
  function diagramAnswer() {
    if (st.submitted) return;
    var sel = document.getElementById("diagTerm");
    if (!sel || !sel.value) return;
    var term = st.diagramSelected;
    if (!term) {
      /* No marker picked yet: take the first marker without an answer. */
      var first = null;
      TD().tasks.diagram.markers.forEach(function (k) { if (!first && !st.diagramAns[k]) first = k; });
      if (!first) { sel.value = ""; return; }
      term = first;
      diagramSelect(term);
    }
    st.diagramAns[term] = sel.value;
    var item = document.querySelector('[data-diag-item="' + term + '"]');
    if (item) {
      item.textContent = "Маркер №" + (TD().tasks.diagram.markers.indexOf(term) + 1) + " — " + sel.value;
      item.style.color = "";
    }
    var next = null;
    TD().tasks.diagram.markers.forEach(function (k) { if (!next && !st.diagramAns[k]) next = k; });
    if (next) diagramSelect(next);
    else {
      st.diagramSelected = null;
      var lbl = document.getElementById("diagLabel");
      if (lbl) lbl.innerHTML = "Схема заполнена: все маркеры подписаны. Чтобы изменить ответ, нажми на маркер.";
    }
    refreshUsedMarks();
    updateProgress();
  }
  /* ---------- v8: mark options already used in another select of the
     same task block with " ✓" (visible label only). The option VALUE is
     never changed — scoring reads values — so on first pass every option
     gets its value pinned to its original label: options without a value
     attribute take their value from the label, and appending " ✓" to the
     label would otherwise corrupt the value. Matching rows share the
     definition pool; gaps/logbook selects share values across gaps the
     same way. Diagram has ONE shared select, so the used set there is
     the answers already given to OTHER markers (the current marker's own
     answer is not marked). Used options are NOT disabled — picking one
     is still allowed, it simply scores wrong for one of the items.
     Marking is by option value, so it survives the v7 shuffle. ---------- */
  function refreshUsedMarks() {
    var box = document.getElementById("studentBox");
    if (!box || !st) return;
    box.querySelectorAll(".task").forEach(function (task) {
      var sels = task.querySelectorAll("select");
      if (!sels.length) return;
      var chosen = [];
      sels.forEach(function (s) { chosen.push(s.value || ""); });
      sels.forEach(function (s, si) {
        var used = {};
        chosen.forEach(function (v, sj) { if (sj !== si && v) used[v] = true; });
        if (s.id === "diagTerm" && st.diagramAns) {
          Object.keys(st.diagramAns).forEach(function (k) {
            if (k !== st.diagramSelected) used[st.diagramAns[k]] = true;
          });
        }
        s.querySelectorAll("option").forEach(function (o) {
          if (o.dataset.orig === undefined) {
            o.dataset.orig = o.text;
            if (!o.hasAttribute("value")) o.setAttribute("value", o.text);
          }
          if (o.value && used[o.value]) {
            o.text = o.dataset.orig + " ✓";
            o.classList.add("used-opt");
          } else {
            o.text = o.dataset.orig;
            o.classList.remove("used-opt");
          }
        });
      });
    });
  }
  /* ---------- progress bar + live progress (8 task types) ---------- */
  function taskCounts() {
    var tk = TD().tasks, att = st.att;
    var c = { tf: 0, matching: 0, diagram: 0, gaps: 0, quiz: 0, logbook: 0, findError: 0, listen: 0 };
    tk.trueFalse.forEach(function (q, i) {
      if (document.querySelector('input[name="tf' + i + '"]:checked')) c.tf++;
    });
    tk.matching.forEach(function (m, i) {
      var s = document.querySelector('select[data-match="' + i + '"]');
      if (s && s.value) c.matching++;
    });
    c.diagram = st ? Object.keys(st.diagramAns).length : 0;
    tk.gaps.forEach(function (g, i) {
      var s = document.querySelector('select[data-gap="' + i + '"]');
      if (s && s.value) c.gaps++;
    });
    tk.quiz.forEach(function (q, i) {
      if (document.querySelector('input[name="quiz' + i + '"]:checked')) c.quiz++;
    });
    tk.logbook.gaps.forEach(function (g, i) {
      var s = document.querySelector('select[data-log="' + i + '"]');
      if (s && s.value) c.logbook++;
    });
    if (tk.findError) tk.findError.forEach(function (it, i) {
      if (document.querySelector('input[name="fe' + i + '"]:checked')) c.findError++;
    });
    if (att) att.listen.forEach(function (item, k) {
      if (document.querySelector('input[name="listen' + k + '"]:checked')) c.listen++;
    });
    return c;
  }
  function currentProgress() {
    var tk = TD().tasks;
    var c = taskCounts();
    var defs = [
      { key: "tf", name: "True or False?", n: c.tf, total: tk.trueFalse.length },
      { key: "matching", name: "Сопоставь слово и значение", n: c.matching, total: tk.matching.length },
      { key: "diagram", name: "Схема судна", n: c.diagram, total: tk.diagram.markers.length },
      { key: "gaps", name: "Заполни пропуски", n: c.gaps, total: tk.gaps.length },
      { key: "quiz", name: "Квиз — выбери ответ", n: c.quiz, total: tk.quiz.length },
      { key: "logbook", name: "Логбук — выбери слово", n: c.logbook, total: tk.logbook.gaps.length },
      { key: "findError", name: "Найди ошибку", n: c.findError, total: tk.findError ? tk.findError.length : 3 },
      { key: "listen", name: "Послушай и выбери", n: c.listen, total: 3 }
    ];
    var answered = 0, cur = null;
    defs.forEach(function (d, i) {
      answered += d.n;
      if (!cur && d.n < d.total) cur = { name: d.name, index: i + 1 };
    });
    if (!cur) cur = { name: "Все задания выполнены", index: 8 };
    var perTask = {};
    defs.forEach(function (d) { perTask[d.key] = d.n + "/" + d.total; });
    return {
      surname: st.surname, group: st.group, currentTask: cur,
      answered: answered, total: tk.maxScore, perTask: perTask,
      startedAt: st.startedAt, updatedAt: Date.now()
    };
  }
  function updateProgress() {
    if (!st || !st.startedAt) return null;
    var p = currentProgress();
    var bar = document.getElementById("taskProg");
    if (bar) bar.style.width = Math.round(p.answered / p.total * 100) + "%";
    var lbl = document.getElementById("taskProgLabel");
    if (lbl) lbl.textContent = p.answered + " из " + p.total;
    saveProgress(p);
    return p;
  }
  function saveProgress(p) {
    if (!st || !st.surname || !st.startedAt) return;
    Backend.saveProgress(st.code, p || currentProgress()).catch(function () {});
  }
  /* ---------- single final scoring: points are computed ONCE, here.
     The submit button is always enabled; unanswered items score 0. ---------- */
  function gradeAll() {
    var tk = TD().tasks, att = st.att;
    var detail = { tf: [], matching: [], diagram: [], gaps: [], quiz: [], logbook: [], findError: [], listen: [] };
    var score = 0;
    function radioVal(name) {
      var el = document.querySelector('input[name="' + name + '"]:checked');
      return el ? el.value : null;
    }
    function selVal(attr, i) {
      var s = document.querySelector('select[' + attr + '="' + i + '"]');
      return s ? s.value : "";
    }
    tk.trueFalse.forEach(function (q, i) {
      var v = radioVal("tf" + i);
      var ok = v !== null && (v === "true") === q.a;
      if (ok) score++;
      detail.tf.push({ orig: i, answered: v !== null, chosen: v === null ? null : (v === "true" ? "True" : "False"), correct: q.a ? "True" : "False", ok: ok });
    });
    tk.matching.forEach(function (m, i) {
      var v = selVal("data-match", i);
      var ok = v === m.def;
      if (ok) score++;
      detail.matching.push({ orig: i, answered: !!v, chosen: v || null, correct: m.def, ok: ok });
    });
    tk.diagram.markers.forEach(function (k) {
      var v = st.diagramAns[k] || null;
      var ok = v === k;
      if (ok) score++;
      detail.diagram.push({ orig: k, answered: v !== null, chosen: v, correct: k, ok: ok });
    });
    tk.gaps.forEach(function (g, i) {
      var v = selVal("data-gap", i);
      var ok = v === g.answer;
      if (ok) score++;
      detail.gaps.push({ orig: i, answered: !!v, chosen: v || null, correct: g.answer, ok: ok });
    });
    tk.quiz.forEach(function (q, i) {
      var v = radioVal("quiz" + i);
      var ok = v !== null && parseInt(v, 10) === q.answer;
      if (ok) score++;
      detail.quiz.push({ orig: i, answered: v !== null, chosen: v === null ? null : q.options[parseInt(v, 10)], correct: q.options[q.answer], ok: ok });
    });
    tk.logbook.gaps.forEach(function (g, i) {
      var v = selVal("data-log", i);
      var ok = v === g.answer;
      if (ok) score++;
      detail.logbook.push({ orig: i, answered: !!v, chosen: v || null, correct: g.answer, ok: ok });
    });
    if (tk.findError) tk.findError.forEach(function (it, i) {
      var v = radioVal("fe" + i);
      var ok = v !== null && parseInt(v, 10) === it.answer;
      if (ok) score++;
      detail.findError.push({ orig: i, answered: v !== null, chosen: v === null ? null : it.options[parseInt(v, 10)], correct: it.options[it.answer], wrong: it.wrong, ok: ok });
    });
    if (att) att.listen.forEach(function (item, k) {
      var v = radioVal("listen" + k);
      var word = TD().vocab[item.wordIdx].en;
      var ok = v !== null && parseInt(v, 10) === item.wordIdx;
      if (ok) score++;
      detail.listen.push({ orig: k, answered: v !== null, chosen: v === null ? null : TD().vocab[parseInt(v, 10)].en, correct: word, ok: ok });
    });
    return { score: score, detail: detail };
  }
  function submitStudent() {
    /* Always submittable, even with zero answers. No completeness gate. */
    st.submitted = true;
    var btn = document.getElementById("stSubmit");
    btn.disabled = true; btn.textContent = "Отправка…";
    document.querySelectorAll("#studentBox input, #studentBox select").forEach(function (el) { el.disabled = true; });
    var g = gradeAll();
    st.lastDetail = g.detail;
    var max = TD().tasks.maxScore;
    var pct = Math.round(g.score / max * 100);
    var grade = gradeOf(pct);
    var result = { surname: st.surname, group: st.group, score: g.score, max: max, pct: pct, grade: grade };
    result.answers = {};
    Object.keys(g.detail).forEach(function (key) { result.answers[key] = g.detail[key].map(function (item) { return item.chosen; }); });
    Backend.submitResult(st.code, result).then(function (serverResult) {
      showStudentResult(isLive() ? serverResult : result);
    }).catch(function (e) {
      st.submitted = false;
      document.querySelectorAll("#studentBox input, #studentBox select").forEach(function (el) { el.disabled = false; });
      btn.disabled = false; btn.textContent = "Отправить результат";
      alert("Не удалось отправить результат: " + e.message);
    });
  }
  function showStudentResult(r) {
    var box = document.getElementById("studentBox");
    var res = document.createElement("div");
    res.className = "card";
    res.innerHTML = '<h2>Результат отправлен</h2>' +
      '<p>' + esc(r.surname) + ', ' + esc(r.group) + '</p>' +
      '<p class="result-big">' + r.score + ' / ' + r.max + ' — ' + r.pct + '%</p>' +
      '<p>Оценка: <b class="grade' + r.grade + '" style="font-size:1.4rem">' + r.grade + '</b></p>' +
      '<p class="muted">Преподаватель видит этот результат в таблице оценок на уроке. Ниже — проверка каждого задания: зелёным отмечено верное, красным — неверное или пропущенное, рядом показан правильный ответ.</p>';
    box.insertBefore(res, box.firstChild);
    annotateFeedback(st.lastDetail);
    window.scrollTo(0, 0);
  }
  /* ---------- per-item feedback after submit (all 36 items) ---------- */
  function fbNote(row, d) {
    if (!row) return;
    row.style.background = d.ok ? "#E7F0E8" : "#F7E8E4";
    row.style.borderLeft = "3px solid " + (d.ok ? "#1E7A34" : "#B23A25");
    row.style.paddingLeft = "8px";
    var s = document.createElement("span");
    s.className = "fb-note";
    s.style.display = "block";
    s.style.marginTop = "6px";
    s.style.color = d.ok ? "#1E7A34" : "#B23A25";
    s.style.fontWeight = "bold";
    if (d.ok) s.textContent = "✓ Верно";
    else if (!d.answered) s.textContent = "✗ Без ответа. Правильный ответ: " + d.correct;
    else s.textContent = "✗ Неверно (твой ответ: " + d.chosen + "). Правильный ответ: " + d.correct;
    row.appendChild(s);
  }
  function annotateFeedback(detail) {
    if (!detail) return;
    detail.tf.forEach(function (d) { fbNote(document.querySelector('[data-tf-row="' + d.orig + '"]'), d); });
    detail.matching.forEach(function (d) { fbNote(document.querySelector('[data-match-row="' + d.orig + '"]'), d); });
    detail.gaps.forEach(function (d) { fbNote(document.querySelector('[data-gap-row="' + d.orig + '"]'), d); });
    detail.quiz.forEach(function (d) { fbNote(document.querySelector('[data-quiz-row="' + d.orig + '"]'), d); });
    detail.findError.forEach(function (d) { fbNote(document.querySelector('[data-fe-row="' + d.orig + '"]'), d); });
    detail.listen.forEach(function (d) { fbNote(document.querySelector('[data-listen-row="' + d.orig + '"]'), d); });
    detail.diagram.forEach(function (d) {
      var item = document.querySelector('[data-diag-item="' + d.orig + '"]');
      if (!item) return;
      item.style.color = d.ok ? "#1E7A34" : "#B23A25";
      item.style.fontWeight = "bold";
      if (d.ok) item.textContent = item.textContent + " ✓";
      else if (!d.answered) item.textContent = item.textContent + " ✗ Без ответа. Правильный ответ: " + d.correct;
      else item.textContent = item.textContent + " ✗ Неверно. Правильный ответ: " + d.correct;
    });
    /* Logbook gaps share one text block: colour each select, then append a
       summary note under the logbook text. */
    var notes = [];
    detail.logbook.forEach(function (d) {
      var s = document.querySelector('select[data-log="' + d.orig + '"]');
      if (s) {
        s.style.borderColor = d.ok ? "#1E7A34" : "#B23A25";
        s.style.background = d.ok ? "#E7F0E8" : "#F7E8E4";
      }
      if (!d.ok) notes.push("Пропуск №" + (d.orig + 1) + ": " + (!d.answered ? "без ответа" : "твой ответ «" + d.chosen + "»") + " — правильно «" + d.correct + "»");
    });
    var lb = document.getElementById("logText");
    if (lb) {
      var p = document.createElement("p");
      p.className = "fb-note";
      p.style.marginTop = "12px";
      if (!notes.length) {
        p.textContent = "✓ Логбук: все 4 пропуска верны.";
        p.style.color = "#1E7A34";
      } else {
        p.textContent = "✗ Логбук: " + notes.join("; ");
        p.style.color = "#B23A25";
      }
      p.style.fontWeight = "bold";
      lb.parentNode.appendChild(p);
    }
  }
  /* ---------- router ---------- */
  function route() {
    lessonLoad++;
    stopProgressTimer();
    if (window.speechSynthesis) window.speechSynthesis.cancel();
    var h = location.hash || "#/";
    document.body.classList.toggle("student-mode", h.indexOf("#/student/") === 0);
    if (h.indexOf("#/lesson/") === 0) {
      var id = h.slice("#/lesson/".length).trim();
      loadLesson(id, renderLesson);
      return;
    }
    if (h.indexOf("#/student/") === 0) { renderStudent(h.slice("#/student/".length).trim().toUpperCase()); return; }
    renderHome();
  }
  window.addEventListener("hashchange", route);
  route();
})();
