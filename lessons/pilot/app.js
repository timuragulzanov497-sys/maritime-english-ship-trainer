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
        return fetch(apiBase() + "/api/session/" + code + "/progress").then(function (r) {
          if (!r.ok) throw new Error("HTTP " + r.status); return r.json();
        });
      }
      return Promise.resolve(demoProgress(code));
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
        localStorage.removeItem(demoKey("progress_" + code));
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
  function topicSVG(interactive, markers) {
    var ship = { bow: [690, 150], stern: [70, 150], hull: [380, 200], deck: [380, 120], propeller: [640, 245], bridge: [545, 55], funnel: [470, 75], anchor: [120, 240] };
    var configs = {
      "crew-visit": { pts: { permission: [120, 85], gangway: [360, 85], "safety briefing": [640, 85], bridge: [120, 215], "engine room": [380, 215], logbook: [640, 215] }, links: [["permission", "gangway"], ["gangway", "safety briefing"], ["safety briefing", "bridge"], ["bridge", "engine room"], ["engine room", "logbook"]] },
      "job-market": { pts: { vacancy: [120, 85], CV: [360, 85], interview: [640, 85], contract: [120, 215], probation: [380, 215], promotion: [640, 215] }, links: [["vacancy", "CV"], ["CV", "interview"], ["interview", "contract"], ["contract", "probation"], ["probation", "promotion"]] },
      "sea-practice": { pts: { "training record book": [120, 85], mentor: [360, 85], "bridge team": [640, 85], chart: [120, 215], mooring: [380, 215], "muster station": [640, 215] }, links: [["training record book", "mentor"], ["mentor", "bridge team"], ["bridge team", "chart"], ["chart", "mooring"], ["mooring", "muster station"]] }
    };
    var cfg = configs[D.topic.id] || { pts: ship, links: [] };
    var pts = cfg.pts;
    var keys = interactive ? (markers || Object.keys(pts)) : Object.keys(pts);
    var dots = "";
    var links = (cfg.links || []).map(function (pair) {
      var a = pts[pair[0]], b = pts[pair[1]];
      return '<path d="M' + a[0] + ' ' + a[1] + ' L' + b[0] + ' ' + b[1] + '" stroke="#B23A25" stroke-width="2" stroke-dasharray="5 7" fill="none"></path>';
    }).join("");
    keys.forEach(function (k, i) {
      if (!pts[k]) return;
      if (interactive) {
        dots += '<g class="hot" data-term="' + k + '"><circle cx="' + pts[k][0] + '" cy="' + pts[k][1] + '" r="11"></circle>' +
          '<text x="' + pts[k][0] + '" y="' + (pts[k][1] + 5) + '" text-anchor="middle" style="fill:#F6F4EE">' + (i + 1) + '</text></g>';
      } else {
        dots += '<g class="hot" data-term="' + k + '"><circle cx="' + pts[k][0] + '" cy="' + pts[k][1] + '" r="11"></circle>' +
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
    stopProgressTimer();
    D = PILOT_DATA; CUR = LESSONS[0];
    var first = LESSONS[0];
    var activeCodes = LESSONS.map(function (L) { return L.code + " "; });
    var soonRows = "";
    (PILOT_DATA.topicsSoon || []).forEach(function (g) {
      g.items.forEach(function (it) {
        for (var i = 0; i < activeCodes.length; i++) if (it.indexOf(activeCodes[i]) === 0) return;
        soonRows += '<tr><td data-label="тема">' + esc(it) + '</td><td data-label="статус"><span class="muted">скоро</span></td></tr>';
      });
    });
    var activeRows = LESSONS.map(function (L) {
      return '<tr class="active-row"><td data-label="тема"><b>Тема ' + esc(L.code) + ' — ' + esc(L.titleEn) + '</b><br><span class="muted">' + esc(L.titleRu) + ' · СГ.02 Иностранный язык в профессиональной деятельности</span></td>' +
        '<td data-label="статус"><a href="#/lesson/' + esc(L.id) + '">открыть урок →</a></td></tr>';
    }).join("");
    app.innerHTML =
      '<section class="hero"><div class="hero-panel"><span class="kicker">готовые уроки · сг.02</span>' +
      '<h2>maritime english</h2>' +
      '<p>Готовые уроки по темам программы: слайды, вокабуляр с озвучкой, текст с озвучкой.</p>' +
      '<p class="hero-links"><a class="hero-link" href="#/lesson/' + esc(first.id) + '">открыть урок ' + esc(first.code) + ' →</a>' +
      '<a class="hero-link dim dl-btn" href="files/' + esc(first.pdf) + '">скачать pdf · 8 слайдов</a><span class="muted dl-note" style="display:none">PDF — в папке pres/ проекта.</span></p>' +
      '<p class="hero-meta">СГ.02 · 26.02.03 Судовождение</p></div>' +
      '<figure class="hero-photo"><img src="' + photoURL('container-ship.jpg') + '" alt="Container ship in port"><figcaption>container ship — контейнеровоз</figcaption></figure></section>' +
      modeBanner() +
      '<section class="log-section"><div class="section-head"><span class="kicker">журнал тем</span><h2>все темы программы</h2>' +
      '</div>' +
      '<table class="log-table"><thead><tr><th>тема</th><th>статус</th></tr></thead><tbody>' +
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
    stopProgressTimer();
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
    document.getElementById("finishLesson").onclick = function () {
      if (!confirm("Завершить урок? Сессия " + curSession + " и все оценки будут удалены.")) return;
      stopProgressTimer();
      Backend.finishSession(curSession).then(function () {
        curSession = null;
        try { localStorage.removeItem("me_last_session"); } catch (e) {}
        document.getElementById("sessionBox").innerHTML = '<p class="muted">Урок завершён, сессия удалена.</p>';
        var b = document.getElementById("startSession");
        b.disabled = false; b.textContent = "Начать задания — создать сессию и QR-код";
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
  var PROG_TICKS = [["tf", "True/False"], ["matching", "Сопоставление"], ["diagram", "Схема"], ["gaps", "Пропуски"], ["quiz", "Квиз"], ["logbook", "Логбук"]];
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
          '<p class="muted">' + esc(t.titleRu) + ' • 6 заданий • ' + D.tasks.maxScore + ' баллов • Оценка: 90–100% = 5, 75–89% = 4, 60–74% = 3, меньше 60% = 2.</p></div>' +
          '<div id="studentBox"></div>';
        var box = document.getElementById("studentBox");
        st = { code: code, surname: "", group: "", startedAt: null,
          diagramSelected: null, diagramSolved: {}, diagramScore: 0,
          logbookScore: 0, logbookChecked: false };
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
    var lb = D.tasks.logbook;
    var lbParts = lb.parts.map(function (p) {
      var m = /^\{(\d+)\}$/.exec(p);
      if (!m) return esc(p);
      var gi = parseInt(m[1], 10);
      return '<select data-log="' + gi + '"><option value="">—</option>' +
        lb.gaps[gi].options.map(function (o) { return '<option>' + esc(o) + '</option>'; }).join("") + '</select>';
    }).join("");
    var diag = D.tasks.diagram;
    var diagList = diag.markers.map(function (k, i) {
      return '<p class="muted" data-diag-item="' + k + '">Маркер №' + (i + 1) + ' — …</p>';
    }).join("");
    box.innerHTML =
      '<div class="progress"><div id="taskProg" style="width:0%"></div></div>' +
      '<p class="muted" id="taskProgLabel">0 из ' + D.tasks.maxScore + '</p>' +
      '<div class="task"><h3>1. True or False? — 6 баллов</h3>' + tf + '</div>' +
      '<div class="task"><h3>2. Сопоставь слово и значение — 6 баллов</h3>' + match + '</div>' +
      '<div class="task"><h3>3. ' + esc(diag.title || "Ключевые понятия") + ' — 6 баллов</h3>' +
      '<div id="diagBox">' + topicSVG(true, diag.markers) + '</div>' +
      '<p id="diagLabel"><b>Выбери маркер на схеме.</b></p>' +
      '<p><select id="diagTerm"><option value="">— выбери слово —</option>' +
      diag.options.map(function (o) { return '<option>' + esc(o) + '</option>'; }).join("") + '</select> ' +
      '<button class="btn small" id="diagCheck">Проверить</button></p>' +
      '<div id="diagList">' + diagList + '</div></div>' +
      '<div class="task"><h3>4. Заполни пропуски — 4 балла</h3>' + gaps + '</div>' +
      '<div class="task"><h3>5. Квиз — выбери ответ — 4 балла</h3>' + quiz + '</div>' +
      '<div class="task"><h3>6. Логбук — выбери слово — 4 балла</h3>' +
      '<p><b>' + esc(lb.heading) + '</b></p>' +
      '<div style="font-family:\'Martian Mono\',monospace;background:var(--surface);border:1px solid var(--line);border-left:3px solid var(--red);padding:20px;border-radius:4px;line-height:2.1">' + lbParts + '</div>' +
      '<p style="margin-top:12px"><button class="btn small" id="logCheck">Проверить логбук</button> <span id="logMsg" class="muted"></span></p></div>' +
      '<p><button class="btn gold" id="stSubmit">Отправить результат</button></p>' +
      '<p class="muted">После отправки результат уйдёт преподавателю. Вернуться и исправить уже нельзя.</p>';
    document.querySelectorAll("#diagBox .hot").forEach(function (g) {
      g.addEventListener("click", function () { diagramSelect(g.getAttribute("data-term")); });
    });
    document.getElementById("diagCheck").onclick = diagramCheck;
    document.getElementById("logCheck").onclick = checkLogbook;
    box.querySelectorAll('input[type="radio"], select').forEach(function (el) {
      el.addEventListener("change", updateProgress);
    });
    document.getElementById("stSubmit").onclick = submitStudent;
    updateProgress();
  }
  /* ---------- diagram (task 3): pick a numbered marker, pick its term, check ---------- */
  function diagramSelect(term) {
    if (st.diagramSolved[term]) return;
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
    var idx = D.tasks.diagram.markers.indexOf(term);
    var lbl = document.getElementById("diagLabel");
    if (lbl) lbl.innerHTML = "Маркер №" + (idx + 1) + " — выбери слово в списке и нажми «Проверить».";
    var sel = document.getElementById("diagTerm");
    if (sel) sel.value = "";
  }
  function diagramCheck() {
    var term = st.diagramSelected;
    var sel = document.getElementById("diagTerm");
    if (!term) { alert("Сначала выбери маркер на схеме."); return; }
    if (!sel || !sel.value) { alert("Выбери слово в списке."); return; }
    var g = document.querySelector('#diagBox .hot[data-term="' + term + '"]');
    var lbl = document.getElementById("diagLabel");
    if (sel.value === term) {
      st.diagramSolved[term] = true;
      st.diagramScore++;
      if (g) {
        g.classList.add("done");
        var c = g.querySelector("circle");
        if (c) { c.style.stroke = ""; c.style.strokeWidth = ""; }
      }
      var item = document.querySelector('[data-diag-item="' + term + '"]');
      if (item) {
        item.textContent = "Маркер №" + (D.tasks.diagram.markers.indexOf(term) + 1) + " — " + term;
        item.style.color = "#1E7A34";
      }
      var next = null;
      D.tasks.diagram.markers.forEach(function (k) { if (!next && !st.diagramSolved[k]) next = k; });
      st.diagramSelected = null;
      if (next) diagramSelect(next);
      else if (lbl) lbl.innerHTML = "Схема пройдена: " + st.diagramScore + " из " + D.tasks.diagram.markers.length + ".";
      updateProgress();
    } else {
      if (g) { g.classList.add("wrong"); setTimeout(function () { if (g) g.classList.remove("wrong"); }, 900); }
      if (lbl) lbl.textContent = "Неверно — попробуй ещё раз.";
    }
  }
  /* ---------- logbook cloze (task 6): grade all 4 gaps at once, then lock ---------- */
  function checkLogbook() {
    var lb = D.tasks.logbook;
    var missing = [];
    lb.gaps.forEach(function (g, i) {
      var s = document.querySelector('select[data-log="' + i + '"]');
      if (!s || !s.value) missing.push(i + 1);
    });
    if (missing.length) { alert("Логбук: заполни все пропуски (№" + missing.join(", ") + ")."); return; }
    var score = 0;
    lb.gaps.forEach(function (g, i) {
      var s = document.querySelector('select[data-log="' + i + '"]');
      var ok = s.value === g.answer;
      if (ok) score++;
      s.style.borderColor = ok ? "#1E7A34" : "#B23A25";
      s.style.background = ok ? "#E7F0E8" : "#F7E8E4";
      s.disabled = true;
    });
    st.logbookScore = score;
    st.logbookChecked = true;
    var msg = document.getElementById("logMsg");
    if (msg) msg.textContent = "Логбук: " + score + " из " + lb.gaps.length + " верно.";
    var btn = document.getElementById("logCheck");
    if (btn) btn.disabled = true;
    updateProgress();
  }
  /* ---------- progress bar + live progress ---------- */
  function taskCounts() {
    var c = { tf: 0, matching: 0, diagram: 0, gaps: 0, quiz: 0, logbook: 0 };
    D.tasks.trueFalse.forEach(function (q, i) {
      if (document.querySelector('input[name="tf' + i + '"]:checked')) c.tf++;
    });
    D.tasks.matching.forEach(function (m, i) {
      var s = document.querySelector('select[data-match="' + i + '"]');
      if (s && s.value) c.matching++;
    });
    c.diagram = st ? st.diagramScore : 0;
    D.tasks.gaps.forEach(function (g, i) {
      var s = document.querySelector('select[data-gap="' + i + '"]');
      if (s && s.value) c.gaps++;
    });
    D.tasks.quiz.forEach(function (q, i) {
      if (document.querySelector('input[name="quiz' + i + '"]:checked')) c.quiz++;
    });
    D.tasks.logbook.gaps.forEach(function (g, i) {
      var s = document.querySelector('select[data-log="' + i + '"]');
      if (s && s.value) c.logbook++;
    });
    return c;
  }
  function currentProgress() {
    var c = taskCounts();
    var defs = [
      { key: "tf", name: "True or False?", n: c.tf, total: D.tasks.trueFalse.length },
      { key: "matching", name: "Сопоставь слово и значение", n: c.matching, total: D.tasks.matching.length },
      { key: "diagram", name: "Схема судна", n: c.diagram, total: D.tasks.diagram.markers.length },
      { key: "gaps", name: "Заполни пропуски", n: c.gaps, total: D.tasks.gaps.length },
      { key: "quiz", name: "Квиз — выбери ответ", n: c.quiz, total: D.tasks.quiz.length },
      { key: "logbook", name: "Логбук — выбери слово", n: c.logbook, total: D.tasks.logbook.gaps.length }
    ];
    var answered = 0, cur = null;
    defs.forEach(function (d, i) {
      answered += d.n;
      if (!cur && d.n < d.total) cur = { name: d.name, index: i + 1 };
    });
    if (!cur) cur = { name: "Все задания выполнены", index: 6 };
    var perTask = {};
    defs.forEach(function (d) { perTask[d.key] = d.n + "/" + d.total; });
    return {
      surname: st.surname, group: st.group, currentTask: cur,
      answered: answered, total: D.tasks.maxScore, perTask: perTask,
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
  function submitStudent() {
    var missing = [];
    D.tasks.trueFalse.forEach(function (q, i) {
      if (!document.querySelector('input[name="tf' + i + '"]:checked')) missing.push("задание 1, №" + (i + 1));
    });
    D.tasks.matching.forEach(function (m, i) {
      var v = document.querySelector('select[data-match="' + i + '"]').value;
      if (!v) missing.push("задание 2, «" + m.word + "»");
    });
    if (st.diagramScore < D.tasks.diagram.markers.length) missing.push("задание 3 (схема)");
    D.tasks.gaps.forEach(function (g, i) {
      if (!document.querySelector('select[data-gap="' + i + '"]').value) missing.push("задание 4, №" + (i + 1));
    });
    D.tasks.quiz.forEach(function (q, i) {
      if (!document.querySelector('input[name="quiz' + i + '"]:checked')) missing.push("задание 5, №" + (i + 1));
    });
    if (!st.logbookChecked) missing.push("задание 6 (логбук)");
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
    score += st.logbookScore;
    var max = D.tasks.maxScore;
    var pct = Math.round(score / max * 100);
    var grade = gradeOf(pct);
    var result = { surname: st.surname, group: st.group, score: score, max: max, pct: pct, grade: grade };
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
      '<p>Оценка: <b class="grade' + r.grade + '" style="font-size:1.4rem">' + r.grade + '</b></p>' +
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
