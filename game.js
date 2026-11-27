/* ============================================================
   英语花园保卫战 · 游戏逻辑
   纯前端、零依赖，双击 index.html 即可游玩
   ============================================================ */
(function () {
  "use strict";

  /* ============================================================
     一、数据准备
     ============================================================ */
  const DATA = window.GAME_DATA;
  if (!DATA) {
    document.body.innerHTML = "<p style='padding:30px;font-size:18px'>数据文件加载失败，请确认 data.js 和 index.html 在同一个文件夹里。</p>";
    return;
  }

  const UNITS = DATA.units;
  const UNIT_BY_ID = {};
  UNITS.forEach(function (u) {
    UNIT_BY_ID[u.id] = u;
    u.knowledge = (DATA.knowledge && DATA.knowledge[u.id]) || [];
  });

  const ALL_WORDS = [];
  const ALL_PHRASES = [];
  UNITS.forEach(function (u) {
    u.words.forEach(function (w) {
      ALL_WORDS.push(Object.assign({}, w, { unitId: u.id, unitNo: u.no }));
    });
    u.phrases.forEach(function (p) {
      ALL_PHRASES.push(Object.assign({}, p, { unitId: u.id, unitNo: u.no }));
    });
  });

  const WORD_BY_EN = {};
  ALL_WORDS.forEach(function (w) { WORD_BY_EN[w.en.toLowerCase()] = w; });
  const QUIZ_WORDS = ALL_WORDS.filter(function (w) { return !w.noQuiz && !!w.emoji; });

  const LEVELS = [
    { id: "u1", kind: "unit", unitId: "u1" },
    { id: "u2", kind: "unit", unitId: "u2" },
    { id: "u3", kind: "unit", unitId: "u3" },
    { id: "u4", kind: "unit", unitId: "u4" },
    { id: "boss1", kind: "boss", unitIds: ["u1", "u2", "u3", "u4"], title: "花园大盗", stage: "期中大考验", emoji: "🧟", accent: "#8e5bd9" },
    { id: "u5", kind: "unit", unitId: "u5" },
    { id: "u6", kind: "unit", unitId: "u6" },
    { id: "u7", kind: "unit", unitId: "u7" },
    { id: "u8", kind: "unit", unitId: "u8" },
    { id: "boss2", kind: "boss", unitIds: ["u5", "u6", "u7", "u8"], title: "僵尸大王", stage: "期末大考验", emoji: "🧟‍♂️", accent: "#6f3ab3" }
  ];

  const SAVE_KEY = "english-garden-defense-3a-v1";
  const PRAISES = ["太棒了！", "答对啦！", "真厉害！", "很好！", "继续保持！", "漂亮！", "你真棒！"];

  /* ============================================================
     二、工具函数
     ============================================================ */
  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  function pickN(arr, n) {
    return shuffle(arr).slice(0, n);
  }

  function sampleOne(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  function zhKey(zh) {
    return String(zh || "")
      .replace(/（[^）]*）/g, "")
      .replace(/\([^)]*\)/g, "")
      .split(/[；;]/)[0]
      .trim();
  }

  function todayKey() {
    var d = new Date();
    return d.getFullYear() + "-" +
      String(d.getMonth() + 1).padStart(2, "0") + "-" +
      String(d.getDate()).padStart(2, "0");
  }

  /* ============================================================
     三、存档
     ============================================================ */
  function defaultState() {
    return {
      version: 1,
      coins: 0,
      totalCoins: 0,
      stars: {},
      completed: {},
      wrongWords: {},
      wordStats: {},
      phraseStats: {},
      kpStats: {},
      plants: [],
      settings: { sound: true, voice: true },
      stats: { answered: 0, correct: 0 },
      dailyDate: "",
      createdAt: Date.now()
    };
  }

  var state = loadState();

  function loadState() {
    var base = defaultState();
    var raw = null;
    try {
      raw = JSON.parse(localStorage.getItem(SAVE_KEY) || "null");
    } catch (e) { raw = null; }

    if (!raw || typeof raw !== "object") return base;

    base.coins = Number(raw.coins) || 0;
    base.totalCoins = Number(raw.totalCoins) || 0;
    base.stars = Object.assign({}, raw.stars || {});
    base.completed = Object.assign({}, raw.completed || {});
    base.wrongWords = Object.assign({}, raw.wrongWords || {});
    base.wordStats = Object.assign({}, raw.wordStats || {});
    base.phraseStats = Object.assign({}, raw.phraseStats || {});
    base.kpStats = Object.assign({}, raw.kpStats || {});
    base.plants = Array.isArray(raw.plants) ? raw.plants.slice() : [];
    base.settings = Object.assign({ sound: true, voice: true }, raw.settings || {});
    base.stats = Object.assign({ answered: 0, correct: 0 }, raw.stats || {});
    base.dailyDate = typeof raw.dailyDate === "string" ? raw.dailyDate : "";
    base.createdAt = Number(raw.createdAt) || Date.now();
    return base;
  }

  function save() {
    try {
      localStorage.setItem(SAVE_KEY, JSON.stringify(state));
    } catch (e) { /* 隐私模式等情况下忽略 */ }
  }

  function totalStars() {
    var total = 0;
    Object.keys(state.stars).forEach(function (k) { total += Number(state.stars[k]) || 0; });
    return total;
  }

  function masteredCount() {
    var n = 0;
    QUIZ_WORDS.forEach(function (w) {
      var st = state.wordStats[w.en.toLowerCase()];
      if (st && st.correct >= 2) n++;
    });
    return n;
  }

  function hasPlant(id) { return state.plants.indexOf(id) !== -1; }

  /* ============================================================
     四、声音与语音
     ============================================================ */
  var audioCtx = null;

  function ensureAudio() {
    if (!state.settings.sound) return null;
    try {
      if (!audioCtx) {
        var Ctx = window.AudioContext || window.webkitAudioContext;
        if (!Ctx) return null;
        audioCtx = new Ctx();
      }
      if (audioCtx.state === "suspended") audioCtx.resume();
      return audioCtx;
    } catch (e) { return null; }
  }

  function beep(freq, dur, type, vol, delay, slideTo) {
    if (!state.settings.sound) return;
    var ctx = ensureAudio();
    if (!ctx) return;
    try {
      var t0 = ctx.currentTime + (delay || 0);
      var osc = ctx.createOscillator();
      var gain = ctx.createGain();
      osc.type = type || "sine";
      osc.frequency.setValueAtTime(freq, t0);
      if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
      gain.gain.setValueAtTime(0.0001, t0);
      gain.gain.exponentialRampToValueAtTime(vol || 0.05, t0 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t0);
      osc.stop(t0 + dur + 0.03);
    } catch (e) { /* ignore */ }
  }

  var SFX = {
    click: function () { beep(520, 0.05, "triangle", 0.025); },
    correct: function () { beep(660, 0.1, "triangle", 0.05); beep(880, 0.16, "triangle", 0.05, 0.09); },
    wrong: function () { beep(220, 0.2, "sawtooth", 0.04, 0, 140); },
    shoot: function () { beep(920, 0.08, "square", 0.02, 0, 300); },
    hit: function () { beep(150, 0.09, "square", 0.035); },
    down: function () { beep(300, 0.22, "sawtooth", 0.05, 0, 80); },
    coin: function () { beep(1200, 0.05, "sine", 0.025); beep(1600, 0.09, "sine", 0.025, 0.05); },
    heart: function () { beep(170, 0.3, "sawtooth", 0.05, 0, 60); },
    win: function () {
      [523, 659, 784, 1047].forEach(function (f, i) { beep(f, 0.18, "triangle", 0.05, i * 0.12); });
    },
    lose: function () {
      [392, 330, 262].forEach(function (f, i) { beep(f, 0.24, "triangle", 0.045, i * 0.15); });
    },
    shield: function () { beep(1400, 0.12, "sine", 0.03); beep(900, 0.18, "sine", 0.03, 0.1); },
    step: function () { beep(110, 0.08, "square", 0.03); },
    combo: function () {
      [880, 1100, 1320, 1760].forEach(function (f, i) { beep(f, 0.12, "triangle", 0.04, i * 0.07); });
    },
    buy: function () {
      [660, 880, 1320].forEach(function (f, i) { beep(f, 0.12, "triangle", 0.045, i * 0.08); });
    }
  };

  var voices = [];
  var speechSupported = typeof window.speechSynthesis !== "undefined" &&
    typeof window.SpeechSynthesisUtterance !== "undefined";
  var AUDIO_MANIFEST = window.AUDIO_MANIFEST || {};
  var audioCache = {};
  var currentAudio = null;
  var speechWarned = false;

  function loadVoices() {
    if (!("speechSynthesis" in window)) return;
    try { voices = window.speechSynthesis.getVoices() || []; } catch (e) { voices = []; }
  }

  if ("speechSynthesis" in window) {
    loadVoices();
    try { window.speechSynthesis.onvoiceschanged = loadVoices; } catch (e) { /* ignore */ }
  }

  function stopBundledAudio() {
    if (!currentAudio) return;
    try {
      currentAudio.pause();
      currentAudio.currentTime = 0;
    } catch (e) { /* ignore */ }
    currentAudio = null;
  }

  // 提前加载当前题的音频，点击 🔊 时更跟手
  function preloadBundledAudio(text) {
    var key = String(text == null ? "" : text);
    if (!key || audioCache[key]) return;
    var file = AUDIO_MANIFEST[key] || AUDIO_MANIFEST[key.trim()];
    if (!file) return;
    try {
      var el = new Audio(file);
      el.preload = "auto";
      audioCache[key] = el;
    } catch (e) { /* ignore */ }
  }

  // 优先播放随游戏打包的 MP3：不依赖手机是否装有英文语音包，
  // 微信 / 系统浏览器里也能正常出声。
  function playBundledAudio(text, rate) {
    var key = String(text == null ? "" : text);
    var file = AUDIO_MANIFEST[key] || AUDIO_MANIFEST[key.trim()];
    if (!file) return false;
    try {
      var el = audioCache[key];
      if (!el) {
        el = new Audio(file);
        el.preload = "auto";
        audioCache[key] = el;
      }
      stopBundledAudio();
      try { el.currentTime = 0; } catch (e) { /* ignore */ }
      el.playbackRate = 1;
      el.volume = 1;
      currentAudio = el;
      var p = el.play();
      if (p && typeof p.catch === "function") {
        p.catch(function () {
          if (currentAudio === el) currentAudio = null;
          speakWithBrowser(text, rate);
        });
      }
      return true;
    } catch (e) {
      return false;
    }
  }

  function speakWithBrowser(text, rate) {
    if (!speechSupported) {
      if (!speechWarned) {
        speechWarned = true;
        toast("当前浏览器不支持朗读，请用 Chrome 或 Safari 打开");
      }
      return;
    }
    try {
      if (!voices.length) loadVoices();
      if (window.speechSynthesis.paused) window.speechSynthesis.resume();
      window.speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(String(text));
      var en = voices.filter(function (v) { return /^en([-_]|$)/i.test(v.lang); });
      var chosen = en.filter(function (v) { return /en[-_]GB/i.test(v.lang); })[0] ||
                   en.filter(function (v) { return /en[-_]US/i.test(v.lang); })[0] ||
                   en[0];
      if (chosen) u.voice = chosen;
      u.lang = chosen ? chosen.lang : "en-GB";
      u.rate = typeof rate === "number" ? rate : 0.85;
      u.pitch = 1.02;
      u.volume = 1;
      window.speechSynthesis.speak(u);
    } catch (e) { /* ignore */ }
  }

  function speak(text, rate) {
    if (!state.settings.voice || !text) return;
    if (playBundledAudio(text, rate)) return;
    speakWithBrowser(text, rate);
  }

  function stopSpeech() {
    stopBundledAudio();
    try { window.speechSynthesis.cancel(); } catch (e) { /* ignore */ }
  }

  function pulseSpeakButton() {
    var btn = $("#btn-speak");
    if (!btn) return;
    btn.classList.add("playing");
    setTimeout(function () { btn.classList.remove("playing"); }, 700);
  }

  /* ============================================================
     五、屏幕与弹窗
     ============================================================ */
  var currentScreen = "home";
  var toastTimer = null;

  function showScreen(name) {
    $$(".screen").forEach(function (s) {
      s.classList.toggle("active", s.id === "screen-" + name);
    });
    currentScreen = name;
    if (name === "home") renderHome();
    if (name === "map") renderMap();
    if (name === "shop") renderShop();
    if (name === "atlas") renderAtlas();
    if (name === "wrong") renderWrongPage();
    window.scrollTo(0, 0);
  }

  function openModal(html) {
    $("#modal-card").innerHTML = html;
    $("#modal").classList.remove("hidden");
    document.body.classList.add("modal-open");
  }

  function closeModal() {
    $("#modal").classList.add("hidden");
    $("#modal-card").innerHTML = "";
    document.body.classList.remove("modal-open");
  }

  function toast(msg, ms) {
    var el = $("#toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove("show"); }, ms || 1900);
  }

  /* ============================================================
     六、首页
     ============================================================ */
  function renderHome() {
    var stars = totalStars();
    var mastered = masteredCount();
    var wrong = Object.keys(state.wrongWords).length;

    $("#home-stats").innerHTML =
      '<span class="stat-pill">🪙 ' + state.coins + " 金币</span>" +
      '<span class="stat-pill">⭐ ' + stars + " / " + (LEVELS.length * 3) + "</span>" +
      '<span class="stat-pill">📚 掌握 ' + mastered + " 词</span>" +
      '<span class="stat-pill">📕 错词 ' + wrong + "</span>";

    var hasProgress = stars > 0 || state.coins > 0 || mastered > 0;
    $("#btn-play").textContent = hasProgress ? "🌱 继续闯关" : "🌱 开始闯关";
  }

  function injectHomeCharacters() {
    var box = $("#home-characters");
    if (!box || box.getAttribute("data-ready") === "1") return;
    box.innerHTML =
      '<div class="home-char home-char-pea">' + peaSVG() + "</div>" +
      '<div class="home-char home-char-z1">' + zombieSVG(false) + "</div>" +
      '<div class="home-char home-char-z2">' + zombieSVG(false) + "</div>";
    box.setAttribute("data-ready", "1");
  }

  /* ============================================================
     七、地图
     ============================================================ */
  function levelInfo(lv) {
    if (lv.kind === "unit") {
      var u = UNIT_BY_ID[lv.unitId];
      return { title: u.title, zh: u.zh, stage: u.stage, emoji: u.emoji, accent: u.accent };
    }
    return {
      title: lv.title,
      zh: "复习 " + lv.unitIds.map(function (id) { return "Unit " + UNIT_BY_ID[id].no; }).join(" / "),
      stage: lv.stage,
      emoji: lv.emoji,
      accent: lv.accent
    };
  }

  function getCurrentLevelIndex() {
    // 全部关卡自由选择；“当前”只用来高亮推荐的第一关
    for (var i = 0; i < LEVELS.length; i++) {
      if (!(Number(state.stars[LEVELS[i].id]) > 0)) return i;
    }
    return LEVELS.length - 1;
  }

  function unitPlan(unitId) {
    var u = UNIT_BY_ID[unitId];
    var words = u.words.filter(function (w) { return !w.noQuiz && !!w.emoji; }).length;
    var phrases = u.phrases.length;
    var sentences = Math.min(2, u.sentences.length);
    var knowledge = u.knowledge.length;
    return {
      words: words,
      phrases: phrases,
      sentences: sentences,
      knowledge: knowledge,
      total: words + phrases + sentences + knowledge
    };
  }

  function coverageForUnits(unitIds) {
    var words = { seen: 0, total: 0 };
    var phrases = { seen: 0, total: 0 };
    var knowledge = { seen: 0, total: 0 };

    unitIds.forEach(function (id) {
      var u = UNIT_BY_ID[id];
      if (!u) return;

      u.words.forEach(function (w) {
        if (w.noQuiz || !w.emoji) return;
        words.total++;
        var st = state.wordStats[w.en.toLowerCase()];
        if (st && st.seen > 0) words.seen++;
      });

      u.phrases.forEach(function (p) {
        phrases.total++;
        var st = state.phraseStats[String(p.en).toLowerCase()];
        if (st && st.seen > 0) phrases.seen++;
      });

      u.knowledge.forEach(function (kp) {
        knowledge.total++;
        var st = state.kpStats[kp.id];
        if (st && st.seen > 0) knowledge.seen++;
      });
    });

    return {
      words: words,
      phrases: phrases,
      knowledge: knowledge,
      allDone: words.seen >= words.total && phrases.seen >= phrases.total && knowledge.seen >= knowledge.total
    };
  }

  function coverageTag(st) {
    if (!st || !st.seen) return "";
    if ((st.correct || 0) >= 2) return "★ 已掌握";
    if ((st.correct || 0) > 0) return "★ 学习中";
    return "已练";
  }

  function covChip(label, stat) {
    var done = stat && stat.total > 0 && stat.seen >= stat.total;
    return '<span class="cov-chip' + (done ? " done" : "") + '">' +
      label + " " + (stat ? stat.seen : 0) + "/" + (stat ? stat.total : 0) +
      (done ? " ✔" : "") + "</span>";
  }

  function introRowHTML(emoji, en, zh, rate, tag) {
    return '<button class="intro-row" data-speak="' + esc(en) + '" data-rate="' + rate + '">' +
      '<span class="ir-emoji">' + esc(emoji || "📝") + "</span>" +
      '<span class="ir-text">' +
        '<span class="ir-en">' + esc(en) + "</span>" +
        '<span class="ir-zh">' + esc(zh) + "</span>" +
      "</span>" +
      (tag ? '<span class="ir-tag">' + esc(tag) + "</span>" : "") +
    "</button>";
  }

  function renderMap() {
    $("#map-coins").textContent = "🪙 " + state.coins;

    var dailyDone = state.dailyDate === todayKey();
    $("#btn-daily").classList.toggle("done", dailyDone);
    $("#daily-desc").textContent = dailyDone ? "今天已完成 ✔ 明天再来" : "已学单元混合 · 双倍金币";

    var wrongCount = Object.keys(state.wrongWords).length;
    $("#review-desc").textContent = wrongCount ? wrongCount + " 个待巩固单词" : "暂无错词，太棒了";
    $("#btn-review").classList.toggle("done", wrongCount === 0);

    var currentIdx = getCurrentLevelIndex();

    $("#level-list").innerHTML = LEVELS.map(function (lv, idx) {
      var info = levelInfo(lv);
      var starCount = Number(state.stars[lv.id]) || 0;
      var isBoss = lv.kind === "boss";
      var isCurrent = idx === currentIdx && starCount === 0;
      var zhLine = lv.kind === "unit" ? UNIT_BY_ID[lv.unitId].zh : info.zh;
      var kicker = isBoss ? "BOSS · " + info.stage : "Unit " + UNIT_BY_ID[lv.unitId].no + " · " + info.stage;

      var cov = isBoss ? null : coverageForUnits([lv.unitId]);
      var qCount = isBoss ? 15 : unitPlan(lv.unitId).total;
      var covLine = cov
        ? ('🔤 ' + cov.words.seen + "/" + cov.words.total +
           ' · 🧩 ' + cov.phrases.seen + "/" + cov.phrases.total +
           ' · 💡 ' + cov.knowledge.seen + "/" + cov.knowledge.total +
           (cov.allDone ? ' · 全覆盖' : ''))
        : '';

      var starHTML = [1, 2, 3].map(function (n) {
        return '<span class="node-star ' + (n <= starCount ? "on" : "") + '">★</span>';
      }).join("");

      return '<button class="level-node ' + (isBoss ? "boss " : "") + (isCurrent ? "current" : "") + '"' +
        ' data-level="' + lv.id + '">' +
        '<span class="node-dot" style="--accent:' + info.accent + '">' + info.emoji + "</span>" +
        '<span class="node-card">' +
          '<span class="node-kicker">' + esc(kicker) + "</span>" +
          '<span class="node-title">' + esc(info.title) + "</span>" +
          '<span class="node-zh">' + esc(zhLine) + "</span>" +
          '<span class="node-stars">' + starHTML + "</span>" +
          (covLine ? '<span class="node-coverage ' + (cov.allDone ? "done" : "") + '">' + covLine + "</span>" : "") +
        "</span>" +
        '<span class="node-meta">' +
          '<span class="node-badge">' + (isBoss ? "BOSS" : "第 " + (idx + 1) + " 关") + "</span>" +
          "<span>" + qCount + " 题</span>" +
        "</span>" +
      "</button>";
    }).join("");
  }

  function openLevelIntro(levelId) {
    var idx = -1;
    LEVELS.forEach(function (lv, i) { if (lv.id === levelId) idx = i; });
    if (idx < 0) return;
    var lv = LEVELS[idx];

    var info = levelInfo(lv);
    var words = [];
    var unitNote = "";
    var plan = lv.kind === "unit" ? unitPlan(lv.unitId) : null;
    var cov = lv.kind === "unit" ? coverageForUnits([lv.unitId]) : null;
    var coverageHTML = "";
    var phraseHTML = "";
    var sentenceHTML = "";
    var knowledgeHTML = "";

    if (lv.kind === "unit") {
      var u = UNIT_BY_ID[lv.unitId];
      // 图鉴式展示本单元全部词条，包括句子中出现的功能词
      words = u.words;
      unitNote = "Unit " + u.no + " · " + u.zh;

      coverageHTML = '<div class="intro-coverage">' +
        covChip("🔤 单词", cov.words) +
        covChip("🧩 短语", cov.phrases) +
        covChip("💡 知识点", cov.knowledge) +
        '<span class="cov-chip sample">💬 句型 · 本关抽 ' + plan.sentences + ' 句</span>' +
      "</div>";

      phraseHTML = '<div class="intro-section">' +
        '<div class="intro-section-title">🧩 本单元全部短语 · 每一条都会考到</div>' +
        '<div class="intro-list">' +
          u.phrases.map(function (p) {
            var st = state.phraseStats[String(p.en).toLowerCase()] || {};
            return introRowHTML(p.emoji || "🧩", p.en, p.zh, 0.82, coverageTag(st));
          }).join("") +
        "</div>" +
      "</div>";

      sentenceHTML = '<div class="intro-section">' +
        '<div class="intro-section-title">💬 重点句型 · 本关随机抽 ' + plan.sentences + ' 句</div>' +
        '<div class="intro-list">' +
          u.sentences.map(function (s) {
            return introRowHTML("💬", s.en, s.zh, 0.88, "");
          }).join("") +
        "</div>" +
      "</div>";

      if (u.knowledge.length) {
        knowledgeHTML = '<div class="intro-section">' +
          '<div class="intro-section-title">💡 本单元知识点 · 选词填空</div>' +
          u.knowledge.map(function (kp) {
            var st = state.kpStats[kp.id] || {};
            var tag = coverageTag(st);
            return '<div class="ik-row">' +
              '<div class="ik-head">' +
                '<div class="ik-title">' + esc(kp.title) + "</div>" +
                (tag ? '<span class="ik-tag">' + esc(tag) + "</span>" : "") +
              "</div>" +
              '<div class="ik-tip">' + esc(kp.tip) + "</div>" +
            "</div>";
          }).join("") +
        "</div>";
      }
    } else {
      words = [];
      lv.unitIds.forEach(function (id) {
        var uu = UNIT_BY_ID[id];
        words = words.concat(uu.words.filter(function (w) { return !w.noQuiz; }));
      });
      words = pickN(words, 18);
      unitNote = "混合复习 " + lv.unitIds.map(function (id) { return "Unit " + UNIT_BY_ID[id].no; }).join(" · ");
    }

    var wordHTML = words.map(function (w) {
      var st = state.wordStats[w.en.toLowerCase()] || {};
      var tag = w.noQuiz ? "句型词" : coverageTag(st);
      return '<button class="intro-word' + (w.noQuiz ? " func" : "") + '" data-speak="' + esc(w.en) + '" data-rate="0.78">' +
        '<span class="iw-emoji">' + esc(w.emoji || "🔤") + "</span>" +
        '<span class="iw-text">' +
          '<span class="iw-en">' + esc(w.en) + "</span>" +
          '<span class="iw-zh">' + esc(w.zh) + "</span>" +
          (tag ? '<span class="iw-tag">' + esc(tag) + "</span>" : "") +
        "</span>" +
      "</button>";
    }).join("");

    var stars = Number(state.stars[lv.id]) || 0;
    var qCount = lv.kind === "unit" ? plan.total : 15;
    var planLine = lv.kind === "unit"
      ? "本关 " + plan.total + " 题：覆盖 " + plan.words + " 个重点词 + " + plan.phrases + " 个短语 + " + plan.sentences + " 个句子 + " + plan.knowledge + " 个知识点"
      : "15 题混合复习，检验四个单元的综合掌握";
    var noteText = lv.kind === "unit"
      ? "本关会把本单元全部重点词、全部短语和知识点都练到；句型随机抽题。点击任意内容可以先听一遍。"
      : "BOSS 关会从四个单元混合抽题。点击单词可以先听一遍。";

    openModal(
      '<button class="modal-close" data-close-modal aria-label="关闭">✕</button>' +
      '<span class="modal-kicker">' + (lv.kind === "boss" ? "BOSS 关卡" : "Unit " + UNIT_BY_ID[lv.unitId].no) + "</span>" +
      '<h2 class="modal-title">' + esc(info.title) + "</h2>" +
      '<p class="modal-sub">' + esc(info.zh) + " · " + esc(info.stage) + "</p>" +
      '<div class="intro-meta">' +
        '<span class="pill">' + qCount + " 题</span>" +
        "<span class=\"pill\">❤️ " + (3 + (hasPlant("wallnut") ? 1 : 0)) + " 颗爱心</span>" +
        '<span class="pill">⭐ 最佳 ' + stars + " 星</span>" +
      "</div>" +
      '<p class="modal-sub" style="margin:2px 0 4px">' + esc(planLine) + " · " + esc(unitNote) + "</p>" +
      coverageHTML +
      '<div class="intro-section">' +
        '<div class="intro-section-title">🔤 ' + (lv.kind === "unit" ? "本单元单词（含句型中的功能词）" : "混合复习单词") + "</div>" +
        '<div class="intro-words">' + wordHTML + "</div>" +
      "</div>" +
      phraseHTML +
      sentenceHTML +
      knowledgeHTML +
      '<p class="modal-note">' + esc(noteText) + "</p>" +
      '<div class="modal-actions">' +
        '<button class="btn btn-primary" data-start-level="' + lv.id + '">🌱 开始保卫</button>' +
        '<button class="btn btn-ghost" data-close-modal>再等等</button>' +
      "</div>"
    );
  }

  /* ============================================================
     八、题目生成
     ============================================================ */
  function choiceOptions(correct, poolValues) {
    var seen = {};
    seen[String(correct)] = true;
    var wrong = [];
    shuffle(poolValues).forEach(function (v) {
      var s = String(v);
      if (!seen[s] && wrong.length < 3) {
        seen[s] = true;
        wrong.push(v);
      }
    });
    // 极端情况下补齐
    var filler = ["—", "··", "？"];
    var fi = 0;
    while (wrong.length < 3) {
      wrong.push(filler[fi++ % filler.length] + "");
    }
    return shuffle([correct].concat(wrong)).map(function (v) {
      return { label: String(v), correct: String(v) === String(correct) };
    });
  }

  function makeWordQuestion(word, type) {
    if (type === "spell") return makeSpellQuestion(word);
    if (type === "listen" && !speechSupported) return makeWordQuestion(word, "en2zh");

    var learn = {
      en: word.en,
      zh: word.zh,
      ipa: word.ipa,
      emoji: word.emoji,
      unitId: word.unitId,
      isWord: true
    };

    if (type === "en2zh") {
      var zhPool = ALL_WORDS
        .filter(function (w) { return zhKey(w.zh) !== zhKey(word.zh); })
        .map(function (w) { return w.zh; });
      return {
        type: "choice",
        mode: "en2zh",
        word: word,
        learn: learn,
        speak: word.en,
        speakRate: 0.78,
        autoSpeak: false,
        instruction: "选出正确的中文意思",
        display: { emoji: word.emoji, main: word.en, sub: word.ipa || "", mainClass: "" },
        options: choiceOptions(word.zh, zhPool)
      };
    }

    if (type === "listen") {
      var enPool = QUIZ_WORDS
        .filter(function (w) {
          return w.en.toLowerCase() !== word.en.toLowerCase() && zhKey(w.zh) !== zhKey(word.zh);
        })
        .map(function (w) { return w.en; });
      return {
        type: "choice",
        mode: "listen",
        word: word,
        learn: learn,
        speak: word.en,
        speakRate: 0.74,
        autoSpeak: true,
        instruction: "听发音，选出正确的单词",
        display: { emoji: "🎧", main: "听一听", sub: "Listen and choose", mainClass: "zh" },
        options: choiceOptions(word.en, enPool)
      };
    }

    // zh2en
    var enPool2 = QUIZ_WORDS
      .filter(function (w) {
        return w.en.toLowerCase() !== word.en.toLowerCase() && zhKey(w.zh) !== zhKey(word.zh);
      })
      .map(function (w) { return w.en; });
    return {
      type: "choice",
      mode: "zh2en",
      word: word,
      learn: learn,
      speak: word.en,
      speakRate: 0.78,
      autoSpeak: false,
      instruction: "选出对应的英文单词",
      display: { emoji: word.emoji, main: word.zh, sub: "", mainClass: "zh" },
      options: choiceOptions(word.en, enPool2)
    };
  }

  function makeSpellQuestion(word) {
    var letters = word.en.split("");
    var isAlpha = /^[A-Za-z]+$/.test(word.en);
    if (!isAlpha || letters.length < 3 || letters.length > 11) {
      return makeWordQuestion(word, "en2zh");
    }

    var blankCount = letters.length <= 5 ? 1 : 2;
    var candidates = [];
    for (var i = 0; i < letters.length; i++) {
      if (i > 0 || letters.length <= 4) candidates.push(i);
    }
    var chosen = pickN(candidates, blankCount).sort(function (a, b) { return a - b; });
    var correctLetters = chosen.map(function (idx) { return letters[idx].toLowerCase(); });

    var alphabet = "abcdefghijklmnopqrstuvwxyz";
    var decoys = [];
    var guard = 0;
    while (correctLetters.length + decoys.length < 4 && guard++ < 200) {
      var ch = alphabet[Math.floor(Math.random() * 26)];
      if (correctLetters.indexOf(ch) === -1 && decoys.indexOf(ch) === -1) decoys.push(ch);
    }

    return {
      type: "spell",
      word: word,
      learn: {
        en: word.en,
        zh: word.zh,
        ipa: word.ipa,
        emoji: word.emoji,
        unitId: word.unitId,
        isWord: true
      },
      speak: word.en,
      speakRate: 0.72,
      autoSpeak: true,
      letters: letters,
      blankIndices: chosen,
      correctLetters: correctLetters,
      chipLetters: shuffle(correctLetters.concat(decoys)),
      display: { emoji: word.emoji, zh: word.zh }
    };
  }

  function makePhraseQuestion(phrase, dir) {
    var isEn2Zh = dir === "phrase-en2zh";
    var correct = isEn2Zh ? phrase.zh : phrase.en;
    var pool = ALL_PHRASES
      .filter(function (p) {
        return zhKey(p.zh) !== zhKey(phrase.zh) &&
          p.en.toLowerCase() !== phrase.en.toLowerCase();
      })
      .map(function (p) { return isEn2Zh ? p.zh : p.en; });

    return {
      type: "choice",
      mode: dir,
      learn: {
        en: phrase.en,
        zh: phrase.zh,
        emoji: phrase.emoji,
        unitId: phrase.unitId,
        isPhrase: true
      },
      speak: phrase.en,
      speakRate: 0.82,
      autoSpeak: false,
      instruction: isEn2Zh ? "选出正确的中文意思" : "选出对应的英文短语",
      display: {
        emoji: phrase.emoji || "🧩",
        main: isEn2Zh ? phrase.en : phrase.zh,
        sub: isEn2Zh ? "Phrase" : "",
        mainClass: isEn2Zh ? "" : "zh"
      },
      options: choiceOptions(correct, pool)
    };
  }

  function tokenize(str) {
    return String(str).split(/\s+/).map(function (t) {
      return t.replace(/^[^A-Za-z0-9']+|[^A-Za-z0-9']+$/g, "");
    }).filter(Boolean);
  }

  function makeSentenceQuestion(sentence) {
    var tokens = tokenize(sentence.en);
    var scrambled = tokens.map(function (t, i) { return { t: t, i: i }; });
    var guard = 0;
    do {
      scrambled = shuffle(scrambled);
      guard++;
    } while (guard < 12 && tokens.length > 1 && scrambled.map(function (x) { return x.i; }).join(",") === tokens.map(function (_, i) { return i; }).join(","));

    return {
      type: "sentence",
      learn: {
        en: sentence.en,
        zh: sentence.zh,
        emoji: "💬",
        unitId: sentence.unitId,
        isSentence: true
      },
      speak: sentence.en,
      speakRate: 0.88,
      autoSpeak: false,
      en: sentence.en,
      zh: sentence.zh,
      tokens: tokens,
      scrambled: scrambled
    };
  }

  function makeKnowledgeQuestion(kp, unitId) {
    var example = String(kp.example).replace(/\n/g, " / ");
    return {
      type: "choice",
      mode: "grammar",
      learn: {
        en: example,
        zh: kp.quiz.explain,
        emoji: "💡",
        unitId: unitId,
        isKnowledge: true,
        id: kp.id
      },
      speak: "",
      speakRate: 0.85,
      autoSpeak: false,
      instruction: "知识点 · 选词填空",
      display: {
        emoji: "💡",
        main: kp.quiz.question,
        sub: kp.title,
        mainClass: "grammar"
      },
      options: shuffle(kp.quiz.options).map(function (v) {
        return { label: v, correct: v === kp.quiz.answer };
      })
    };
  }

  function buildUnitQuestions(unitId) {
    var unit = UNIT_BY_ID[unitId];
    // 每个重点词都单独出一题，保证本单元单词全覆盖
    var words = unit.words
      .filter(function (w) { return !w.noQuiz && !!w.emoji; })
      .map(function (w) { return Object.assign({}, w, { unitId: unitId }); });

    var mixed = shuffle(words);
    var types = shuffle(["listen", "en2zh", "zh2en", "spell"]);
    var wordQs = mixed.map(function (w, i) {
      return makeWordQuestion(w, types[i % types.length]);
    });

    // 全部短语各出一题
    var phraseQs = unit.phrases.map(function (p, i) {
      return makePhraseQuestion(
        Object.assign({}, p, { unitId: unitId }),
        i % 2 === 0 ? "phrase-en2zh" : "phrase-zh2en"
      );
    });

    // 2 个句子 + 本单元全部知识点
    var sentenceQs = pickN(unit.sentences, Math.min(2, unit.sentences.length)).map(function (s) {
      return makeSentenceQuestion(Object.assign({}, s, { unitId: unitId }));
    });
    var knowledgeQs = unit.knowledge.map(function (kp) {
      return makeKnowledgeQuestion(kp, unitId);
    });

    // 单词 + 全部短语 + 2 个句子 + 全部知识点
    return shuffle(wordQs.concat(phraseQs, sentenceQs, knowledgeQs));
  }

  function buildPoolQuestions(unitIds, count) {
    var units = unitIds.map(function (id) { return UNIT_BY_ID[id]; }).filter(Boolean);
    var words = [], phrases = [], sentences = [];

    units.forEach(function (u) {
      u.words.forEach(function (w) {
        if (!w.noQuiz && w.emoji) words.push(Object.assign({}, w, { unitId: u.id }));
      });
      u.phrases.forEach(function (p) { phrases.push(Object.assign({}, p, { unitId: u.id })); });
      u.sentences.forEach(function (s) { sentences.push(Object.assign({}, s, { unitId: u.id })); });
    });

    words = shuffle(words);
    phrases = shuffle(phrases);
    sentences = shuffle(sentences);

    var wordCount = Math.round(count * 0.62);
    var sentenceCount = Math.round(count * 0.24);
    var phraseCount = Math.max(0, count - wordCount - sentenceCount);

    var types = ["listen", "en2zh", "zh2en", "spell"];
    var wordQs = words.slice(0, Math.min(wordCount, words.length)).map(function (w, i) {
      return makeWordQuestion(w, types[i % types.length]);
    });
    var phraseQs = phrases.slice(0, Math.min(phraseCount, phrases.length)).map(function (p, i) {
      return makePhraseQuestion(p, i % 2 === 0 ? "phrase-en2zh" : "phrase-zh2en");
    });
    var sentenceQs = sentences.slice(0, Math.min(sentenceCount, sentences.length)).map(makeSentenceQuestion);

    return shuffle(wordQs.concat(phraseQs, sentenceQs)).slice(0, count);
  }

  function buildReviewQuestions() {
    var entries = Object.keys(state.wrongWords).map(function (k) { return state.wrongWords[k]; });
    var picked = shuffle(entries).slice(0, 10);
    var types = ["en2zh", "zh2en", "listen", "spell"];
    return picked.map(function (e, i) {
      var w = WORD_BY_EN[String(e.en).toLowerCase()];
      if (!w) return null;
      return makeWordQuestion(w, types[i % types.length]);
    }).filter(Boolean);
  }

  /* ============================================================
     九、SVG 卡通形象
     ============================================================ */
  function peaSVG() {
    return '<svg viewBox="0 0 130 140" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
      '<ellipse cx="62" cy="132" rx="30" ry="5.5" fill="rgba(30,60,10,.16)"/>' +
      '<path d="M54 128 C52 108 55 94 64 84" fill="none" stroke="#3f9b2f" stroke-width="9" stroke-linecap="round"/>' +
      '<path d="M56 116 C40 116 28 108 23 96 C40 95 52 101 58 110 Z" fill="#56b83a"/>' +
      '<path d="M64 110 C80 110 93 102 98 90 C80 89 68 95 62 104 Z" fill="#56b83a"/>' +
      '<circle cx="62" cy="63" r="31" fill="#74d34a"/>' +
      '<path d="M84 52 C102 50 111 56 113 67 C111 77 102 83 84 81 Z" fill="#8ee05f"/>' +
      '<circle cx="110" cy="67" r="10" fill="#63c440"/>' +
      '<circle cx="110" cy="67" r="5" fill="#3d8f25"/>' +
      '<circle cx="75" cy="55" r="6.5" fill="#fff"/>' +
      '<circle cx="77" cy="56" r="3.2" fill="#193d0e"/>' +
      '<path d="M48 36 C43 23 54 14 65 19 C70 23 69 32 63 37" fill="#56b83a"/>' +
      '<path d="M55 30 C57 24 62 21 67 23" fill="none" stroke="#3f9b2f" stroke-width="2" stroke-linecap="round"/>' +
    "</svg>";
  }

  function sunflowerSVG() {
    var petals = "";
    for (var i = 0; i < 10; i++) {
      petals += '<ellipse cx="65" cy="29" rx="9" ry="17" fill="' + (i % 2 ? "#ffca28" : "#ffd94d") + '" transform="rotate(' + (i * 36) + ' 65 65)"/>';
    }
    return '<svg viewBox="0 0 130 150" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
      '<ellipse cx="65" cy="141" rx="30" ry="5" fill="rgba(30,60,10,.14)"/>' +
      '<path d="M64 132 C62 112 64 96 66 84" fill="none" stroke="#3f9b2f" stroke-width="9" stroke-linecap="round"/>' +
      '<path d="M64 114 C48 114 36 106 31 94 C48 93 60 99 66 108 Z" fill="#56b83a"/>' +
      '<path d="M66 108 C82 108 94 100 99 88 C82 87 70 93 64 102 Z" fill="#56b83a"/>' +
      petals +
      '<circle cx="65" cy="65" r="25" fill="#f3a712"/>' +
      '<circle cx="65" cy="65" r="25" fill="none" stroke="#d98c00" stroke-width="2"/>' +
      '<circle cx="57" cy="61" r="3.6" fill="#5a3200"/>' +
      '<circle cx="73" cy="61" r="3.6" fill="#5a3200"/>' +
      '<path d="M57 73 C61 78 69 78 73 73" fill="none" stroke="#5a3200" stroke-width="2.6" stroke-linecap="round"/>' +
      '<circle cx="51" cy="70" r="3.2" fill="#ffb0a0" opacity=".7"/>' +
      '<circle cx="79" cy="70" r="3.2" fill="#ffb0a0" opacity=".7"/>' +
    "</svg>";
  }

  function wallnutSVG() {
    return '<svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
      '<ellipse cx="60" cy="132" rx="30" ry="5.5" fill="rgba(30,60,10,.16)"/>' +
      '<path d="M60 16 C31 16 15 45 17 78 C19 110 37 130 60 130 C83 130 101 110 103 78 C105 45 89 16 60 16 Z" fill="#c98b4b"/>' +
      '<path d="M60 22 C40 22 25 42 25 70 C25 78 27 86 31 92 C33 62 45 34 68 28 C65 24 63 22 60 22 Z" fill="#e0a96d" opacity=".8"/>' +
      '<path d="M88 36 C97 52 99 80 92 100" fill="none" stroke="#a96b34" stroke-width="3" stroke-linecap="round" opacity=".55"/>' +
      '<circle cx="47" cy="66" r="6" fill="#fff"/>' +
      '<circle cx="73" cy="66" r="6" fill="#fff"/>' +
      '<circle cx="48" cy="67" r="3" fill="#2b1c0e"/>' +
      '<circle cx="74" cy="67" r="3" fill="#2b1c0e"/>' +
      '<path d="M50 84 C56 88 64 88 70 84" fill="none" stroke="#5a3a1d" stroke-width="3" stroke-linecap="round"/>' +
      '<path d="M30 45 C36 41 42 40 48 41" fill="none" stroke="#a96b34" stroke-width="2.4" stroke-linecap="round"/>' +
      '<path d="M78 34 C84 37 88 41 91 46" fill="none" stroke="#a96b34" stroke-width="2.4" stroke-linecap="round"/>' +
    "</svg>";
  }

  function cloverSVG() {
    return '<svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
      '<ellipse cx="60" cy="130" rx="28" ry="5" fill="rgba(30,60,10,.14)"/>' +
      '<path d="M60 126 C60 100 60 88 60 78" fill="none" stroke="#3f9b2f" stroke-width="7" stroke-linecap="round"/>' +
      '<circle cx="45" cy="58" r="20" fill="#5fbf3f"/>' +
      '<circle cx="75" cy="58" r="20" fill="#56b83a"/>' +
      '<circle cx="60" cy="40" r="20" fill="#6bcc48"/>' +
      '<path d="M45 58 C50 55 55 55 60 58 M75 58 C70 55 65 55 60 58" fill="none" stroke="#3f8f25" stroke-width="2" stroke-linecap="round" opacity=".6"/>' +
      '<circle cx="53" cy="38" r="3" fill="#2b4a1c"/>' +
      '<circle cx="67" cy="38" r="3" fill="#2b4a1c"/>' +
      '<path d="M55 46 C58 49 62 49 65 46" fill="none" stroke="#2b4a1c" stroke-width="2.2" stroke-linecap="round"/>' +
      '<path d="M24 34 L27 40 L33 43 L27 46 L24 52 L21 46 L15 43 L21 40 Z" fill="#ffd94d"/>' +
    "</svg>";
  }

  function zombieSVG(isBoss) {
    var crown = isBoss
      ? '<path d="M48 29 L51 12 L62 21 L70 7 L79 21 L89 12 L93 29 Z" fill="#ffca28" stroke="#d89b00" stroke-width="2" stroke-linejoin="round"/>'
      : "";
    var eyeColor = isBoss ? "#e53935" : "#1e2b16";
    return '<svg viewBox="0 0 140 170" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
      '<ellipse cx="66" cy="164" rx="34" ry="5" fill="rgba(10,40,5,.18)"/>' +
      '<g class="z-legs">' +
        '<path d="M52 118 L48 152 L62 152 L66 120 Z" fill="#4b5568"/>' +
        '<path d="M74 118 L80 150 L94 148 L86 118 Z" fill="#5b6578"/>' +
        '<rect x="44" y="150" width="22" height="10" rx="5" fill="#2f3542"/>' +
        '<rect x="78" y="147" width="22" height="10" rx="5" fill="#2f3542"/>' +
      "</g>" +
      '<path d="M40 80 C36 104 42 124 58 124 L82 124 C96 122 102 102 98 78 Z" fill="#75819a"/>' +
      '<path d="M54 82 L48 110 L60 106 L64 122 L74 104 L84 118 L86 84 Z" fill="#8a97b1" opacity=".55"/>' +
      '<g class="z-arms">' +
        '<path d="M46 84 C28 84 18 92 10 100" fill="none" stroke="#9ada7a" stroke-width="13" stroke-linecap="round"/>' +
        '<path d="M48 96 C32 98 22 104 15 112" fill="none" stroke="#8fce70" stroke-width="12" stroke-linecap="round"/>' +
        '<circle cx="9" cy="101" r="7" fill="#9ada7a"/>' +
        '<circle cx="14" cy="113" r="7" fill="#8fce70"/>' +
      "</g>" +
      '<circle cx="68" cy="53" r="30" fill="#9ada7a"/>' +
      '<path d="M41 41 C42 20 57 14 75 19 C91 24 99 38 96 49 C90 38 79 34 68 35 C56 36 48 42 41 41 Z" fill="#3c4a33"/>' +
      '<circle cx="56" cy="54" r="8" fill="#fff"/>' +
      '<circle cx="80" cy="54" r="8" fill="#fff"/>' +
      '<circle cx="58" cy="55" r="3.8" fill="' + eyeColor + '"/>' +
      '<circle cx="82" cy="55" r="3.8" fill="' + eyeColor + '"/>' +
      '<path d="M50 43 C56 40 62 41 66 44" fill="none" stroke="#4a5a3e" stroke-width="2.5" stroke-linecap="round"/>' +
      '<path d="M72 44 C78 41 84 42 88 45" fill="none" stroke="#4a5a3e" stroke-width="2.5" stroke-linecap="round"/>' +
      '<path d="M53 66 C58 71 64 73 70 72" fill="none" stroke="#5b7a42" stroke-width="2.5" stroke-linecap="round"/>' +
      '<path d="M58 74 C62 84 76 84 82 73 C78 70 72 68 66 70 Z" fill="#3f2b2b"/>' +
      '<rect x="62" y="71" width="5" height="6" rx="1" fill="#f4efdc"/>' +
      '<rect x="74" y="71" width="5" height="6" rx="1" fill="#f4efdc"/>' +
      crown +
    "</svg>";
  }

  function plantSVG(id) {
    if (id === "sunflower") return sunflowerSVG();
    if (id === "wallnut") return wallnutSVG();
    if (id === "clover") return cloverSVG();
    if (id === "icepea") {
      return '<span style="display:block;filter:hue-rotate(138deg) saturate(1.35) brightness(1.05)">' + peaSVG() + "</span>";
    }
    return peaSVG();
  }

  /* ============================================================
     十、游戏状态与场景
     ============================================================ */
  var game = null;
  var lastResult = null;

  function clearGameTimers() {
    if (!game || !game.timers) return;
    game.timers.forEach(function (id) { clearTimeout(id); });
    game.timers = [];
  }

  function later(fn, ms) {
    if (!game) return;
    var id = setTimeout(function () {
      if (!game) return;
      fn();
    }, ms);
    game.timers.push(id);
  }

  function startLevelById(levelId) {
    var lv = null;
    LEVELS.forEach(function (l) { if (l.id === levelId) lv = l; });
    if (!lv) return;

    var info = levelInfo(lv);
    var questions, title, boss = false;

    if (lv.kind === "unit") {
      questions = buildUnitQuestions(lv.unitId);
      title = "Unit " + UNIT_BY_ID[lv.unitId].no + " · " + info.stage;
    } else {
      questions = buildPoolQuestions(lv.unitIds, 15);
      title = info.title + " · BOSS";
      boss = true;
    }

    startGame({
      mode: "level",
      level: lv,
      title: title,
      stage: info.stage,
      questions: questions,
      boss: boss,
      coinMult: 1
    });
  }

  function startDaily() {
    if (state.dailyDate === todayKey()) {
      toast("今天的挑战已经完成啦，明天再来！");
      return;
    }
    // 每日挑战优先使用已经练过的单元；一个都没练时从 Unit 1 开始
    var ids = [];
    LEVELS.forEach(function (lv) {
      if (lv.kind === "unit" && Number(state.stars[lv.id]) > 0) ids.push(lv.unitId);
    });
    if (!ids.length) ids = [UNITS[0].id];
    var questions = buildPoolQuestions(ids, 12);
    startGame({
      mode: "daily",
      title: "每日挑战",
      stage: "已学单元混合 · 双倍金币",
      questions: questions,
      boss: false,
      coinMult: 2
    });
  }

  function startRandom() {
    var ids = UNITS.map(function (u) { return u.id; });
    var questions = buildPoolQuestions(ids, 15);
    startGame({
      mode: "random",
      title: "全册随机挑战",
      stage: "全册混合 · 金币 ×2",
      questions: questions,
      boss: false,
      coinMult: 2
    });
  }

  function startReview() {
    var count = Object.keys(state.wrongWords).length;
    if (!count) { toast("错词本是空的，先去闯关吧～"); return; }
    var questions = buildReviewQuestions();
    if (!questions.length) { toast("没有可复习的单词啦"); return; }
    startGame({
      mode: "review",
      title: "错词特训",
      stage: "答对就从错词本移除",
      questions: questions,
      boss: false,
      coinMult: 1
    });
  }

  function startGame(cfg) {
    stopSpeech();
    if (game) { clearGameTimers(); game = null; }

    var baseHearts = 3 + (hasPlant("wallnut") ? 1 : 0);
    game = {
      mode: cfg.mode || "level",
      level: cfg.level || null,
      title: cfg.title || "闯关",
      stage: cfg.stage || "",
      questions: cfg.questions,
      index: 0,
      hearts: baseHearts,
      maxHearts: baseHearts,
      combo: 0,
      maxCombo: 0,
      correct: 0,
      coins: 0,
      coinMult: cfg.coinMult || 1,
      boss: !!cfg.boss,
      locked: false,
      ended: false,
      shieldUsed: false,
      hintUsed: false,
      zombie: null,
      timers: [],
      wrongThisLevel: [],
      ui: {},
      currentSpeak: "",
      currentRate: 0.85
    };

    setupArena();
    showScreen("game");
    updateHUD();

    var bannerText = "";
    if (cfg.mode === "daily") bannerText = "📅 每日挑战 · 双倍金币";
    else if (cfg.mode === "review") bannerText = "📕 错词特训";
    else if (game.boss) bannerText = "👑 BOSS 战 · " + game.title;
    else bannerText = "🌱 " + game.title;
    showLevelBanner(bannerText);

    // 直接渲染首题，不依赖 rAF（切换标签页时 rAF 可能暂停）
    renderQuestion();
    if (!game.zombie) spawnZombie();
  }

  function setupArena() {
    $("#plants-layer").innerHTML = "";
    $("#zombies-layer").innerHTML = "";
    $("#projectiles-layer").innerHTML = "";
    $("#fx-layer").innerHTML = "";
    $("#arena-buffs").innerHTML = "";
    $("#level-banner").classList.remove("show");
    $("#arena").classList.remove("shake");
    $("#question-area").innerHTML = "";
    $("#feedback").classList.add("hidden");
    $("#feedback").innerHTML = "";

    var mainPlant = document.createElement("div");
    mainPlant.className = "plant main";
    mainPlant.style.left = "30%";
    mainPlant.innerHTML = peaSVG();
    $("#plants-layer").appendChild(mainPlant);

    var helperIdx = 0;
    DATA.plants.forEach(function (p) {
      if (!hasPlant(p.id)) return;
      var el = document.createElement("div");
      el.className = "plant helper" + (p.id === "icepea" ? " snow" : "");
      el.style.left = (48 + helperIdx * 8) + "%";
      el.innerHTML = p.id === "icepea" ? peaSVG() : plantSVG(p.id);
      $("#plants-layer").appendChild(el);
      helperIdx++;
    });

    renderBuffs();
  }

  function renderBuffs() {
    if (!game) return;
    var buffs = [];
    if (hasPlant("sunflower")) buffs.push("🌻 金币 +20%");
    if (hasPlant("wallnut")) buffs.push("🥜 +1 爱心");
    if (hasPlant("icepea")) buffs.push(game.shieldUsed ? "❄️ 护盾已用" : "❄️ 护盾 ×1");
    if (hasPlant("clover")) buffs.push(game.hintUsed ? "🍀 提示已用" : "🍀 提示 ×1");
    $("#arena-buffs").innerHTML = buffs.map(function (b) {
      return '<span class="buff-chip">' + b + "</span>";
    }).join("");
  }

  function showLevelBanner(text) {
    var el = $("#level-banner");
    el.textContent = text;
    el.classList.add("show");
    setTimeout(function () { el.classList.remove("show"); }, 2300);
  }

  function spawnZombie() {
    if (!game || game.ended || game.zombie) return;
    var golden = !game.boss && Math.random() < 0.2;
    var el = document.createElement("div");
    el.className = "zombie" + (game.boss ? " boss" : "") + (golden ? " golden" : "") + " entering";
    el.innerHTML = '<div class="z-hp"><i></i></div>' +
      (golden ? '<div class="z-gold" aria-hidden="true">✨</div>' : "") +
      zombieSVG(game.boss);
    $("#zombies-layer").appendChild(el);

    var maxHp = game.boss ? game.questions.length : (golden ? 2 : 3);
    game.zombie = {
      el: el,
      hp: maxHp,
      maxHp: maxHp,
      golden: golden,
      step: 0,
      startLeft: game.boss ? 78 : 80,
      stepPct: game.boss ? 11 : 13
    };
    if (golden) floatAt("✨ 金币僵尸", 0.7, 0.16, "#ffd23f");
    updateZombieHP();
    setTimeout(function () {
      if (el) el.classList.remove("entering");
    }, 620);
  }

  function updateZombieHP() {
    if (!game || !game.zombie) return;
    var bar = game.zombie.el.querySelector(".z-hp i");
    if (!bar) return;
    var pct = Math.max(0, Math.min(100, (game.zombie.hp / game.zombie.maxHp) * 100));
    bar.style.width = pct + "%";
  }

  function ensureZombie() {
    if (game && !game.ended && !game.zombie) spawnZombie();
  }

  function shootPea(z) {
    var arena = $("#arena");
    if (!arena || !z) return;
    var aRect = arena.getBoundingClientRect();
    var plant = $(".plant.main");
    var sx, sy;
    if (plant) {
      var pr = plant.getBoundingClientRect();
      sx = pr.left - aRect.left + pr.width * 0.74;
      sy = pr.top - aRect.top + pr.height * 0.39;
    } else {
      sx = aRect.width * 0.3;
      sy = aRect.height * 0.6;
    }
    var zr = z.el.getBoundingClientRect();
    var tx = zr.left - aRect.left + zr.width * 0.46;
    var ty = zr.top - aRect.top + zr.height * 0.44;

    var pea = document.createElement("div");
    pea.className = "pea";
    pea.style.left = sx + "px";
    pea.style.top = sy + "px";
    $("#projectiles-layer").appendChild(pea);

    var anim;
    try {
      anim = pea.animate(
        [
          { transform: "translate(0,0) scale(.8)" },
          { transform: "translate(" + (tx - sx) + "px," + (ty - sy) + "px) scale(1.15)" }
        ],
        { duration: 360, easing: "linear" }
      );
    } catch (e) {
      pea.style.transition = "transform .36s linear";
      pea.style.transform = "translate(" + (tx - sx) + "px," + (ty - sy) + "px)";
    }

    var done = function () {
      if (pea.parentNode) pea.remove();
      createImpact(tx, ty);
    };
    if (anim && anim.onfinish !== undefined) anim.onfinish = done;
    else setTimeout(done, 380);
  }

  function createImpact(x, y) {
    var el = document.createElement("div");
    el.className = "impact";
    el.style.left = x + "px";
    el.style.top = y + "px";
    el.style.marginLeft = "-13px";
    el.style.marginTop = "-13px";
    $("#projectiles-layer").appendChild(el);
    setTimeout(function () { if (el.parentNode) el.remove(); }, 420);
  }

  function attackZombie() {
    if (!game) return;
    ensureZombie();
    var z = game.zombie;
    if (!z) return;
    shootPea(z);
    later(function () {
      if (!game || !game.zombie || game.zombie !== z || game.ended) return;
      z.hp--;
      z.el.classList.add("is-hit");
      setTimeout(function () { if (z.el) z.el.classList.remove("is-hit"); }, 360);
      updateZombieHP();
      SFX.hit();
      if (z.hp <= 0) defeatZombie(z);
    }, 330);
  }

  function defeatZombie(z) {
    z.el.classList.add("is-down");
    SFX.down();
    floatAt("💥", 0.62, 0.3, "#ffd23f");
    var bonus = z.golden ? 20 : 5;
    addCoins(bonus, true);
    if (z.golden) floatAt("🪙 金币僵尸 +" + bonus, 0.58, 0.24, "#ffd23f");
    if (game && game.zombie === z) game.zombie = null;
    setTimeout(function () {
      if (z.el && z.el.parentNode) z.el.remove();
      if (game && !game.ended && game.index < game.questions.length - 1 && !game.zombie) {
        spawnZombie();
      }
    }, 780);
  }

  function zombieAdvance() {
    if (!game) return;
    ensureZombie();
    var z = game.zombie;
    if (!z) return;

    if (hasPlant("icepea") && !game.shieldUsed) {
      game.shieldUsed = true;
      SFX.shield();
      floatAt("❄️ 护盾！", 0.65, 0.28, "#8ee7ff");
      renderBuffs();
      return;
    }

    z.step++;
    var left = Math.max(36, z.startLeft - z.step * z.stepPct);
    z.el.style.left = left + "%";
    SFX.step();

    if (z.step >= 3) {
      z.step = 0;
      setTimeout(function () {
        if (z.el && game && !game.ended) z.el.style.left = z.startLeft + "%";
      }, 480);
      loseHeart();
    }
  }

  function loseHeart() {
    if (!game) return;
    game.hearts = Math.max(0, game.hearts - 1);
    updateHUD();
    SFX.heart();
    $("#arena").classList.add("shake");
    setTimeout(function () { $("#arena").classList.remove("shake"); }, 460);
    floatAt("💔", 0.46, 0.36, "#ff8a8a");
  }

  function addCoins(n, showFloat) {
    if (!game) return;
    game.coins += n;
    state.coins += n;
    state.totalCoins = (state.totalCoins || 0) + n;
    $("#hud-coins").textContent = state.coins;
    if (showFloat) {
      floatAt("+" + n + " 🪙", 0.5 + Math.random() * 0.18, 0.18 + Math.random() * 0.16, "#ffd23f");
      SFX.coin();
    }
  }

  function floatAt(text, xRatio, yRatio, color) {
    var el = document.createElement("div");
    el.className = "float-text";
    el.textContent = text;
    el.style.left = (xRatio * 100) + "%";
    el.style.top = (yRatio * 100) + "%";
    if (color) el.style.color = color;
    $("#fx-layer").appendChild(el);
    setTimeout(function () { if (el.parentNode) el.remove(); }, 1000);
  }

  function showComboBurst(text) {
    var el = document.createElement("div");
    el.className = "combo-burst";
    el.textContent = text;
    $("#fx-layer").appendChild(el);
    setTimeout(function () { if (el.parentNode) el.remove(); }, 1250);
  }

  function coinGain() {
    if (!game) return 10;
    var base = 10;
    if (game.combo >= 5) base = 20;
    else if (game.combo >= 3) base = 15;
    if (hasPlant("sunflower")) base = Math.round(base * 1.2);
    return Math.round(base * (game.coinMult || 1));
  }

  /* ============================================================
     十一、答题界面
     ============================================================ */
  function renderQuestion() {
    if (!game || game.ended) return;
    var q = game.questions[game.index];
    if (!q) return;

    game.locked = false;
    game.ui = {};
    game.currentSpeak = q.speak || "";
    game.currentRate = q.speakRate || 0.85;
    preloadBundledAudio(q.speak);

    $("#btn-speak").classList.toggle("hidden", !q.speak);
    $("#feedback").classList.add("hidden");
    $("#feedback").innerHTML = "";
    $("#btn-hint").classList.toggle("hidden", !(hasPlant("clover") && !game.hintUsed && q.type === "choice"));

    var area = $("#question-area");
    if (q.type === "choice") {
      area.innerHTML = renderChoiceHTML(q);
    } else if (q.type === "spell") {
      area.innerHTML = renderSpellHTML(q);
      initSpellUI(q);
    } else if (q.type === "sentence") {
      area.innerHTML = renderSentenceHTML(q);
      initSentenceUI(q);
    }

    updateHUD();

    if (q.autoSpeak) {
      later(function () {
        if (!game || game.ended) return;
        speak(q.speak, q.speakRate);
        pulseSpeakButton();
      }, 320);
    }
  }

  function renderChoiceHTML(q) {
    var d = q.display;
    return '<div class="q-prompt">' +
        '<div class="q-emoji">' + esc(d.emoji || "🌟") + "</div>" +
        '<div class="q-main ' + esc(d.mainClass || "") + '">' + esc(d.main) + "</div>" +
        (d.sub ? '<div class="q-sub">' + esc(d.sub) + "</div>" : "") +
        '<div class="q-instruction">' + esc(q.instruction) + "</div>" +
        (q.mode === "listen"
          ? '<div><button class="listen-play" data-speak="' + esc(q.speak) + '" data-rate="' + (q.speakRate || 0.74) + '">🔊 点我听单词</button></div>'
          : "") +
      "</div>" +
      '<div class="options">' +
        q.options.map(function (o, i) {
          return '<button class="option" data-opt="' + i + '">' +
            '<span class="opt-key">' + "ABCD"[i] + "</span>" +
            "<span>" + esc(o.label) + "</span>" +
          "</button>";
        }).join("") +
      "</div>";
  }

  function renderSpellHTML(q) {
    return '<div class="q-prompt">' +
        '<div class="q-emoji">' + esc(q.word.emoji) + "</div>" +
        '<div class="q-main zh">' + esc(q.word.zh) + "</div>" +
        '<div class="q-instruction">补全单词，点击字母填空</div>' +
        '<div><button class="listen-play" data-speak="' + esc(q.word.en) + '" data-rate="0.72">🔊 听单词</button></div>' +
      "</div>" +
      '<div class="spell-word" id="spell-word"></div>' +
      '<div class="letter-bank" id="letter-bank"></div>' +
      '<div class="spell-actions">' +
        '<button class="btn-ghost-sm" id="btn-undo-letter">↩ 撤回</button>' +
        '<button class="btn btn-green btn-check" id="btn-check-spell" disabled>检查</button>' +
      "</div>";
  }

  function initSpellUI(q) {
    game.ui.spell = { filled: [], usedChips: [] };
    renderSpellState();
  }

  function renderSpellState() {
    if (!game || !game.ui.spell) return;
    var q = game.questions[game.index];
    var ui = game.ui.spell;
    var k = 0;

    var wordHTML = q.letters.map(function (ch, i) {
      if (q.blankIndices.indexOf(i) !== -1) {
        var v = ui.filled[k++];
        return '<span class="spell-slot ' + (v ? "filled" : "") + '">' + (v ? esc(v) : "?") + "</span>";
      }
      return '<span class="spell-letter">' + esc(ch) + "</span>";
    }).join("");
    $("#spell-word").innerHTML = wordHTML;

    $("#letter-bank").innerHTML = q.chipLetters.map(function (ch, i) {
      var used = ui.usedChips.indexOf(i) !== -1;
      return '<button class="letter-chip" data-letter="' + i + '"' + (used ? " disabled" : "") + ">" + esc(ch) + "</button>";
    }).join("");

    var done = ui.filled.length === q.blankIndices.length;
    $("#btn-check-spell").disabled = !done;
  }

  function renderSentenceHTML(q) {
    return '<div class="q-prompt">' +
        '<div class="q-emoji">🧩</div>' +
        '<div class="q-main zh">' + esc(q.zh) + "</div>" +
        '<div class="q-instruction">按顺序点击单词，拼出正确的句子</div>' +
      "</div>" +
      '<div class="sentence-answer" id="sentence-answer"></div>' +
      '<div class="sentence-bank" id="sentence-bank"></div>' +
      '<div class="sentence-actions">' +
        '<button class="btn-ghost-sm" id="btn-clear-sentence">清空</button>' +
        '<button class="btn btn-green btn-check" id="btn-check-sentence" disabled>检查</button>' +
      "</div>";
  }

  function initSentenceUI() {
    game.ui.sentence = { answer: [] };
    renderSentenceState();
  }

  function renderSentenceState() {
    if (!game || !game.ui.sentence) return;
    var q = game.questions[game.index];
    var ui = game.ui.sentence;

    var answerHTML = ui.answer.length
      ? ui.answer.map(function (id) {
          var w = q.scrambled[id];
          return '<button class="word-chip" data-answer="' + id + '">' + esc(w.t) + "</button>";
        }).join("")
      : '<span class="sentence-placeholder">点击下面的单词，按顺序拼成句子</span>';
    $("#sentence-answer").innerHTML = answerHTML;

    $("#sentence-bank").innerHTML = q.scrambled.map(function (w, id) {
      var used = ui.answer.indexOf(id) !== -1;
      return '<button class="word-chip ' + (used ? "used" : "") + '" data-token="' + id + '"' + (used ? " disabled" : "") + ">" + esc(w.t) + "</button>";
    }).join("");

    $("#btn-check-sentence").disabled = ui.answer.length !== q.tokens.length;
  }

  function handleAnswer(correct, q, selectedEl) {
    if (!game || game.locked || game.ended) return;
    game.locked = true;

    $$("#question-area button").forEach(function (b) { b.disabled = true; });
    if (q.type === "choice" && selectedEl) {
      selectedEl.classList.add(correct ? "correct" : "wrong");
      if (!correct) {
        var correctIdx = -1;
        q.options.forEach(function (o, i) { if (o.correct) correctIdx = i; });
        var correctBtn = $('.option[data-opt="' + correctIdx + '"]');
        if (correctBtn) correctBtn.classList.add("correct");
      }
    }

    var key = q.word ? q.word.en.toLowerCase() : null;

    if (key) {
      var st = state.wordStats[key] || { seen: 0, correct: 0 };
      st.seen++;
      if (correct) st.correct++;
      state.wordStats[key] = st;
    }

    if (q.learn && q.learn.isPhrase) {
      var pkey = String(q.learn.en).toLowerCase();
      var ps = state.phraseStats[pkey] || { seen: 0, correct: 0 };
      ps.seen++;
      if (correct) ps.correct++;
      state.phraseStats[pkey] = ps;
    }

    if (q.learn && q.learn.isKnowledge) {
      var kkey = q.learn.id;
      var ks = state.kpStats[kkey] || { seen: 0, correct: 0 };
      ks.seen++;
      if (correct) ks.correct++;
      state.kpStats[kkey] = ks;
    }

    state.stats.answered++;
    if (correct) state.stats.correct++;

    if (!correct && q.learn && !game.wrongThisLevel.some(function (x) {
      return String(x.en).toLowerCase() === String(q.learn.en).toLowerCase();
    })) {
      game.wrongThisLevel.push({
        en: q.learn.en,
        zh: q.learn.zh,
        emoji: q.learn.emoji || (q.type === "sentence" ? "💬" : "📝"),
        ipa: q.learn.ipa || ""
      });
    }

    if (key && !correct) {
      var entry = state.wrongWords[key];
      if (entry) entry.count = (entry.count || 1) + 1;
      else {
        state.wrongWords[key] = {
          en: q.word.en,
          zh: q.word.zh,
          emoji: q.word.emoji,
          ipa: q.word.ipa || "",
          unitId: q.word.unitId || "",
          count: 1
        };
      }
    }

    if (key && correct) {
      var old = state.wrongWords[key];
      if (old) {
        old.count = (old.count || 1) - 1;
        if (old.count <= 0) delete state.wrongWords[key];
      }
    }

    $("#progress-fill").style.width = (((game.index + 1) / game.questions.length) * 100) + "%";

    if (correct) {
      game.correct++;
      game.combo++;
      game.maxCombo = Math.max(game.maxCombo, game.combo);

      if (game.combo >= 5 && game.combo % 5 === 0) {
        var comboBonus = Math.min(40, game.combo * 2);
        addCoins(comboBonus, false);
        showComboBurst("🔥 " + game.combo + " 连击！ +" + comboBonus + " 🪙");
        SFX.combo();
      }

      var gain = coinGain();
      addCoins(gain, true);
      SFX.correct();
      SFX.shoot();
      attackZombie();
      showFeedback(true, q, gain);
      updateHUD();
      save();

      later(function () {
        if (!game || game.ended) return;
        if (game.index >= game.questions.length - 1) endLevel(game.hearts > 0);
        else nextQuestion();
      }, 1080);
    } else {
      game.combo = 0;
      SFX.wrong();
      zombieAdvance();
      showFeedback(false, q, 0);
      updateHUD();
      save();

      var failed = game.hearts <= 0;
      later(function () {
        if (!game || game.ended) return;
        if (failed || game.hearts <= 0) endLevel(false);
        else if (game.index >= game.questions.length - 1) endLevel(true);
        else nextQuestion();
      }, 1950);
    }
  }

  function nextQuestion() {
    if (!game || game.ended) return;
    game.index++;
    if (game.index >= game.questions.length) {
      endLevel(game.hearts > 0);
      return;
    }
    ensureZombie();
    renderQuestion();
  }

  function updateHUD() {
    if (!game) return;
    $("#hud-title").textContent = game.title;

    var heartsHTML = "";
    for (var i = 0; i < game.maxHearts; i++) {
      var alive = i < game.hearts;
      heartsHTML += '<span class="heart ' + (alive ? "" : "lost") + '">' + (alive ? "❤️" : "🖤") + "</span>";
    }
    $("#hud-hearts").innerHTML = heartsHTML;
    $("#hud-coins").textContent = state.coins;

    var comboEl = $("#hud-combo");
    if (game.combo >= 2) {
      comboEl.classList.remove("hidden");
      comboEl.textContent = "🔥 连击 ×" + game.combo;
    } else {
      comboEl.classList.add("hidden");
    }

    var shownIndex = Math.min(game.index + 1, game.questions.length);
    $("#hud-progress-text").textContent = "第 " + shownIndex + " / " + game.questions.length + " 题";
    $("#progress-fill").style.width = ((game.index / game.questions.length) * 100) + "%";
  }

  function showFeedback(correct, q, gain) {
    var fb = $("#feedback");
    fb.classList.remove("hidden");
    fb.classList.toggle("wrong", !correct);

    var title = correct ? sampleOne(PRAISES) : "再记一记";
    var answerText = "";
    if (q.type === "sentence") answerText = q.en;
    else if (q.type === "spell") answerText = q.word.en;
    else if (q.type === "choice") {
      var co = q.options.filter(function (o) { return o.correct; })[0];
      answerText = co ? co.label : q.learn.en;
    } else answerText = q.learn.en;

    var learnText = q.type === "sentence"
      ? q.zh
      : (q.learn.en + " · " + q.learn.zh);

    var speakText = q.speak || q.learn.en;
    var speakRate = q.speakRate || 0.85;

    fb.innerHTML =
      '<div class="fb-title">' + (correct ? "✅ " : "❌ ") + esc(title) +
        (correct && gain ? ' <span style="color:#c08a00">+' + gain + " 🪙</span>" : "") +
      "</div>" +
      '<div class="fb-answer"><span>' + esc(answerText) + "</span>" +
        '<button class="fb-speak" data-speak="' + esc(speakText) + '" data-rate="' + speakRate + '" aria-label="听发音">🔊</button>' +
      "</div>" +
      (learnText ? '<div class="fb-learn">' + esc(learnText) + "</div>" : "");
  }

  /* ============================================================
     十二、关卡结束 / 结算
     ============================================================ */
  function endLevel(success) {
    if (!game || game.ended) return;
    game.ended = true;
    clearGameTimers();
    stopSpeech();

    var total = game.questions.length;
    var accuracy = total ? game.correct / total : 0;
    var stars = 0;
    if (success) {
      stars = accuracy >= 0.9 ? 3 : accuracy >= 0.7 ? 2 : 1;
    }

    var bonus = 0;
    if (success) {
      bonus = (game.boss ? 60 : 30) + stars * 15;
      bonus *= (game.coinMult || 1);
      if (hasPlant("sunflower")) bonus = Math.round(bonus * 1.2);
      state.coins += bonus;
      state.totalCoins = (state.totalCoins || 0) + bonus;
      game.coins += bonus;
    }

    if (game.mode === "level" && game.level) {
      if (success) {
        var prev = Number(state.stars[game.level.id]) || 0;
        if (stars > prev) state.stars[game.level.id] = stars;
        var rec = state.completed[game.level.id] || { plays: 0, best: 0, correct: 0, total: 0 };
        rec.plays++;
        rec.best = Math.max(rec.best, stars);
        rec.correct += game.correct;
        rec.total += total;
        state.completed[game.level.id] = rec;
      }
    }

    if (game.mode === "daily" && success) state.dailyDate = todayKey();
    save();

    lastResult = {
      mode: game.mode,
      levelId: game.level ? game.level.id : null,
      success: success,
      stars: stars
    };

    renderResult(success, stars, accuracy, bonus);
    showScreen("result");
    SFX[success ? "win" : "lose"]();

    if (success && stars === 3) confetti();
  }

  function renderResult(success, stars, accuracy, bonus) {
    var isBoss = game.boss;
    $("#result-emoji").textContent = success ? (stars === 3 ? "🏆" : "🌻") : "😵";
    $("#result-stars").innerHTML = [1, 2, 3].map(function (n) {
      return '<span class="result-star ' + (n <= stars ? "on" : "") + '">★</span>';
    }).join("");

    var title = "";
    if (success) {
      if (isBoss) title = stars === 3 ? "僵尸王被打败啦！" : "成功守住了花园！";
      else title = stars === 3 ? "完美通关！" : "花园守住啦！";
      if (game.mode === "daily") title = "每日挑战完成！";
      if (game.mode === "review") title = "错词特训完成！";
      if (game.mode === "random") title = "随机挑战完成！";
    } else {
      title = "花园失守了…";
    }
    $("#result-title").textContent = title;

    $("#result-sub").textContent = success
      ? "答对 " + game.correct + " / " + game.questions.length + " 题 · 正确率 " +
        Math.round(accuracy * 100) + "%" + (bonus ? " · 通关奖励 +" + bonus + " 🪙" : "")
      : "别灰心，记住错词再试一次！";

    $("#result-stats").innerHTML =
      '<div class="stat-box"><b>' + game.correct + "/" + game.questions.length + "</b><span>答对题数</span></div>" +
      '<div class="stat-box"><b>' + game.maxCombo + "</b><span>最高连击</span></div>" +
      '<div class="stat-box"><b>+' + game.coins + "</b><span>本关金币</span></div>";

    var reviewHTML = "";
    if (game.wrongThisLevel.length) {
      reviewHTML += '<h3>📕 本关要复习</h3>';
      game.wrongThisLevel.forEach(function (item) {
        reviewHTML += '<div class="review-item">' +
          '<span class="ri-emoji">' + esc(item.emoji || "📝") + "</span>" +
          '<span class="ri-en">' + esc(item.en) + "</span>" +
          '<span class="ri-zh">' + esc(item.zh) + "</span>" +
          '<button class="ri-speak" data-speak="' + esc(item.en) + '" data-rate="0.8">🔊</button>' +
        "</div>";
      });
    } else {
      reviewHTML = '<h3>✨ 本关没有错词</h3><p style="font-size:13px;color:#8a9c80;line-height:1.6">全部答对，太厉害了！继续挑战下一关吧。</p>';
    }
    $("#result-review").innerHTML = reviewHTML;

    var actions = "";
    var nextLevel = null;
    if (game.mode === "level" && game.level && success) {
      var idx = -1;
      LEVELS.forEach(function (l, i) { if (l.id === game.level.id) idx = i; });
      if (idx >= 0 && idx < LEVELS.length - 1) nextLevel = LEVELS[idx + 1];
    }

    if (success && nextLevel) {
      actions += '<button class="btn btn-primary" data-action="next" data-level="' + nextLevel.id + '">下一关 →</button>';
      actions += '<div class="row">' +
        '<button class="btn btn-ghost" data-action="retry">再玩一次</button>' +
        '<button class="btn btn-ghost" data-action="map">返回地图</button>' +
      "</div>";
    } else if (success) {
      if (game.mode === "review") {
        actions += '<button class="btn btn-primary" data-action="wrong">📕 返回错词本</button>';
        if (Object.keys(state.wrongWords).length) {
          actions += '<div class="row"><button class="btn btn-ghost" data-action="retry">再练一次</button>' +
            '<button class="btn btn-ghost" data-action="map">返回地图</button></div>';
        } else {
          actions += '<button class="btn btn-ghost" data-action="map">返回地图</button>';
        }
      } else {
        actions += '<button class="btn btn-primary" data-action="map">🏡 返回地图</button>';
        if (game.mode === "level" || game.mode === "random") {
          actions += '<button class="btn btn-ghost" data-action="retry">再玩一次</button>';
        }
      }
    } else {
      actions += '<button class="btn btn-primary" data-action="retry">🌱 再试一次</button>';
      actions += '<button class="btn btn-ghost" data-action="map">返回地图</button>';
    }
    $("#result-actions").innerHTML = actions;
  }

  function confetti() {
    var colors = ["#ffb703", "#7cc94a", "#ff8fa3", "#7cc6fe", "#b388eb", "#ffd23f"];
    for (var i = 0; i < 30; i++) {
      var el = document.createElement("span");
      el.className = "confetti";
      el.textContent = Math.random() < 0.5 ? "★" : "●";
      el.style.left = Math.random() * 100 + "vw";
      el.style.color = colors[Math.floor(Math.random() * colors.length)];
      el.style.fontSize = (10 + Math.random() * 14) + "px";
      el.style.animationDuration = (1.6 + Math.random() * 1.8) + "s";
      el.style.animationDelay = (Math.random() * 0.5) + "s";
      document.body.appendChild(el);
      setTimeout(function (node) {
        return function () { if (node.parentNode) node.remove(); };
      }(el), 3600);
    }
  }

  /* ============================================================
     十三、商店 / 图鉴 / 错词本
     ============================================================ */
  function renderShop() {
    $("#shop-coins").textContent = "🪙 " + state.coins;
    $("#shop-grid").innerHTML = DATA.plants.map(function (p) {
      var owned = hasPlant(p.id);
      var canBuy = state.coins >= p.price;
      return '<div class="shop-card ' + (owned ? "owned" : "") + '">' +
        '<div class="shop-art">' + plantSVG(p.id) + "</div>" +
        "<h3>" + esc(p.name) + "</h3>" +
        '<div class="shop-cn">' + esc(p.en) + "</div>" +
        '<div class="shop-perk">' + esc(p.desc) + "</div>" +
        (owned
          ? '<div class="shop-owned">✅ 已拥有 · 生效中</div>'
          : '<button class="shop-buy" data-buy="' + p.id + '"' + (canBuy ? "" : " disabled") + ">🪙 " + p.price + " 金币购买</button>") +
      "</div>";
    }).join("");
  }

  function buyPlant(id) {
    var plant = DATA.plants.filter(function (p) { return p.id === id; })[0];
    if (!plant || hasPlant(id)) return;
    if (state.coins < plant.price) { toast("金币还不够，再闯几关吧！"); return; }
    state.coins -= plant.price;
    state.plants.push(id);
    save();
    SFX.buy();
    renderShop();
    toast("🎉 解锁了 " + plant.name + "！" + plant.desc);
  }

  function renderAtlas() {
    var mastered = masteredCount();
    var allCov = coverageForUnits(UNITS.map(function (u) { return u.id; }));
    $("#atlas-pill").textContent = "📖 " + UNITS.length + " 单元";
    $("#atlas-summary").innerHTML =
      '<div class="atlas-stat"><b>' + UNITS.length + "</b><span>单元</span></div>" +
      '<div class="atlas-stat"><b>' + allCov.words.seen + "/" + allCov.words.total + "</b><span>已练单词 · " + mastered + " 掌握</span></div>" +
      '<div class="atlas-stat"><b>' + allCov.phrases.seen + "/" + allCov.phrases.total + "</b><span>已练短语</span></div>" +
      '<div class="atlas-stat"><b>' + allCov.knowledge.seen + "/" + allCov.knowledge.total + "</b><span>已练知识点</span></div>" +
      '<div class="atlas-stat"><b>' + Object.keys(state.wrongWords).length + "</b><span>待复习</span></div>";

    $("#atlas-units").innerHTML = UNITS.map(function (u) {
      var cov = coverageForUnits([u.id]);
      var seenTotal = cov.words.seen + cov.phrases.seen + cov.knowledge.seen;
      var allTotal = cov.words.total + cov.phrases.total + cov.knowledge.total;

      var wordRows = u.words.map(function (w) {
        var st = state.wordStats[w.en.toLowerCase()] || {};
        var tag = w.noQuiz ? "句型词" : coverageTag(st);
        return '<button class="word-row' + (w.noQuiz ? " word-row-func" : "") + '" data-speak="' + esc(w.en) + '" data-rate="0.78">' +
          '<span class="row-emoji">' + esc(w.emoji || "🔤") + "</span>" +
          "<span>" +
            '<span class="row-en">' + esc(w.en) + "</span>" +
            (w.ipa ? '<span class="row-ipa">' + esc(w.ipa) + "</span>" : "") +
          "</span>" +
          '<span class="row-zh">' + esc(w.zh) + "</span>" +
          '<span class="mastery-tag">' + esc(tag) + "</span>" +
        "</button>";
      }).join("");

      var phraseRows = u.phrases.map(function (p) {
        var pst = state.phraseStats[String(p.en).toLowerCase()] || {};
        var ptag = coverageTag(pst);
        return '<button class="sentence-row" data-speak="' + esc(p.en) + '" data-rate="0.82">' +
          '<span class="sr-icon">' + esc(p.emoji || "🧩") + "</span>" +
          '<span class="sr-text"><span class="sr-en">' + esc(p.en) + "</span>" +
          '<span class="sr-zh">' + esc(p.zh) + "</span></span>" +
          (ptag ? '<span class="sr-tag">' + esc(ptag) + "</span>" : "") +
        "</button>";
      }).join("");

      var sentenceRows = u.sentences.map(function (s) {
        return '<button class="sentence-row" data-speak="' + esc(s.en) + '" data-rate="0.88">' +
          '<span class="sr-icon">💬</span>' +
          '<span class="sr-text"><span class="sr-en">' + esc(s.en) + "</span>" +
          '<span class="sr-zh">' + esc(s.zh) + "</span></span>" +
        "</button>";
      }).join("");

      var knowledgeRows = u.knowledge.map(function (kp) {
        var speakExample = esc(String(kp.example).split(String.fromCharCode(10)).join(" "));
        var kst = state.kpStats[kp.id] || {};
        var ktag = coverageTag(kst);
        return '<div class="knowledge-row">' +
          '<div class="kr-head">' +
            '<div class="kr-title">💡 ' + esc(kp.title) + "</div>" +
            (ktag ? '<span class="kr-tag">' + esc(ktag) + "</span>" : "") +
          "</div>" +
          '<div class="kr-tip">' + esc(kp.tip) + '</div>' +
          '<button class="kr-example" data-speak="' + speakExample + '" data-rate="0.86">' +
            esc(kp.example) + ' <span class="kr-speaker">🔊</span>' +
          '</button>' +
        '</div>';
      }).join("");

      return '<details class="atlas-unit">' +
        "<summary>" +
          '<span class="au-emoji">' + esc(u.emoji) + "</span>" +
          '<span class="au-title">Unit ' + u.no + " · " + esc(u.title) +
            '<span class="au-sub">' + esc(u.zh) + "</span>" +
          "</span>" +
          '<span class="atlas-count">已练 ' + seenTotal + "/" + allTotal + "</span>" +
        "</summary>" +
        '<div class="atlas-body">' +
          '<div class="atlas-coverage">' +
            covChip("🔤 单词", cov.words) +
            covChip("🧩 短语", cov.phrases) +
            covChip("💡 知识点", cov.knowledge) +
            (cov.allDone ? '<span class="cov-chip done">✅ 全覆盖</span>' : "") +
          "</div>" +
          '<div class="atlas-section-title">🔤 单词</div>' + wordRows +
          '<div class="atlas-section-title">🧩 重要短语</div>' + phraseRows +
          '<div class="atlas-section-title">💬 重点句子</div>' + sentenceRows +
          '<div class="atlas-section-title">💡 知识点</div>' + knowledgeRows +
        "</div>" +
      "</details>";
    }).join("");
  }

  function renderWrongPage() {
    var entries = Object.keys(state.wrongWords).map(function (k) { return state.wrongWords[k]; });
    entries.sort(function (a, b) { return (b.count || 1) - (a.count || 1); });
    $("#wrong-pill").textContent = "📕 " + entries.length;

    if (!entries.length) {
      $("#wrong-summary").innerHTML = "";
      $("#wrong-list").innerHTML =
        '<div class="wrong-empty">' +
          '<span class="we-emoji">🌻</span>' +
          "<h3>错词本空空的</h3>" +
          "<p>说明你还没有答错单词，太棒了！<br>去闯关吧，答错的词会自动收进来。</p>" +
          '<div style="margin-top:16px"><button class="btn btn-primary btn-sm" data-action="map">🗺️ 去闯关</button></div>' +
        "</div>";
      return;
    }

    $("#wrong-summary").innerHTML =
      '<div class="wrong-hero">' +
        '<span class="wh-emoji">🛠️</span>' +
        '<div class="wh-text"><h3>修一修，就记住啦</h3>' +
        "<p>答对一次就离错词本远一步。特训一次最多练 10 个单词。</p></div>" +
        '<button class="btn btn-primary btn-sm" id="btn-start-review">开始特训</button>' +
      "</div>";

    $("#wrong-list").innerHTML = entries.map(function (e) {
      var w = WORD_BY_EN[String(e.en).toLowerCase()];
      var unit = w ? UNIT_BY_ID[w.unitId] : null;
      return '<div class="wrong-row">' +
        '<span class="wr-emoji">' + esc(e.emoji || "🔤") + "</span>" +
        '<div class="wr-main">' +
          '<div class="wr-en">' + esc(e.en) + "</div>" +
          '<div class="wr-zh">' + esc(e.zh) + " " +
            '<span class="wr-unit">' + (unit ? "Unit " + unit.no + " · " + esc(unit.stage) : "") + "</span>" +
          "</div>" +
        "</div>" +
        '<span class="wrong-count">错 ' + (e.count || 1) + " 次</span>" +
        '<button class="wr-speak" data-speak="' + esc(e.en) + '" data-rate="0.78" aria-label="听发音">🔊</button>' +
      "</div>";
    }).join("");
  }

  function useHint() {
    if (!game || game.locked || game.ended || game.hintUsed) return;
    var q = game.questions[game.index];
    if (!q || q.type !== "choice" || !hasPlant("clover")) return;

    game.hintUsed = true;
    $("#btn-hint").classList.add("hidden");
    var wrongIndices = [];
    q.options.forEach(function (o, i) { if (!o.correct) wrongIndices.push(i); });
    pickN(wrongIndices, 2).forEach(function (i) {
      var btn = $('.option[data-opt="' + i + '"]');
      if (btn) {
        btn.classList.add("eliminated");
        btn.disabled = true;
      }
    });
    SFX.coin();
    renderBuffs();
    toast("🍀 提示：已经去掉两个错误选项！");
  }

  /* ============================================================
     十四、设置 / 帮助 / 弹窗内容
     ============================================================ */
  function openSettings() {
    openModal(
      '<button class="modal-close" data-close-modal aria-label="关闭">✕</button>' +
      '<span class="modal-kicker">设置</span>' +
      '<h2 class="modal-title">游戏设置</h2>' +
      '<div class="setting-row">' +
        '<div class="setting-label">音效<small>答对、攻击、金币等提示音</small></div>' +
        '<label class="switch"><input type="checkbox" id="set-sound"' + (state.settings.sound ? " checked" : "") + '><span class="slider"></span></label>' +
      "</div>" +
      '<div class="setting-row">' +
        '<div class="setting-label">英语发音<small>点击单词或扬声器时朗读</small></div>' +
        '<label class="switch"><input type="checkbox" id="set-voice"' + (state.settings.voice ? " checked" : "") + '><span class="slider"></span></label>' +
      "</div>" +
      '<div class="modal-actions">' +
        '<button class="btn btn-danger" id="btn-reset-progress">🗑️ 清除全部进度</button>' +
        '<button class="btn btn-primary" data-close-modal>完成</button>' +
      "</div>" +
      '<p class="modal-note">进度保存在本机浏览器里；换浏览器或清除缓存后需要重新开始。</p>'
    );
  }

  function openHelp() {
    openModal(
      '<button class="modal-close" data-close-modal aria-label="关闭">✕</button>' +
      '<span class="modal-kicker">玩法</span>' +
      '<h2 class="modal-title">怎么玩？</h2>' +
      '<ul class="help-list">' +
        '<li><span class="hl-emoji">🌱</span><span>答对题目，豌豆射手就会发射豌豆，僵尸掉血。</span></li>' +
        '<li><span class="hl-emoji">📚</span><span>每个单元关会练完全部重点词、全部短语和知识点；知识点用“选词填空”出现。关卡介绍里能先看全清单和覆盖进度。</span></li>' +
        '<li><span class="hl-emoji">🧟</span><span>答错题目，僵尸会往前走；累计答错 3 次会丢掉一颗爱心。</span></li>' +
        '<li><span class="hl-emoji">🔥</span><span>连续答对会触发连击；每到 5 连击还会额外奖励金币。</span></li>' +
        '<li><span class="hl-emoji">✨</span><span>偶尔会出现金色僵尸，打败它额外奖励 20 金币。</span></li>' +
        '<li><span class="hl-emoji">🗺️</span><span>10 个关卡全部开放，想练哪个单元就点哪个。</span></li>' +
        '<li><span class="hl-emoji">🎲</span><span>“全册随机挑战”会把 8 个单元混在一起出题，金币翻倍。</span></li>' +
        '<li><span class="hl-emoji">🪙</span><span>金币可以在植物商店解锁植物伙伴，获得永久被动能力。</span></li>' +
        '<li><span class="hl-emoji">📕</span><span>答错的单词会自动进入错词本，随时可以点“错词特训”复习。</span></li>' +
        '<li><span class="hl-emoji">📖</span><span>“单词图鉴”里可以听每个单元全部单词、短语和句子的发音。</span></li>' +
      "</ul>" +
      '<div class="modal-actions"><button class="btn btn-primary" data-close-modal>知道啦</button></div>'
    );
  }

  function confirmQuit() {
    if (!game || game.ended) { showScreen("map"); return; }
    openModal(
      '<h2 class="modal-title">退出本关？</h2>' +
      '<p class="modal-sub">本关答题进度不会保存，已经获得的金币会保留。</p>' +
      '<div class="modal-actions">' +
        '<button class="btn btn-ghost" data-close-modal>继续答题</button>' +
        '<button class="btn btn-primary" id="btn-confirm-quit">退出</button>' +
      "</div>"
    );
  }

  function quitGame() {
    if (game) {
      game.ended = true;
      clearGameTimers();
      stopSpeech();
      game = null;
    }
    closeModal();
    showScreen("map");
  }

  function confirmReset() {
    openModal(
      '<h2 class="modal-title">确定清除全部进度吗？</h2>' +
      '<p class="modal-sub">金币、星星、错词本、植物伙伴都会被清空，而且无法恢复。</p>' +
      '<div class="modal-actions">' +
        '<button class="btn btn-primary" id="btn-confirm-reset">确定清除</button>' +
        '<button class="btn btn-ghost" data-close-modal>取消</button>' +
      "</div>"
    );
  }

  function resetProgress() {
    state = defaultState();
    try { localStorage.removeItem(SAVE_KEY); } catch (e) { /* ignore */ }
    save();
    closeModal();
    game = null;
    showScreen("home");
    toast("进度已清除，重新开始吧！");
  }

  /* ============================================================
     十五、事件绑定
     ============================================================ */
  function bindEvents() {
    document.addEventListener("click", function (e) {
      var speakEl = e.target.closest("[data-speak]");
      if (speakEl) {
        e.preventDefault();
        e.stopPropagation();
        SFX.click();
        speak(speakEl.getAttribute("data-speak"), parseFloat(speakEl.getAttribute("data-rate") || "0.85"));
        return;
      }

      var closeEl = e.target.closest("[data-close-modal]");
      if (closeEl) {
        e.preventDefault();
        closeModal();
        return;
      }

      var goEl = e.target.closest("[data-go]");
      if (goEl) {
        SFX.click();
        closeModal();
        showScreen(goEl.getAttribute("data-go"));
        return;
      }

      var buyEl = e.target.closest("[data-buy]");
      if (buyEl) {
        buyPlant(buyEl.getAttribute("data-buy"));
        return;
      }

      var startEl = e.target.closest("[data-start-level]");
      if (startEl) {
        closeModal();
        startLevelById(startEl.getAttribute("data-start-level"));
        return;
      }

      if (e.target.closest("#btn-start-review")) {
        startReview();
        return;
      }

      if (e.target.closest("#btn-confirm-quit")) {
        quitGame();
        return;
      }

      if (e.target.closest("#btn-confirm-reset")) {
        resetProgress();
        return;
      }

      if (e.target.closest("#btn-reset-progress")) {
        confirmReset();
        return;
      }

      var actionEl = e.target.closest("[data-action]");
      if (actionEl) {
        var action = actionEl.getAttribute("data-action");
        if (action === "map") { closeModal(); showScreen("map"); }
        else if (action === "home") { closeModal(); showScreen("home"); }
        else if (action === "wrong") { closeModal(); showScreen("wrong"); }
        else if (action === "next") {
          var levelId = actionEl.getAttribute("data-level");
          if (levelId) startLevelById(levelId);
        } else if (action === "retry") {
          closeModal();
          if (lastResult && lastResult.mode === "review") startReview();
          else if (lastResult && lastResult.mode === "daily") startDaily();
          else if (lastResult && lastResult.mode === "random") startRandom();
          else if (lastResult && lastResult.mode === "level" && lastResult.levelId) startLevelById(lastResult.levelId);
          else showScreen("map");
        }
        return;
      }
    });

    $("#level-list").addEventListener("click", function (e) {
      var node = e.target.closest(".level-node");
      if (!node) return;
      var id = node.getAttribute("data-level");
      var exists = LEVELS.some(function (lv) { return lv.id === id; });
      if (!exists) return;
      SFX.click();
      openLevelIntro(id);
    });

    $("#question-area").addEventListener("click", function (e) {
      if (!game || game.locked || game.ended) return;
      var q = game.questions[game.index];
      if (!q) return;

      var opt = e.target.closest("[data-opt]");
      if (opt && q.type === "choice") {
        var i = parseInt(opt.getAttribute("data-opt"), 10);
        var o = q.options[i];
        if (!o) return;
        handleAnswer(!!o.correct, q, opt);
        return;
      }

      var letter = e.target.closest("[data-letter]");
      if (letter && q.type === "spell") {
        var ci = parseInt(letter.getAttribute("data-letter"), 10);
        var ui = game.ui.spell;
        if (!ui || ui.usedChips.indexOf(ci) !== -1) return;
        if (ui.filled.length >= q.blankIndices.length) return;
        ui.filled.push(q.chipLetters[ci]);
        ui.usedChips.push(ci);
        SFX.click();
        renderSpellState();
        return;
      }

      var token = e.target.closest("[data-token]");
      if (token && q.type === "sentence") {
        var ti = parseInt(token.getAttribute("data-token"), 10);
        var sui = game.ui.sentence;
        if (!sui || sui.answer.indexOf(ti) !== -1) return;
        sui.answer.push(ti);
        SFX.click();
        renderSentenceState();
        return;
      }

      var ans = e.target.closest("[data-answer]");
      if (ans && q.type === "sentence") {
        var ai = parseInt(ans.getAttribute("data-answer"), 10);
        var sui2 = game.ui.sentence;
        if (!sui2) return;
        sui2.answer = sui2.answer.filter(function (x) { return x !== ai; });
        SFX.click();
        renderSentenceState();
        return;
      }

      if (e.target.closest("#btn-undo-letter") && q.type === "spell") {
        var sp = game.ui.spell;
        if (sp && sp.filled.length) {
          sp.filled.pop();
          sp.usedChips.pop();
          SFX.click();
          renderSpellState();
        }
        return;
      }

      if (e.target.closest("#btn-check-spell") && q.type === "spell") {
        var sp2 = game.ui.spell;
        if (!sp2 || sp2.filled.length !== q.blankIndices.length) return;
        var spellCorrect = sp2.filled.join("").toLowerCase() === q.correctLetters.join("").toLowerCase();
        handleAnswer(spellCorrect, q, null);
        return;
      }

      if (e.target.closest("#btn-clear-sentence") && q.type === "sentence") {
        if (game.ui.sentence) {
          game.ui.sentence.answer = [];
          SFX.click();
          renderSentenceState();
        }
        return;
      }

      if (e.target.closest("#btn-check-sentence") && q.type === "sentence") {
        var se = game.ui.sentence;
        if (!se || se.answer.length !== q.tokens.length) return;
        var candidate = se.answer.map(function (id) { return q.scrambled[id].t; }).join(" ");
        var sentCorrect = candidate.toLowerCase() === q.tokens.join(" ").toLowerCase();
        handleAnswer(sentCorrect, q, null);
        return;
      }
    });

    $("#btn-speak").addEventListener("click", function () {
      if (!game) return;
      SFX.click();
      speak(game.currentSpeak, game.currentRate);
      pulseSpeakButton();
    });

    $("#btn-hint").addEventListener("click", useHint);
    $("#btn-quit").addEventListener("click", confirmQuit);

    $("#btn-help-home").addEventListener("click", openHelp);
    $("#btn-settings-home").addEventListener("click", openSettings);
    $("#btn-play").addEventListener("click", function () { SFX.click(); showScreen("map"); });
    $("#btn-map").addEventListener("click", function () { SFX.click(); showScreen("map"); });
    $("#btn-daily").addEventListener("click", startDaily);
    $("#btn-random").addEventListener("click", startRandom);
    $("#btn-review").addEventListener("click", function () {
      if (!Object.keys(state.wrongWords).length) { toast("错词本是空的，先去闯关吧～"); return; }
      showScreen("wrong");
    });

    $("#modal-card").addEventListener("change", function (e) {
      if (e.target && e.target.id === "set-sound") {
        state.settings.sound = !!e.target.checked;
        save();
        if (e.target.checked) SFX.click();
      }
      if (e.target && e.target.id === "set-voice") {
        state.settings.voice = !!e.target.checked;
        save();
        if (!e.target.checked) stopSpeech();
        else speak("Hello!", 0.85);
      }
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        if (!$("#modal").classList.contains("hidden")) closeModal();
        return;
      }
      if (currentScreen !== "game" || !game || game.locked || game.ended) return;
      var q = game.questions[game.index];
      if (!q) return;

      if (e.key === " " || e.code === "Space") {
        e.preventDefault();
        speak(game.currentSpeak, game.currentRate);
        return;
      }
      if (q.type === "choice" && /^[1-4]$/.test(e.key)) {
        var opt = $('.option[data-opt="' + (parseInt(e.key, 10) - 1) + '"]');
        if (opt) opt.click();
        return;
      }
      if (e.key === "Enter") {
        var btn = $("#btn-check-spell") || $("#btn-check-sentence");
        if (btn && !btn.disabled) btn.click();
      }
    });

    // 第一次交互时激活音频上下文，并再尝试加载一次英文语音
    document.addEventListener("pointerdown", function () {
      if (state.settings.sound) ensureAudio();
      if (state.settings.voice) loadVoices();
    }, { once: true });
  }

  /* ============================================================
     十六、启动
     ============================================================ */
  function init() {
    injectHomeCharacters();
    bindEvents();
    renderHome();
    updateHUD();
    showScreen("home");

    if (/[?&]debug=1/.test(location.search)) {
      window.__gardenDebug = {
        game: function () { return game; },
        state: function () { return state; },
        startLevel: startLevelById,
        startDaily: startDaily,
        startRandom: startRandom,
        render: renderQuestion
      };
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
