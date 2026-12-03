/* Maritime English — teacher site (4 lessons: 1.6, 1.7, 1.8, 2.1).
   Backend: Cloudflare Worker + KV when ME_API_BASE is set (see worker/README.md).
   Without it the site runs in clearly labelled DEMO mode: sessions and results
   live only in this browser (localStorage) and are NOT shared with other devices.
   Lesson data: pilot data.js (1.6, loaded by index.html) + lessons/<code>/data.js,
   loaded on demand when a lesson route opens. */
(function () {
  "use strict";

  /* ---------- lesson registry ---------- */
  var LESSONS = [
    { id: "water-transport", code: "1.6", titleEn: "Water Transport and Ships", titleRu: "Водный транспорт и суда",
      base: "", dataPath: "data.js",
      pdf: "Water_Transport_and_Ships_Tema_1-6.pdf", pptx: "Water_Transport_and_Ships_Tema_1-6.pptx" },
    { id: "crew-visit", code: "1.7", titleEn: "Ship's Crew. Visiting a Ship", titleRu: "Экипаж судна. Посещение судна",
      base: "lessons/1-7/", dataPath: "lessons/1-7/data.js",
      pdf: "Ships_Crew_and_Visiting_a_Ship_Tema_1-7.pdf", pptx: "Ships_Crew_and_Visiting_a_Ship_Tema_1-7.pptx" },
    { id: "job-market", code: "1.8", titleEn: "Labour Market. Employment", titleRu: "Рынок труда, трудоустройство",
      base: "lessons/1-8/", dataPath: "lessons/1-8/data.js",
      pdf: "Labour_Market_and_Employment_Tema_1-8.pdf", pptx: "Labour_Market_and_Employment_Tema_1-8.pptx" },
    { id: "sea-practice", code: "2.1", titleEn: "Sea Practice", titleRu: "Плавательная практика",
      base: "lessons/2-1/", dataPath: "lessons/2-1/data.js",
      pdf: "Sea_Practice_Tema_2-1.pdf", pptx: "Sea_Practice_Tema_2-1.pptx" }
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

  function setLesson(L, data) {
    CUR = L; D = data; D._base = L.base;
  }
  function loadLesson(id, cb) {
    var L = lessonById(id);
    if (lessonCache[id]) { setLesson(L, lessonCache[id]); cb(); return; }
    var s = document.createElement("script");
    s.src = L.dataPath;
    s.onload = function () { lessonCache[id] = window.ME_DATA; setLesson(L, window.ME_DATA); cb(); };
    s.onerror = function () { alert("Не удалось загрузить урок " + L.code + "."); };
    document.head.appendChild(s);
  }
  /* Path inside the active lesson folder ("" for the pilot at the root). */
  function res(p) { return (D._base || "") + p; }

  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  /* Photos: local assets/ normally; the same Wikimedia Commons files when the
     site runs on *.vercel.app (local assets are not in the git deploy yet). */
  function photoURL(file) {
    var remote = (D.photoRemote || {})[file];
    if (remote && /\.vercel\.app$/.test(location.hostname)) return remote;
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
    return (window.ME_API_BASE || localStorage.getItem("me_api_base") || "").replace(/\/$/, "");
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

  function genCode() {
    var chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789", out = "";
    for (var i = 0; i < 6; i++) out += chars[Math.floor(Math.random() * chars.length)];
    return out;
  }
  var Backend = {
    mode: function () { return isLive() ? "live" : "demo"; },
    createSession: function (topic) {
      if (isLive()) {
        return fetch(apiBase() + "/api/session", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ topic: topic }) })
          .then(function (r) { if (!r.ok) throw new Error("HTTP " + r.status); return r.json(); });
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
        return fetch(apiBase() + "/api/session/" + code + "/results").then(function (r) {
          if (!r.ok) throw new Error("HTTP " + r.status); return r.json();
        });
      }
      return Promise.resolve(demoResults(code));
    },
    finishSession: function (code) {
      if (isLive()) {
        return fetch(apiBase() + "/api/session/" + code, { method: "DELETE" }).then(function (r) {
          if (!r.ok && r.status !== 404) throw new Error("HTTP " + r.status); return { ok: true };
        });
      }
      return new Promise(function (res) {
        var ss = demoSessions(); delete ss[code]; demoSaveSessions(ss);
        localStorage.removeItem(demoKey("results_" + code));
        res({ ok: true });
      });
    }
  };

  /* ---------- shared bits ---------- */
  function modeBanner() {
    if (isLive()) return '<p class="live-note"><b>Бэкенд подключён:</b> ' + esc(apiBase()) + ' — сессии и оценки общие для преподавателя и учеников, живут 24 часа.</p>';
    return '<p class="demo-note"><b>ДЕМО-РЕЖИМ.</b> Бэкенд (Worker + KV) не подключён: сессии и оценки хранятся только в этом браузере и не видны на других устройствах. ' +
      'Для работы между устройствами разверните Worker — инструкция в <code>site/worker/README.md</code>, затем введите его адрес в настройках ниже.</p>';
  }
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
    if (n === 1) return '<div class="slide-head"><div class="kicker">СГ.02 • Иностранный язык в профессиональной деятельности</div><h3>' + slideTitleHtml(t.titleEn) + '</h3></div>' +
      '<div class="slide-body"><p class="en"><b>' + esc(t.titleRu) + '.</b> Тема ' + esc(t.code) + ' • Специальность 26.02.03 Судовождение</p>' +
      '<img class="hero" src="' + photoURL(ph.hero[0]) + '" alt="' + esc(ph.hero[1]) + '">' +
      '<h3 style="margin-top:16px">Цели урока</h3><p class="en">' + D.goals.map(function (g, i) { return (i + 1) + '. ' + esc(g); }).join("<br>") + '</p>' +
      '<p class="muted">Урок для курсантов • Уровень A2</p></div>';
    if (n === 2) return '<div class="slide-head"><div class="kicker">Vocabulary • Слова урока</div><h3>' + esc(D.slideTitles.s2) + '</h3></div>' +
      '<div class="slide-body">' + vocabRows(0, 6) +
      '<div class="photo-row">' + ph.s2.map(photoFigure).join("") + '</div></div>';
    if (n === 3) return '<div class="slide-head"><div class="kicker">Vocabulary • Слова урока</div><h3>' + esc(D.slideTitles.s3) + '</h3></div>' +
      '<div class="slide-body">' + vocabRows(6, 16) +
      '<h3 style="margin-top:14px">Схема судна — Ship diagram</h3>' + shipSVG(false) +
      '<div class="photo-row">' + ph.s3.map(photoFigure).join("") + '</div></div>';
    if (n === 4) return textSlide(4, "Текст, часть 1 — " + D.slideTitles.s4, [0, 1], ph.s4);
    if (n === 5) return textSlide(5, "Текст, часть 2 — " + D.slideTitles.s5, [2, 3], ph.s5);
    if (n === 6) return textSlide(6, "Текст, часть 3 — " + D.slideTitles.s6, [4, 5, 6, 7, 8], ph.s6);
    if (n === 7) return '<div class="slide-head"><div class="kicker">Tasks • Задания на уроке</div><h3>True or False? — Верно или неверно?</h3></div>' +
      '<div class="slide-body">' + D.tasks.trueFalse.map(function (q, i) {
        return '<p class="en">' + (i + 1) + '. ' + esc(q.s) + ' <span class="muted">( ___ )</span></p>';
      }).join("") +
      '<p class="muted">Ответы: ' + D.tasks.trueFalse.map(function (q, i) { return (i + 1) + " — " + (q.a ? "T" : "F"); }).join(", ") + '</p><h3>Обсуждение — Discussion</h3>' +
      D.discussion.map(function (q, i) { return '<p class="en">' + (i + 1) + '. ' + esc(q) + '</p>'; }).join("") +
      '</div>';
    return '<div class="slide-head"><div class="kicker">Итог урока • Learning outcomes</div><h3>Что должен освоить курсант</h3></div>' +
      '<div class="slide-body">' + D.outcomes.map(function (o, i) {
        return '<div class="outcome-row"><span class="vnum">0' + (i + 1) + '</span><div><b>' + esc(o.title) + '</b><br>' + esc(o.desc) + '</div></div>';
      }).join("") +
      '<div class="homework-bar"><b>Домашнее задание</b><br>' + esc(D.homework) + '</div></div>';
  }
  function vocabRows(a, b) {
    return D.vocab.slice(a, b).map(function (v, i) {
      var num = ("0" + (a + i + 1)).slice(-2);
      return '<div class="vrow"><span class="vnum">' + num + '</span><b class="ven">' + esc(v.en) + '</b><span class="vru">' + esc(v.ru) + '</span>' +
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
  function shipSVG(interactive) {
    /* Simple side-view ship diagram. Points (viewBox 760x300):
       bow 690,150 · stern 70,150 · hull 380,200 · deck 380,120 · propeller 640,245 · bridge 545,55 · funnel 470,75 · anchor 120,240 */
    var pts = { bow: [690, 150], stern: [70, 150], hull: [380, 200], deck: [380, 120], propeller: [640, 245], bridge: [545, 55], funnel: [470, 75], anchor: [120, 240] };
    /* Label positions, one per point: labels sit on the light background,
       never on the navy hull / bridge / funnel shapes and never past the
       right edge of the viewBox. [x, y, text-anchor] */
    var lbl = { bow: [706, 155, "start"], stern: [70, 122, "middle"], hull: [380, 248, "middle"], deck: [396, 125, "start"], propeller: [624, 250, "end"], bridge: [545, 38, "middle"], funnel: [470, 58, "middle"], anchor: [136, 245, "start"] };
    var dots = "";
    Object.keys(pts).forEach(function (k) {
      dots += '<g class="hot" data-term="' + k + '"><circle cx="' + pts[k][0] + '" cy="' + pts[k][1] + '" r="11"></circle>' +
        '<text x="' + lbl[k][0] + '" y="' + lbl[k][1] + '" text-anchor="' + lbl[k][2] + '">' + (interactive ? "?" : k) + '</text></g>';
    });
    return '<svg class="diagram" viewBox="0 0 760 300" role="img" aria-label="Ship diagram">' +
      '<rect x="10" y="10" width="740" height="280" fill="#EAE6DB" stroke="#D8D2C2" rx="4"></rect>' +
      '<path d="M60 130 L640 130 L690 175 L640 225 L80 225 Z" fill="#0F2340"></path>' +
      '<rect x="520" y="55" width="70" height="75" fill="#0F2340"></rect>' +
      '<rect x="450" y="85" width="45" height="45" fill="#B23A25"></rect>' +
      '<circle cx="640" cy="245" r="14" fill="#0F2340"></circle>' +
      '<path d="M120 225 L120 255 M105 240 L135 240" stroke="#0F2340" stroke-width="5" fill="none"></path>' +
      dots + '</svg>';
  }

  /* PDF/PPTX download links only work where the files/ folder was deployed.
     On http(s), hide them (with a note) when the PDF answers 404. */
  function checkDownloads() {
    if (location.protocol.indexOf("http") !== 0) return;
    fetch(res("files/" + CUR.pdf), { method: "HEAD" }).then(function (r) {
      if (r.ok) return;
      document.querySelectorAll(".dl-btn").forEach(function (el) { el.style.display = "none"; });
      document.querySelectorAll(".dl-note").forEach(function (el) { el.style.display = ""; });
    }).catch(function () {
      document.querySelectorAll(".dl-btn").forEach(function (el) { el.style.display = "none"; });
      document.querySelectorAll(".dl-note").forEach(function (el) { el.style.display = ""; });
    });
  }

  /* ---------- home ---------- */
  function renderHome() {
    D = PILOT_DATA; CUR = LESSONS[0];
    var first = LESSONS[0];
    var activeCodes = LESSONS.map(function (L) { return L.code + " "; });
    var soonRows = "";
    (PILOT_DATA.topicsSoon || []).forEach(function (g) {
      g.items.forEach(function (it) {
        for (var i = 0; i < activeCodes.length; i++) if (it.indexOf(activeCodes[i]) === 0) return;
        soonRows += '<tr><td data-label="тема">' + esc(it) + '</td><td data-label="уровень">—</td><td data-label="статус"><span class="muted">скоро</span></td></tr>';
      });
    });
    var activeRows = LESSONS.map(function (L) {
      return '<tr class="active-row"><td data-label="тема"><b>Тема ' + esc(L.code) + ' — ' + esc(L.titleEn) + '</b><br><span class="muted">' + esc(L.titleRu) + ' · СГ.02 Иностранный язык в профессиональной деятельности</span></td>' +
        '<td data-label="уровень">A2</td>' +
        '<td data-label="статус"><a href="#/lesson/' + esc(L.id) + '">открыть урок →</a></td></tr>';
    }).join("");
    app.innerHTML =
      '<section class="hero"><div class="hero-panel"><span class="kicker">готовые уроки · сг.02</span>' +
      '<h2>maritime english</h2>' +
      '<p>Готовые уроки по темам программы: слайды, вокабуляр с озвучкой, текст с озвучкой.</p>' +
      '<p class="hero-links"><a class="hero-link" href="#/lesson/' + esc(first.id) + '">открыть урок ' + esc(first.code) + ' →</a>' +
      '<a class="hero-link dim dl-btn" href="files/' + esc(first.pdf) + '">скачать pdf · 8 слайдов</a><span class="muted dl-note" style="display:none">PDF — в папке pres/ проекта.</span></p>' +
      '<p class="hero-meta">СГ.02 · 26.02.03 Судовождение · уровень A2</p></div>' +
      '<figure class="hero-photo"><img src="' + photoURL('container-ship.jpg') + '" alt="Container ship in port"><figcaption>container ship — контейнеровоз</figcaption></figure></section>' +
      modeBanner() +
      '<section class="log-section"><div class="section-head"><span class="kicker">журнал тем</span><h2>все темы программы</h2>' +
      '</div>' +
      '<table class="log-table"><thead><tr><th>тема</th><th>уровень</th><th>статус</th></tr></thead><tbody>' +
      activeRows + soonRows +
      '</tbody></table></section>' +
      '<section class="log-note"><details><summary>Подключение бэкенда (Worker + KV)</summary>' +
      '<p class="muted">Без бэкенда сайт работает в демо-режиме (см. примечание выше). Когда Worker развёрнут, введите его адрес здесь — он сохранится в этом браузере.</p>' +
      '<label>Адрес Worker (например, https://me-lessons.имя.workers.dev)</label>' +
      '<input type="text" id="apiBase" value="' + esc(apiBase()) + '" placeholder="https://...">' +
      '<p><button class="btn small" id="saveApi">Сохранить</button> <span id="apiSaved" class="muted"></span></p>' +
      '<p class="muted">Инструкция по развёртыванию: <code>site/worker/README.md</code></p></details></section>';
    checkDownloads();
    var btn = document.getElementById("saveApi");
    if (btn) btn.onclick = function () {
      localStorage.setItem("me_api_base", document.getElementById("apiBase").value.trim());
      document.getElementById("apiSaved").textContent = "Сохранено. Страница перезагрузится.";
      setTimeout(function () { location.reload(); }, 600);
    };
  }

  /* ---------- teacher lesson ---------- */
  var curSlide = 1, curSession = null;
  function renderLesson() {
    var t = D.topic;
    var ph = D.photos;
    app.innerHTML = modeBanner() +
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
      '<div class="closing-bar"><span>maritime english · тема ' + esc(t.code) + ' · ' + esc(t.titleEn.toLowerCase()) + '</span></div>';
    bindSlideNav();
    document.querySelectorAll(".play-btn").forEach(function (b) {
      b.onclick = function () { playAudio(b.getAttribute("data-audio"), b, b.getAttribute("data-word")); };
    });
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
  function showSlide(n) {
    curSlide = Math.max(1, Math.min(8, n));
    var box = document.getElementById("slideBox");
    if (!box) return;
    box.innerHTML = slideHTML(curSlide);
    document.getElementById("slideCount").textContent = "Слайд " + curSlide + " из 8";
    box.querySelectorAll(".play-btn").forEach(function (b) {
      b.onclick = function () { playAudio(b.getAttribute("data-audio"), b, b.getAttribute("data-word")); };
    });
  }
  function bindSlideNav() {
    document.getElementById("prevSlide").onclick = function () { showSlide(curSlide - 1); };
    document.getElementById("nextSlide").onclick = function () { showSlide(curSlide + 1); };
  }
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
      '<div id="gradesBox"><p class="muted">Оценок пока нет.</p></div>';
    try {
      var qr = qrcode(0, "M");
      qr.addData(url); qr.make();
      document.getElementById("qr").innerHTML = qr.createImgTag(5, 8);
    } catch (e) {
      document.getElementById("qr").innerHTML = '<p class="muted">QR-код не построился, используйте ссылку и код выше.</p>';
    }
    document.getElementById("refreshGrades").onclick = loadGrades;
    document.getElementById("finishLesson").onclick = function () {
      if (!confirm("Завершить урок? Сессия " + curSession + " и все оценки будут удалены.")) return;
      Backend.finishSession(curSession).then(function () {
        curSession = null;
        try { localStorage.removeItem("me_last_session"); } catch (e) {}
        document.getElementById("sessionBox").innerHTML = '<p class="muted">Урок завершён, сессия удалена.</p>';
        var b = document.getElementById("startSession");
        b.disabled = false; b.textContent = "Начать задания — создать сессию и QR-код";
      });
    };
    loadGrades();
  }
  function loadGrades() {
    if (!curSession) return;
    var box = document.getElementById("gradesBox");
    box.innerHTML = '<p class="muted">Загрузка…</p>';
    Backend.listResults(curSession).then(function (rows) {
      if (!rows.length) { box.innerHTML = '<p class="muted">Оценок пока нет.</p>'; return; }
      rows.sort(function (a, b) { return (a.submittedAt || "").localeCompare(b.submittedAt || ""); });
      box.innerHTML = '<table class="grades"><tr><th>Фамилия</th><th>Группа</th><th>Баллы</th><th>%</th><th>Оценка</th><th>Время</th><th>Сдано</th></tr>' +
        rows.map(function (r) {
          return '<tr><td>' + esc(r.surname) + '</td><td>' + esc(r.group) + '</td><td>' + r.score + ' / ' + r.max + '</td><td>' + r.pct + '%</td>' +
            '<td class="grade' + r.grade + '">' + r.grade + '</td><td>' + r.seconds + ' с</td><td>' + esc((r.submittedAt || "").slice(0, 19).replace("T", " ")) + '</td></tr>';
        }).join("") + '</table><p class="muted">Всего сдавших: ' + rows.length + ' • Режим: ' + Backend.mode() + '</p>';
    }).catch(function (e) {
      box.innerHTML = '<p class="demo-note">Не удалось загрузить оценки: ' + esc(e.message) + '</p>';
    });
  }

  /* ---------- student ---------- */
  var st = null;
  function renderStudent(code) {
    Backend.getSession(code).then(function (sess) {
      if (!sess) {
        app.innerHTML = '<div class="card"><h2>Сессия не найдена</h2><p>Код <b>' + esc(code) + '</b> не активен: урок завершён или код введён неверно. Попросите преподавателя показать новый QR-код.</p></div>';
        return;
      }
      loadLesson(sess.topic, function () {
        var t = D.topic;
        app.innerHTML = '<div class="card"><span class="kicker">Задания • Тема ' + esc(t.code) + '</span><h2>' + esc(t.titleEn) + '</h2>' +
          '<p class="muted">' + esc(t.titleRu) + ' • 5 заданий • 30 баллов • Оценка: 90–100% = 5, 75–89% = 4, 60–74% = 3, меньше 60% = 2.</p></div>' +
          '<div id="studentBox"></div>';
        var box = document.getElementById("studentBox");
        st = { code: code, surname: "", group: "", startedAt: null, answers: { tf: {}, match: {}, diagram: {}, gaps: {}, quiz: {} }, diagramStep: 0, diagramScore: 0 };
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
  function shuffleDefs(defs) {
    /* Deterministic shuffle so the correct definition is not always first. */
    var a = defs.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = (i * 7 + 3) % (i + 1);
      var tmp = a[i]; a[i] = a[j]; a[j] = tmp;
    }
    return a;
  }
  function renderTasks() {
    var box = document.getElementById("studentBox");
    var tf = D.tasks.trueFalse.map(function (q, i) {
      return '<div class="tf-row"><span>' + (i + 1) + '. ' + esc(q.s) + '</span><span class="opts">' +
        '<label><input type="radio" name="tf' + i + '" value="true"> True</label>' +
        '<label><input type="radio" name="tf' + i + '" value="false"> False</label></span></div>';
    }).join("");
    var defs = shuffleDefs(D.tasks.matching.map(function (m) { return m.def; }));
    var match = D.tasks.matching.map(function (m, i) {
      return '<div class="match-row"><b>' + esc(m.word) + '</b><select data-match="' + i + '">' +
        '<option value="">— выбери значение —</option>' +
        defs.map(function (d) { return '<option value="' + esc(d) + '">' + esc(d) + '</option>'; }).join("") + '</select></div>';
    }).join("");
    var gaps = D.tasks.gaps.map(function (g, i) {
      return '<p class="en">' + (i + 1) + '. ' + esc(g.parts[0]) +
        '<select data-gap="' + i + '"><option value="">…</option>' + g.options.map(function (o) { return '<option>' + esc(o) + '</option>'; }).join("") + '</select>' +
        esc(g.parts[1]) + '</p>';
    }).join("");
    var quiz = D.tasks.quiz.map(function (q, i) {
      return '<div class="quiz-q"><b>' + (i + 1) + '. ' + esc(q.q) + '</b>' +
        q.options.map(function (o, j) {
          return '<label><input type="radio" name="quiz' + i + '" value="' + j + '"> ' + esc(o) + '</label>';
        }).join("") + '</div>';
    }).join("");
    box.innerHTML =
      '<div class="progress"><div id="taskProg" style="width:0%"></div></div>' +
      '<div class="task"><h3>1. True or False? — 6 баллов</h3><p class="muted">Прочитай утверждения и выбери True или False.</p>' + tf + '</div>' +
      '<div class="task"><h3>2. Сопоставь слово и значение — 8 баллов</h3>' + match + '</div>' +
      '<div class="task"><h3>3. Схема судна — 8 баллов</h3><p class="muted" id="diagPrompt">Нажми «Начать», затем нажимай на точку, которая означает показанное слово.</p>' +
      '<p><button class="btn small" id="diagStart">Начать схему</button></p><div id="diagBox">' + shipSVG(true) + '</div></div>' +
      '<div class="task"><h3>4. Заполни пропуски — 4 балла</h3>' + gaps + '</div>' +
      '<div class="task"><h3>5. Квиз — выбери ответ — 4 балла</h3>' + quiz + '</div>' +
      '<p><button class="btn gold" id="stSubmit">Отправить результат</button></p>' +
      '<p class="muted">После отправки результат уйдёт преподавателю. Вернуться и исправить уже нельзя.</p>';
    document.getElementById("diagStart").onclick = startDiagram;
    document.querySelectorAll("#diagBox .hot").forEach(function (g) {
      g.addEventListener("click", function () { diagramClick(g.getAttribute("data-term")); });
    });
    document.getElementById("stSubmit").onclick = submitStudent;
  }
  function startDiagram() {
    st.diagramStep = 0; st.diagramScore = 0; st.answers.diagram = {};
    document.querySelectorAll("#diagBox .hot").forEach(function (g) { g.classList.remove("done", "wrong"); });
    document.getElementById("diagStart").disabled = true;
    diagramPrompt();
  }
  function diagramPrompt() {
    var terms = D.tasks.diagramTerms;
    var el = document.getElementById("diagPrompt");
    if (!el) return;
    if (st.diagramStep >= terms.length) { el.textContent = "Схема пройдена: " + st.diagramScore + " из 8."; return; }
    el.innerHTML = "Термин " + (st.diagramStep + 1) + " из 8: <b>" + esc(terms[st.diagramStep]) + "</b> — нажми на точку на схеме.";
  }
  function diagramClick(term) {
    var terms = D.tasks.diagramTerms;
    if (st.diagramStep >= terms.length) return;
    var want = terms[st.diagramStep];
    var g = document.querySelector('#diagBox .hot[data-term="' + term + '"]');
    var ok = term === want;
    if (ok) { st.diagramScore++; if (g) g.classList.add("done"); }
    else if (g) { g.classList.add("wrong"); setTimeout(function () { if (g) g.classList.remove("wrong"); }, 900); }
    st.answers.diagram[want] = ok;
    st.diagramStep++;
    diagramPrompt();
  }
  function submitStudent() {
    var missing = [];
    D.tasks.trueFalse.forEach(function (q, i) {
      if (!document.querySelector('input[name="tf' + i + '"]:checked')) missing.push("задание 1, №" + (i + 1));
    });
    D.tasks.matching.forEach(function (m, i) {
      var v = document.querySelector('select[data-match="' + i + '"]').value;
      if (!v) missing.push("задание 2, «" + m.word + "»");
    });
    if (st.diagramStep < D.tasks.diagramTerms.length) missing.push("задание 3 (схема)");
    D.tasks.gaps.forEach(function (g, i) {
      if (!document.querySelector('select[data-gap="' + i + '"]').value) missing.push("задание 4, №" + (i + 1));
    });
    D.tasks.quiz.forEach(function (q, i) {
      if (!document.querySelector('input[name="quiz' + i + '"]:checked')) missing.push("задание 5, №" + (i + 1));
    });
    if (missing.length) { alert("Не всё заполнено: " + missing.join("; ")); return; }
    var score = 0;
    D.tasks.trueFalse.forEach(function (q, i) {
      var v = document.querySelector('input[name="tf' + i + '"]:checked').value === "true";
      if (v === q.a) score++;
    });
    D.tasks.matching.forEach(function (m, i) {
      if (document.querySelector('select[data-match="' + i + '"]').value === m.def) score++;
    });
    score += st.diagramScore;
    D.tasks.gaps.forEach(function (g, i) {
      if (document.querySelector('select[data-gap="' + i + '"]').value === g.answer) score++;
    });
    D.tasks.quiz.forEach(function (q, i) {
      if (parseInt(document.querySelector('input[name="quiz' + i + '"]:checked').value, 10) === q.answer) score++;
    });
    var max = D.tasks.maxScore;
    var pct = Math.round(score / max * 100);
    var grade = gradeOf(pct);
    var seconds = Math.round((Date.now() - st.startedAt) / 1000);
    var result = { surname: st.surname, group: st.group, score: score, max: max, pct: pct, grade: grade, seconds: seconds };
    var btn = document.getElementById("stSubmit");
    btn.disabled = true; btn.textContent = "Отправка…";
    Backend.submitResult(st.code, result).then(function () {
      showStudentResult(result);
    }).catch(function (e) {
      btn.disabled = false; btn.textContent = "Отправить результат";
      alert("Не удалось отправить результат: " + e.message);
    });
  }
  function showStudentResult(r) {
    var box = document.getElementById("studentBox");
    box.innerHTML = '<div class="card"><h2>Результат отправлен</h2>' +
      '<p>' + esc(r.surname) + ', ' + esc(r.group) + '</p>' +
      '<p class="result-big">' + r.score + ' / ' + r.max + ' — ' + r.pct + '%</p>' +
      '<p>Оценка: <b class="grade' + r.grade + '" style="font-size:1.4rem">' + r.grade + '</b> • Время: ' + r.seconds + ' с</p>' +
      '<p class="muted">Преподаватель видит этот результат в таблице оценок на уроке.</p></div>';
  }

  /* ---------- router ---------- */
  function route() {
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
