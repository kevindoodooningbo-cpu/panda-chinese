/* ============================================================
 * Panda Chinese · 主应用逻辑
 * ============================================================ */
(function () {
  "use strict";

  const VOCAB = window.CN_VOCAB;
  const LEVELS = ["L1", "L2", "L3"];
  const LEVEL_NAMES = { L1: "First Words", L2: "Daily Life", L3: "Confident" };
  const INITIALS = window.PY_INITIALS || [];
  const FINALS = window.PY_FINALS || [];
  const TONES = window.PY_TONES || [];
  const TONE_SETS = window.TONE_SETS || [];
  const GRAMMAR = window.CN_GRAMMAR || {};
  const READINGS = window.CN_READINGS || {};
  const STORIES = window.CN_STORIES || [];

  // ---------- 语音合成（中文 zh-CN，针对手机做了兼容处理） ----------
  const speechOk = ("speechSynthesis" in window) && (typeof SpeechSynthesisUtterance !== "undefined");
  let audioUnlocked = false;

  // 优先选“本地”的普通话声音，避免选中未下载的增强音色导致手机静音
  function pickVoice() {
    try {
      const voices = window.speechSynthesis.getVoices() || [];
      if (!voices.length) return null;
      const norm = v => String(v.lang || "").replace("_", "-").toLowerCase();
      const zh = voices.filter(v => /^(zh|cmn)/.test(norm(v)));
      if (!zh.length) return null;
      const cn = zh.filter(v => /^(zh-(cn|hans|sg)|cmn)/.test(norm(v)));
      const base = cn.length ? cn : zh;
      const localBase = base.filter(v => v.localService !== false);
      const pool = localBase.length ? localBase : base;
      return pool.find(v => /tingting|xiaoxiao|xiaoyi|yaoyao|meijia|huihui|google 普通话|google mandarin/i.test(v.name || "")) || pool[0] || null;
    } catch (e) { return null; }
  }

  function speak(text, rate) {
    if (!text) return false;
    if (!speechOk) { showSoundHelp("unsupported"); return false; }
    try {
      const synth = window.speechSynthesis;
      if (synth.paused) synth.resume();
      if (synth.speaking || synth.pending) synth.cancel();
      const u = new SpeechSynthesisUtterance(String(text));
      u.lang = "zh-CN";
      u.rate = rate || 0.8;   // 稍慢一点，方便初学者跟读
      u.pitch = 1.0;
      u.volume = 1;
      const v = pickVoice();
      if (v) u.voice = v;
      synth.speak(u);
      return true;
    } catch (e) { return false; }
  }
  window._speak = speak;

  // iOS 必须在“用户手势”里第一次发声，之后才能自动朗读
  function unlockSpeech() {
    if (audioUnlocked || !speechOk) return;
    audioUnlocked = true;
    try {
      const u = new SpeechSynthesisUtterance(" ");
      u.lang = "zh-CN";
      u.volume = 1;
      u.rate = 1;
      window.speechSynthesis.speak(u);
    } catch (e) { /* 忽略 */ }
  }
  document.addEventListener("pointerdown", unlockSpeech, { once: true });
  document.addEventListener("touchend", unlockSpeech, { once: true, passive: true });

  function showSoundHelp(mode) {
    const box = $("#sound-help");
    const status = $("#sound-status");
    if (!box || !status) return;
    box.hidden = false;
    if (mode === "ok") {
      let voices = [];
      try { voices = window.speechSynthesis.getVoices() || []; } catch (e) { voices = []; }
      const zhCount = voices.filter(v => /^(zh|cmn)/i.test(String(v.lang || "").replace("_", "-"))).length;
      if (voices.length > 0 && zhCount === 0) {
        status.textContent = "⚠️ The speech request was sent, but no Chinese voice pack seems to be installed on this device, so it may stay silent or sound wrong. Install a Chinese voice, or follow the checks below:";
        status.className = "sound-status bad";
      } else {
        status.textContent = "✅ A Chinese sentence was sent to your speaker. If you still hear nothing, check the list below:";
        status.className = "sound-status";
      }
    } else if (mode === "unsupported") {
      status.textContent = "❌ This browser cannot read text aloud. Please open the page in Safari / Chrome / Edge.";
      status.className = "sound-status bad";
    } else {
      status.textContent = "❌ Speech failed. Check the volume, or try another browser.";
      status.className = "sound-status bad";
    }
  }

  // ---------- 数据与进度 ----------
  const store = {
    get(key, def) { try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : def; } catch (e) { return def; } },
    set(key, val) { try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) { } }
  };

  // 掌握度: { 汉字词: true / false }
  let mastery = store.get("cn_mastery", {});
  function isKnown(word) { return mastery[word] === true; }
  function setMastery(word, known) { mastery[word] = !!known; store.set("cn_mastery", mastery); }

  let testLog = store.get("cn_test", { L1: 0, L2: 0, L3: 0 });
  let storyLog = store.get("cn_stories", {});
  let toneLog = store.get("cn_tone", { best: 0, total: 0 });

  // ---------- 工具 ----------
  const $ = sel => document.querySelector(sel);
  const $$ = sel => Array.from(document.querySelectorAll(sel));
  const shuffle = arr => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const escapeRe = str => str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  function stopSpeak() { try { if ("speechSynthesis" in window) speechSynthesis.cancel(); } catch (e) { } }

  // ---------- 视图切换 ----------
  const views = ["home", "pinyin", "vocab", "listening", "reading", "stories", "test"];
  function showView(name) {
    stopSpeak();
    views.forEach(v => { const el = document.getElementById(v); if (el) el.hidden = (v !== name); });
    $$(".nav-btn").forEach(b => b.classList.toggle("active", b.dataset.view === name));
    window.scrollTo(0, 0);
  }
  $$(".nav-btn").forEach(b => {
    b.addEventListener("click", () => {
      const v = b.dataset.view;
      showView(v);
      if (v === "home") renderHome();
      if (v === "pinyin") renderPinyin();
      if (v === "stories") renderStoryList();
    });
  });

  // ---------- 首页 ----------
  function renderHome() {
    $$(".level-card").forEach(card => {
      const lvl = card.dataset.level;
      const total = VOCAB[lvl].length;
      const known = VOCAB[lvl].filter(w => isKnown(w.w)).length;
      card.querySelector(".count").textContent = known + " / " + total + " learned";
    });
    const totalAll = LEVELS.reduce((n, l) => n + VOCAB[l].length, 0);
    const knownAll = LEVELS.reduce((n, l) => n + VOCAB[l].filter(w => isKnown(w.w)).length, 0);
    const testsDone = LEVELS.reduce((n, l) => n + (testLog[l] || 0), 0);
    const storiesDone = STORIES.filter(t => storyLog[t.id]).length;
    const toneTxt = (toneLog && toneLog.played) ? "🏅 Best " + (toneLog.best || 0) + "%" : "not tried yet";
    const stats = $("#home-stats");
    if (stats) {
      stats.innerHTML =
        "📚 Words learned: <b>" + knownAll + " / " + totalAll + "</b><br>" +
        "🎼 Tone quiz: <b>" + toneTxt + "</b><br>" +
        "🏮 Stories finished: <b>" + storiesDone + " / " + STORIES.length + "</b><br>" +
        "🏆 Level tests taken: <b>" + testsDone + "</b>";
    }
  }

  // ============================================================
  // 🔤 拼音模块
  // ============================================================
  let pyMode = "initials";
  let toneQuiz = null;

  function syncPyTabs() {
    $$(".py-tab").forEach(b => b.classList.toggle("active", b.dataset.mode === pyMode));
  }
  function renderPinyin() {
    syncPyTabs();
    renderPyArea();
  }
  function setPyMode(mode) {
    pyMode = mode;
    stopSpeak();
    syncPyTabs();
    renderPyArea();
  }

  function renderPyArea() {
    const area = $("#py-area");
    if (!area) return;
    if (pyMode === "initials") {
      area.innerHTML = `
        <div class="py-grid">
          ${INITIALS.map(x => `<button type="button" class="py-card" data-zh="${x.zh}">
            <div class="py-letter">${x.p}</div>
            <div class="py-char">${x.zh}</div>
            <div class="py-text"><b>${x.py}</b> · ${x.en}</div>
            <span class="py-tip">🔊 tap to hear</span>
          </button>`).join("")}
        </div>
        <div class="py-note">💡 <b>Initials (声母)</b> start a syllable — like <b>b</b> in <b>bà</b> (爸, dad). Tap each card to hear the example. Three tricky families: <b>j q x</b> (tongue forward, lips smiling), <b>zh ch sh r</b> (tongue curled up), <b>z c s</b> (tongue flat, teeth together).</div>`;
      area.querySelectorAll(".py-card").forEach(c => { c.onclick = () => speak(c.dataset.zh, 0.75); });
    } else if (pyMode === "finals") {
      area.innerHTML = `
        <div class="py-grid">
          ${FINALS.map(x => `<button type="button" class="py-card" data-zh="${x.zh}">
            <div class="py-letter">${x.p}</div>
            <div class="py-char">${x.zh}</div>
            <div class="py-text"><b>${x.py}</b> · ${x.en}</div>
            <span class="py-tip">🔊 tap to hear</span>
          </button>`).join("")}
        </div>
        <div class="py-note">💡 <b>Finals (韵母)</b> finish the syllable — like <b>ao</b> in <b>hǎo</b> (好, good). Some are written differently after certain initials: <b>ü</b> is written <b>u</b> after j, q, x and y (j + ü → ju), and <b>iu / ui / un</b> are short for iou / uei / uen. For <b>ü</b>, say “ee” and then round your lips.</div>`;
      area.querySelectorAll(".py-card").forEach(c => { c.onclick = () => speak(c.dataset.zh, 0.75); });
    } else if (pyMode === "tones") {
      area.innerHTML = `
        <div class="tone-guide">
          <span>mā<small>1st · high flat</small></span>
          <span>má<small>2nd · rising</small></span>
          <span>mǎ<small>3rd · dip &amp; rise</small></span>
          <span>mà<small>4th · falling</small></span>
          <span>ma<small>neutral · light</small></span>
        </div>
        <div class="py-grid">
          ${TONES.map(t => `<button type="button" class="py-card tone-card" data-zh="${t.zh}">
            <span class="tone-name">${t.name}</span>
            <div class="py-letter">${t.mark}</div>
            <div class="py-char">${t.zh}</div>
            <div class="py-text"><b>${t.py}</b> · ${t.en}</div>
            <div class="py-desc">${t.desc}</div>
            <span class="py-tip">🔊 tap to hear</span>
          </button>`).join("")}
        </div>
        <div class="py-note">💡 <b>Tones change meaning!</b> The same sound “ma” means <b>mom</b> (mā), <b>hemp</b> (má), <b>horse</b> (mǎ) or <b>to scold</b> (mà), depending on its tone. Tap the cards above and repeat out loud — watch your voice go up and down like a little roller coaster!</div>`;
      area.querySelectorAll(".py-card").forEach(c => { c.onclick = () => speak(c.dataset.zh, 0.7); });
    } else {
      if (!toneQuiz) startToneQuiz();
      else renderToneQuiz();
    }
  }

  function startToneQuiz() {
    const sets = shuffle(TONE_SETS).slice(0, Math.min(10, TONE_SETS.length));
    const qs = sets.map(set => {
      const items = shuffle(set.items);
      return { set, ans: items[0], opts: shuffle(set.items.map(x => x.py)) };
    });
    toneQuiz = { qs, idx: 0, score: 0, saved: false };
    renderToneQuiz();
  }

  function renderToneQuiz() {
    const q = toneQuiz;
    const area = $("#py-area");
    if (!area || !q) return;
    if (q.idx >= q.qs.length) {
      const pct = Math.round((q.score / q.qs.length) * 100);
      if (!q.saved) {
        q.saved = true;
        if (pct > (toneLog.best || 0)) toneLog.best = pct;
        toneLog.total = q.qs.length;
        toneLog.played = true;
        store.set("cn_tone", toneLog);
      }
      const msg = pct === 100 ? "🌟 Perfect pitch! You have golden ears!" : pct >= 70 ? "👍 Great ears! Try again to beat your score." : "💪 Listen to the tone cards once more, then try again.";
      area.innerHTML = `
        <div class="result-box">
          <div class="big">${pct}%</div>
          <p>You heard <b>${q.score}/${q.qs.length}</b> tones correctly.</p>
          <p>${msg}</p>
          <button type="button" class="small-btn known" id="tone-retry">🔁 Try again</button>
          <button type="button" class="small-btn" id="tone-review">🎼 Review the tones</button>
        </div>`;
      area.querySelector("#tone-retry").onclick = () => startToneQuiz();
      area.querySelector("#tone-review").onclick = () => setPyMode("tones");
      if (pct === 100) confetti();
      return;
    }
    const cur = q.qs[q.idx];
    const myIdx = q.idx;
    area.innerHTML = `
      <div class="progress-text">👂 Tone quiz ${q.idx + 1} / ${q.qs.length} · Score ${q.score}</div>
      <div class="bar"><div class="bar-fill" style="width:${(q.idx / q.qs.length) * 100}%"></div></div>
      <div class="card-wrap">
        <div class="flash-card quiz-card">
          <div class="word-emoji small">👂</div>
          <p class="listen-prompt">Listen and choose the pinyin you hear.</p>
          <button type="button" class="sound-btn" id="tone-play">🔊 Play sound</button>
        </div>
        <div class="options">
          ${cur.opts.map(py => `<div class="opt py-opt" data-py="${py}">${py}</div>`).join("")}
        </div>
        <div class="feedback"></div>
      </div>`;
    area.querySelector("#tone-play").onclick = () => speak(cur.ans.zh, 0.7);
    let answered = false;
    area.querySelectorAll(".opt").forEach(opt => {
      opt.onclick = () => {
        if (answered) return; answered = true;
        const py = opt.dataset.py;
        const ok = py === cur.ans.py;
        opt.classList.add(ok ? "correct" : "wrong");
        const fb = area.querySelector(".feedback");
        if (ok) {
          fb.textContent = "✅ Yes! " + cur.ans.py + " — " + cur.ans.zh + " (" + cur.ans.en + ")";
          fb.className = "feedback fb-good";
          q.score++;
        } else {
          const chosen = cur.set.items.find(x => x.py === py);
          fb.textContent = "❌ You chose " + py + (chosen ? " (" + chosen.zh + ")" : "") + ". The answer is " + cur.ans.py + " — " + cur.ans.zh + " (" + cur.ans.en + ")";
          fb.className = "feedback fb-bad";
          area.querySelectorAll(".opt").forEach(o => { if (o.dataset.py === cur.ans.py) o.classList.add("correct"); });
        }
        q.idx++;
        setTimeout(() => { if (toneQuiz === q && q.idx === myIdx + 1) renderToneQuiz(); }, ok ? 1500 : 2300);
      };
    });
    setTimeout(() => { if (toneQuiz === q && q.idx === myIdx) speak(cur.ans.zh, 0.7); }, 300);
  }

  // ---------- 词汇记忆 ----------
  let vocabState = null;
  function blankSentence(word) {
    return word.s.replace(word.w, "____");
  }
  function normalizePinyin(str) {
    return String(str || "")
      .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .replace(/u:|v/g, "u")
      .replace(/[^a-z]/g, "");
  }

  function startVocab() {
    const lvl = $("#vocab-level").value;
    const mode = $("#vocab-mode").value;
    const words = VOCAB[lvl].slice();
    // Unmastered words first, mastered words last
    words.sort((a, b) => (isKnown(a.w) ? 1 : 0) - (isKnown(b.w) ? 1 : 0));
    vocabState = { lvl, words, idx: 0, mode, score: 0, total: words.length };
    const area = $("#vocab-area");
    area.innerHTML = "";
    renderVocab();
  }
  function renderVocab() {
    const s = vocabState;
    if (!s) return;
    if (s.idx >= s.total) { renderVocabDone(); return; }
    const word = s.words[s.idx];
    if (s.mode === "flash") renderFlash(word);
    else if (s.mode === "quiz") renderQuiz(word);
    else renderSpell(word);
  }

  function renderFlash(word) {
    const s = vocabState;
    const area = $("#vocab-area");
    area.innerHTML = `
      <div class="progress-text">🃏 Flashcards ${s.idx + 1} / ${s.total} · Known this round: ${s.score}</div>
      <div class="bar"><div class="bar-fill" style="width:${(s.idx / s.total) * 100}%"></div></div>
      <div class="card-wrap">
        <div class="flash-card">
          <div class="word-emoji">${word.e}</div>
          <div class="cn-word">${word.w}</div>
          <div class="pinyin-line">${word.py}</div>
          <button type="button" class="sound-btn">🔊 Hear it</button>
          <div id="meaning" class="meaning-line"></div>
          <div class="example" id="example">👆 Tap the card to see the meaning and an example</div>
        </div>
        <div>
          <button type="button" class="small-btn again">😣 Still learning</button>
          <button type="button" class="small-btn known">😊 I know it</button>
        </div>
      </div>`;
    const card = area.querySelector(".flash-card");
    area.querySelector(".sound-btn").onclick = (e) => { e.stopPropagation(); speak(word.w); };
    let revealed = false;
    function reveal() {
      if (revealed) return;
      revealed = true;
      area.querySelector("#meaning").textContent = word.m;
      area.querySelector("#example").innerHTML = `
        <div class="ex-box">
          <div class="ex-zh">“${word.s}” <button type="button" class="mini-sound ex-sound" title="Hear the example">🔊</button></div>
          <div class="ex-py">${word.sp}</div>
          <div class="ex-en">${word.se}</div>
        </div>`;
      area.querySelector(".ex-sound").onclick = (e) => { e.stopPropagation(); speak(word.s, 0.85); };
    }
    card.onclick = () => {
      reveal();
      speak(word.w);
    };
    area.querySelector(".known").onclick = () => {
      setMastery(word.w, true); s.score++; s.idx++; renderVocab();
    };
    area.querySelector(".again").onclick = () => {
      setMastery(word.w, false); s.idx++; renderVocab();
    };
    setTimeout(() => { if (vocabState === s && s.words[s.idx] === word) speak(word.w); }, 180);
  }

  function renderQuiz(word) {
    const s = vocabState;
    const area = $("#vocab-area");
    const others = shuffle(VOCAB[s.lvl]).filter(x => x.w !== word.w).slice(0, 3);
    const options = shuffle([word, ...others]);
    const masked = blankSentence(word);
    area.innerHTML = `
      <div class="progress-text">✏️ Choose the word ${s.idx + 1} / ${s.total} · Score: ${s.score}</div>
      <div class="bar"><div class="bar-fill" style="width:${(s.idx / s.total) * 100}%"></div></div>
      <div class="card-wrap">
        <div class="flash-card quiz-card">
          <div class="word-emoji small">${word.e}</div>
          <div class="listen-word">${word.m}</div>
          <p class="listen-prompt">Which Chinese word fills the blank?</p>
          <div class="listen-word" style="font-size:22px">“${masked}”</div>
          <button type="button" class="sound-btn">🔊 Hear the sentence</button>
        </div>
        <div class="options">
          ${options.map(o => `<button type="button" class="opt" data-w="${o.w}" data-a="${o.w === word.w}">
            <span class="opt-cn">${o.w}</span><span class="opt-py">${o.py}</span>
          </button>`).join("")}
        </div>
        <div class="feedback"></div>
      </div>`;
    area.querySelector(".sound-btn").onclick = () => speak(word.s, 0.8);
    let answered = false;
    area.querySelectorAll(".opt").forEach(opt => {
      opt.onclick = () => {
        if (answered) return; answered = true;
        const ok = opt.dataset.a === "true";
        opt.classList.add(ok ? "correct" : "wrong");
        const fb = area.querySelector(".feedback");
        if (ok) {
          fb.textContent = "✅ Correct! " + word.w + " (" + word.py + ") = " + word.m;
          fb.className = "feedback fb-good";
          setMastery(word.w, true); s.score++;
        } else {
          fb.textContent = "❌ The answer is " + word.w + " (" + word.py + ").";
          fb.className = "feedback fb-bad";
          setMastery(word.w, false);
          area.querySelectorAll(".opt").forEach(o => { if (o.dataset.a === "true") o.classList.add("correct"); });
        }
        s.idx++;
        setTimeout(() => { if (vocabState === s) renderVocab(); }, ok ? 1500 : 2300);
      };
    });
    setTimeout(() => { if (vocabState === s && s.words[s.idx] === word) speak(word.s, 0.8); }, 200);
  }

  function renderSpell(word) {
    const s = vocabState;
    const area = $("#vocab-area");
    area.innerHTML = `
      <div class="progress-text">⌨️ Type the pinyin ${s.idx + 1} / ${s.total} · Score: ${s.score}</div>
      <div class="bar"><div class="bar-fill" style="width:${(s.idx / s.total) * 100}%"></div></div>
      <div class="card-wrap">
        <div class="flash-card">
          <div class="word-emoji small">${word.e}</div>
          <div class="listen-word" style="font-size:22px">${word.m}</div>
          <div>
            <button type="button" class="sound-btn">🔊 Listen</button>
            <button type="button" class="sound-btn slow" id="spell-slow">🐢 Slow</button>
          </div>
          <div class="spell-row">
            <input class="spell-input" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="type pinyin…" aria-label="Type the pinyin">
            <button type="button" class="spell-go">Check</button>
          </div>
          <p class="listen-prompt" style="font-size:14px">Tones are not needed: nǐ hǎo → <b>ni hao</b></p>
          <div class="feedback"></div>
        </div>
      </div>`;
    area.querySelector(".sound-btn").onclick = () => speak(word.w, 0.75);
    area.querySelector("#spell-slow").onclick = () => speak(word.w, 0.5);
    const inp = area.querySelector(".spell-input");
    let answered = false;
    function check() {
      if (answered) return;
      const raw = inp.value.trim();
      if (!raw) { inp.focus(); return; }
      answered = true;
      inp.disabled = true;
      const val = normalizePinyin(raw);
      const ok = val === normalizePinyin(word.py) || raw === word.w;
      const fb = area.querySelector(".feedback");
      if (ok) {
        fb.textContent = "✅ Perfect! " + word.w + " · " + word.py;
        fb.className = "feedback fb-good";
        setMastery(word.w, true); s.score++;
      } else {
        fb.textContent = "❌ The pinyin is “" + word.py + "” (" + word.w + ").";
        fb.className = "feedback fb-bad";
        setMastery(word.w, false);
      }
      s.idx++;
      setTimeout(() => { if (vocabState === s) renderVocab(); }, ok ? 1500 : 2400);
    }
    area.querySelector(".spell-go").onclick = check;
    inp.addEventListener("keydown", e => { if (e.key === "Enter") check(); });
    setTimeout(() => { if (vocabState === s) { speak(word.w); inp.focus(); } }, 220);
  }

  function renderVocabDone() {
    const s = vocabState;
    const mastered = VOCAB[s.lvl].filter(w => isKnown(w.w)).length;
    $("#vocab-area").innerHTML = `
      <div class="result-box">
        <div class="big">🎉 Round complete</div>
        <p>You got <b>${s.score} / ${s.total}</b> right this round.</p>
        <p>Level <b>${s.lvl} · ${LEVEL_NAMES[s.lvl]}</b> words known: <b>${mastered} / ${VOCAB[s.lvl].length}</b></p>
        <button type="button" class="small-btn known" id="vocab-again">🔁 Practise again</button>
        <button type="button" class="small-btn" id="vocab-home">🏠 Home</button>
      </div>`;
    $("#vocab-again").onclick = () => startVocab();
    $("#vocab-home").onclick = () => { showView("home"); renderHome(); };
    if (s.score === s.total) confetti();
  }
  const vocabStartBtn = $("#vocab-start");
  if (vocabStartBtn) vocabStartBtn.addEventListener("click", startVocab);

  // ---------- 听力 ----------
  let listenState = null;
  function startListening() {
    const lvl = $("#listen-level").value;
    const words = shuffle(VOCAB[lvl]).slice(0, 8);
    listenState = { lvl, words, idx: 0, score: 0 };
    const area = $("#listen-area");
    if (area) area.innerHTML = "";
    renderListening();
  }
  function renderListening() {
    const s = listenState;
    const area = $("#listen-area");
    if (!s || !area) return;
    if (s.idx >= s.words.length) {
      const pct = Math.round((s.score / s.words.length) * 100);
      area.innerHTML = `
        <div class="result-box">
          <div class="big">${pct}%</div>
          <p>🎧 You understood <b>${s.score}/${s.words.length}</b> words.</p>
          <p>${pct === 100 ? "🌟 Perfect ears!" : pct >= 70 ? "👍 Great listening! Try again for 100%." : "💪 Listen again — you'll get more each time."}</p>
          <button type="button" class="small-btn known" id="listen-again">🔁 Try again</button>
        </div>`;
      area.querySelector("#listen-again").onclick = startListening;
      if (pct === 100) confetti();
      return;
    }
    const word = s.words[s.idx];
    const others = shuffle(VOCAB[s.lvl]).filter(x => x.w !== word.w).slice(0, 3);
    const options = shuffle([word, ...others]);
    area.innerHTML = `
      <div class="progress-text">👂 Listen &amp; choose ${s.idx + 1} / ${s.words.length} · Score: ${s.score}</div>
      <div class="bar"><div class="bar-fill" style="width:${(s.idx / s.words.length) * 100}%"></div></div>
      <div class="card-wrap">
        <div class="flash-card quiz-card">
          <div class="word-emoji small">🎧</div>
          <div>
            <button type="button" class="sound-btn">🔊 Listen</button>
            <button type="button" class="sound-btn slow" id="listen-slow">🐢 Slow</button>
          </div>
          <p class="listen-prompt">What does it mean?</p>
        </div>
        <div class="options">
          ${options.map(o => `<button type="button" class="opt" data-a="${o.w === word.w}">${o.m}</button>`).join("")}
        </div>
        <div class="feedback"></div>
      </div>`;
    area.querySelector(".sound-btn").onclick = () => speak(word.w, 0.8);
    area.querySelector("#listen-slow").onclick = () => speak(word.w, 0.5);
    let answered = false;
    area.querySelectorAll(".opt").forEach(opt => {
      opt.onclick = () => {
        if (answered) return; answered = true;
        const ok = opt.dataset.a === "true";
        opt.classList.add(ok ? "correct" : "wrong");
        const fb = area.querySelector(".feedback");
        if (ok) {
          fb.textContent = "✅ Yes! " + word.w + " (" + word.py + ") = " + word.m;
          fb.className = "feedback fb-good"; s.score++; setMastery(word.w, true);
        } else {
          fb.textContent = "❌ That was " + word.w + " (" + word.py + ") = " + word.m;
          fb.className = "feedback fb-bad"; setMastery(word.w, false);
          area.querySelectorAll(".opt").forEach(o => { if (o.dataset.a === "true") o.classList.add("correct"); });
        }
        s.idx++;
        setTimeout(() => { if (listenState === s) renderListening(); }, ok ? 1500 : 2300);
      };
    });
    setTimeout(() => { if (listenState === s && s.words[s.idx] === word) speak(word.w, 0.8); }, 250);
  }
  const listenStartBtn = $("#listen-start");
  if (listenStartBtn) listenStartBtn.addEventListener("click", startListening);
  // ---------- 阅读与语法 ----------
  let readState = null;
  function startReading() {
    const lvl = $("#read-level").value;
    const gramItems = (GRAMMAR[lvl] || []).map(g => Object.assign({ kind: "grammar" }, g));
    const readItems = (READINGS[lvl] || []).map(r => Object.assign({ kind: "reading" }, r));
    const all = shuffle(gramItems.concat(readItems));
    readState = { lvl, items: all, idx: 0, score: 0, total: all.length };
    const area = $("#read-area");
    if (area) area.innerHTML = "";
    renderReading();
  }
  function renderReading() {
    const s = readState;
    const area = $("#read-area");
    if (!s || !area) return;
    if (s.idx >= s.items.length) {
      const pct = Math.round((s.score / s.total) * 100);
      area.innerHTML = `
        <div class="result-box">
          <div class="big">${pct}%</div>
          <p>📖 You answered <b>${s.score}/${s.total}</b> correctly.</p>
          <p>${pct === 100 ? "🌟 Perfect reading!" : pct >= 70 ? "👍 Nice work! Read the explanations again if you missed any." : "💪 Read slowly and try again — you'll improve!"}</p>
          <button type="button" class="small-btn known" id="read-again">🔁 Try again</button>
        </div>`;
      area.querySelector("#read-again").onclick = startReading;
      if (pct === 100) confetti();
      return;
    }
    const item = s.items[s.idx];
    const label = item.kind === "reading" ? "📄 Reading" : "📖 Grammar";
    let html = `<div class="progress-text">${label} · ${s.idx + 1} / ${s.total} · Score: ${s.score}</div>
      <div class="bar"><div class="bar-fill" style="width:${(s.idx / s.total) * 100}%"></div></div>`;
    if (item.kind === "reading") {
      html += `
        <div class="reading-text">
          <div class="read-title"><span class="cn">${item.titleZh}</span><span class="en">${item.titleEn}</span></div>
          ${item.p.map((p, i) => `
            <div class="read-para">
              <div class="read-zh">${p.zh} <button type="button" class="mini-sound read-para-sound" data-i="${i}" title="Read this paragraph">🔊</button></div>
              <div class="read-py">${p.py}</div>
              <div class="read-en">${p.en}</div>
            </div>`).join("")}
        </div>
        <div class="read-tools">
          <button type="button" class="sound-btn" id="read-play-all">🔊 Listen to the passage</button>
        </div>`;
    } else {
      html += `<div class="reading-text"><b>📌 ${item.title}</b><br><br>${item.ex}</div>`;
    }
    html += `
      <div class="read-quest">${item.q}</div>
      <div class="options stack">
        ${item.o.map(o => `<button type="button" class="opt" data-a="${o === item.a}">${o}</button>`).join("")}
      </div>
      <div class="feedback"></div>`;
    area.innerHTML = html;
    if (item.kind === "reading") {
      const allBtn = area.querySelector("#read-play-all");
      if (allBtn) allBtn.onclick = () => speak(item.p.map(p => p.zh).join(" "), 0.8);
      area.querySelectorAll(".read-para-sound").forEach(b => {
        b.onclick = () => speak(item.p[+b.dataset.i].zh, 0.8);
      });
    }
    let answered = false;
    area.querySelectorAll(".opt").forEach(opt => {
      opt.onclick = () => {
        if (answered) return; answered = true;
        const ok = opt.dataset.a === "true";
        opt.classList.add(ok ? "correct" : "wrong");
        const fb = area.querySelector(".feedback");
        if (ok) {
          fb.textContent = "✅ Correct!";
          fb.className = "feedback fb-good";
          s.score++;
        } else {
          fb.textContent = "❌ " + item.i;
          fb.className = "feedback fb-bad";
          area.querySelectorAll(".opt").forEach(o => { if (o.dataset.a === "true") o.classList.add("correct"); });
        }
        s.idx++;
        setTimeout(() => { if (readState === s) renderReading(); }, ok ? 1500 : 2600);
      };
    });
  }
  const readStartBtn = $("#read-start");
  if (readStartBtn) readStartBtn.addEventListener("click", startReading);

  // ---------- 综合测试 ----------
  let testState = null;
  function startTest() {
    const lvl = $("#test-level").value;
    const words = shuffle(VOCAB[lvl]).slice(0, 5);
    const grams = shuffle(GRAMMAR[lvl] || []).slice(0, 3);
    const questions = [];
    words.forEach(w => {
      const others = shuffle(VOCAB[lvl]).filter(x => x.w !== w.w).slice(0, 3);
      questions.push({
        type: "v", prompt: w.m, sub: "Choose the Chinese word", answer: w.w,
        options: shuffle([w].concat(others)).map(o => ({ t: o.w, py: o.py }))
      });
    });
    grams.forEach(g => {
      questions.push({
        type: "g", prompt: g.q, sub: g.title, answer: g.a,
        options: shuffle(g.o).map(o => ({ t: o })), explain: g.i
      });
    });
    testState = { lvl, q: shuffle(questions), idx: 0, score: 0, saved: false };
    const area = $("#test-area");
    if (area) area.innerHTML = "";
    renderTest();
  }
  function renderTest() {
    const s = testState;
    const area = $("#test-area");
    if (!s || !area) return;
    if (s.idx >= s.q.length) {
      if (!s.saved) {
        s.saved = true;
        testLog[s.lvl] = (testLog[s.lvl] || 0) + 1;
        store.set("cn_test", testLog);
      }
      const pct = Math.round((s.score / s.q.length) * 100);
      const msg = pct >= 90 ? "🏆 Excellent! You really know this level." : pct >= 70 ? "👍 Good job! Review the missed words and try again." : "💪 Keep practising — try the Words and Reading sections, then test again.";
      area.innerHTML = `
        <div class="result-box">
          <div class="big">${pct}%</div>
          <p>You answered <b>${s.score}/${s.q.length}</b> correctly at level <b>${s.lvl} · ${LEVEL_NAMES[s.lvl]}</b>.</p>
          <p>${msg}</p>
          <button type="button" class="small-btn known" id="test-again">🔁 Test again</button>
          <button type="button" class="small-btn" id="test-home">🏠 Home</button>
        </div>`;
      area.querySelector("#test-again").onclick = startTest;
      area.querySelector("#test-home").onclick = () => { showView("home"); renderHome(); };
      if (pct >= 90) confetti();
      return;
    }
    const q = s.q[s.idx];
    area.innerHTML = `
      <div class="progress-text">🏆 Level test · ${s.idx + 1} / ${s.q.length} · Score: ${s.score}</div>
      <div class="bar"><div class="bar-fill" style="width:${(s.idx / s.q.length) * 100}%"></div></div>
      <div class="card-wrap">
        <div class="flash-card quiz-card">
          <span class="pos">${q.sub}</span>
          <div class="read-quest" style="margin:6px 0 2px">${q.prompt}</div>
        </div>
        <div class="options${q.type === "g" ? " stack" : ""}">
          ${q.options.map(o => `<button type="button" class="opt" data-a="${o.t === q.answer}">
            ${o.py ? `<span class="opt-cn">${o.t}</span><span class="opt-py">${o.py}</span>` : o.t}
          </button>`).join("")}
        </div>
        <div class="feedback"></div>
      </div>`;
    let answered = false;
    area.querySelectorAll(".opt").forEach(opt => {
      opt.onclick = () => {
        if (answered) return; answered = true;
        const ok = opt.dataset.a === "true";
        opt.classList.add(ok ? "correct" : "wrong");
        const fb = area.querySelector(".feedback");
        if (ok) {
          fb.textContent = "✅ Correct!";
          fb.className = "feedback fb-good";
          s.score++;
          if (q.type === "v") speak(q.answer, 0.8);
        } else {
          fb.textContent = "❌ " + (q.explain || "The correct answer is highlighted in green.");
          fb.className = "feedback fb-bad";
          area.querySelectorAll(".opt").forEach(o => { if (o.dataset.a === "true") o.classList.add("correct"); });
        }
        s.idx++;
        setTimeout(() => { if (testState === s) renderTest(); }, ok ? 1400 : 2600);
      };
    });
  }
  const testStartBtn = $("#test-start");
  if (testStartBtn) testStartBtn.addEventListener("click", startTest);

  // ---------- 中国故事 ----------
  let storyState = null;
  function renderStoryList() {
    stopSpeak();
    storyState = null;
    const box = $("#stories-area");
    if (!box) return;
    if (!STORIES.length) { box.innerHTML = `<p class="fairy-intro">No stories yet.</p>`; return; }
    box.innerHTML = `
      <p class="fairy-intro">🏮 Enjoy classic Chinese stories and fables in easy Chinese! Every story comes with a picture, pinyin, an English translation, a word list and comprehension questions. Start with L1 and work your way up.</p>
      <div class="tale-grid">
        ${STORIES.map((t, i) => {
          const log = storyLog[t.id];
          return `
          <div class="tale-card" data-i="${i}">
            <div class="tale-art-mini">${t.art}</div>
            <div class="tale-card-body">
              <span class="tale-level lv-${t.level}">${t.level} · ${LEVEL_NAMES[t.level] || ""}</span>
              <h3>${t.emoji} ${t.titleZh}</h3>
              <div class="tale-py">${t.titlePy}</div>
              <div class="tale-en">${t.titleEn}</div>
              ${log
                ? `<div class="tale-done-tag">⭐ Read · Best ${log.best}/${log.total}</div>
                   <button type="button" class="small-btn known tale-open" data-i="${i}">📖 Read again</button>`
                : `<button type="button" class="small-btn known tale-open" data-i="${i}">📖 Start reading</button>`}
            </div>
          </div>`;
        }).join("")}
      </div>`;
    box.querySelectorAll(".tale-open").forEach(b => {
      b.onclick = (e) => { e.stopPropagation(); openStory(+b.dataset.i); };
    });
    box.querySelectorAll(".tale-card").forEach(c => {
      c.onclick = () => openStory(+c.dataset.i);
    });
  }

  function openStory(i) {
    const story = STORIES[i];
    if (!story) return;
    stopSpeak();
    storyState = { i, story, phase: "read", qIdx: 0, score: 0, showEn: true };
    renderStory();
    window.scrollTo(0, 0);
  }

  function renderStory() {
    const st = storyState;
    if (!st) { renderStoryList(); return; }
    if (st.phase === "read") renderStoryRead(st);
    else if (st.phase === "quiz") renderStoryQuiz(st);
    else renderStoryDone(st);
  }

  function renderStoryRead(st) {
    const t = st.story;
    const area = $("#stories-area");
    area.innerHTML = `
      <button type="button" class="small-btn back-btn" id="story-back">⬅ Back to stories</button>
      <div class="tale-reader">
        <div class="tale-art">${t.art}</div>
        <div class="tale-head">
          <span class="tale-level lv-${t.level}">${t.level} · ${LEVEL_NAMES[t.level] || ""}</span>
          <h3>${t.emoji} ${t.titleZh}</h3>
          <span class="tale-title-py">${t.titlePy}</span>
          <span class="tale-title-en">${t.titleEn}</span>
        </div>
        <div class="tale-tools">
          <button type="button" class="sound-btn" id="story-speak-all">🔊 Listen to the story</button>
          <button type="button" class="small-btn" id="story-toggle-en">${st.showEn ? "🙈 Hide translation" : "👀 Show translation"}</button>
        </div>
        <div class="tale-text">
          ${t.text.map((p, idx) => `
            <div class="tale-para" data-idx="${idx}">
              <p class="tale-zh-p">${p.zh} <button type="button" class="mini-sound para-sound" data-idx="${idx}" title="Read this paragraph">🔊</button></p>
              <p class="tale-py-p">${p.py}</p>
              ${st.showEn ? `<p class="tale-en-p">${p.en}</p>` : ""}
            </div>`).join("")}
        </div>
        <div class="tale-glossary">
          <h4>📝 New words · tap a word to hear it</h4>
          <div class="glossary-list">
            ${t.glossary.map(g => `<button type="button" class="gloss-item" data-w="${g.w}"><b>${g.w}</b> <i>${g.py}</i> ${g.m}</button>`).join("")}
          </div>
        </div>
        <div class="tale-actions">
          <button type="button" class="sound-btn" id="story-quiz-start">✏️ I've read it — answer the questions (${t.questions.length})</button>
        </div>
      </div>`;
    area.querySelector("#story-back").onclick = () => renderStoryList();
    area.querySelector("#story-toggle-en").onclick = () => { st.showEn = !st.showEn; renderStoryRead(st); };
    area.querySelector("#story-speak-all").onclick = () => {
      area.querySelectorAll(".tale-para").forEach(el => el.classList.remove("speaking"));
      speak(t.text.map(p => p.zh).join(" "), 0.8);
    };
    area.querySelectorAll(".para-sound").forEach(b => {
      b.onclick = (e) => {
        e.stopPropagation();
        const idx = +b.dataset.idx;
        area.querySelectorAll(".tale-para").forEach((el, i) => el.classList.toggle("speaking", i === idx));
        speak(t.text[idx].zh, 0.8);
      };
    });
    area.querySelectorAll(".gloss-item").forEach(b => {
      b.onclick = () => speak(b.dataset.w, 0.75);
    });
    area.querySelector("#story-quiz-start").onclick = () => {
      stopSpeak();
      st.phase = "quiz";
      st.qIdx = 0;
      st.score = 0;
      renderStory();
    };
  }

  function renderStoryQuiz(st) {
    const t = st.story;
    const area = $("#stories-area");
    const qs = t.questions;
    if (st.qIdx >= qs.length) {
      st.phase = "done";
      const prev = storyLog[t.id] || { best: 0, total: qs.length, times: 0 };
      storyLog[t.id] = { best: Math.max(prev.best || 0, st.score), total: qs.length, times: (prev.times || 0) + 1 };
      store.set("cn_stories", storyLog);
      renderStoryDone(st);
      return;
    }
    const q = qs[st.qIdx];
    const opts = shuffle(q.o);
    area.innerHTML = `
      <button type="button" class="small-btn back-btn" id="story-back">⬅ Back to stories</button>
      <div class="tale-quiz">
        <div class="tale-quiz-head">
          <div class="tale-art-thumb">${t.art}</div>
          <div>
            <div class="tale-quiz-title">${t.emoji} ${t.titleZh} · Question ${st.qIdx + 1} / ${qs.length}</div>
            <div class="tale-quiz-sub">Score: ${st.score} · Choose the best answer</div>
          </div>
        </div>
        <div class="bar"><div class="bar-fill" style="width:${(st.qIdx / qs.length) * 100}%"></div></div>
        <div class="read-quest">${q.q}</div>
        <div class="options stack">
          ${opts.map(o => `<button type="button" class="opt" data-a="${o === q.a}">${o}</button>`).join("")}
        </div>
        <div class="feedback"></div>
      </div>`;
    area.querySelector("#story-back").onclick = () => renderStoryList();
    let answered = false;
    area.querySelectorAll(".opt").forEach(opt => {
      opt.onclick = () => {
        if (answered) return; answered = true;
        const ok = opt.dataset.a === "true";
        opt.classList.add(ok ? "correct" : "wrong");
        const fb = area.querySelector(".feedback");
        if (ok) {
          fb.textContent = "✅ Correct! " + q.i;
          fb.className = "feedback fb-good";
          st.score++;
        } else {
          fb.textContent = "❌ " + q.i;
          fb.className = "feedback fb-bad";
          area.querySelectorAll(".opt").forEach(o => { if (o.dataset.a === "true") o.classList.add("correct"); });
        }
        st.qIdx++;
        setTimeout(() => { if (storyState === st) renderStoryQuiz(st); }, ok ? 2100 : 3000);
      };
    });
  }

  function renderStoryDone(st) {
    const t = st.story;
    const total = t.questions.length;
    const pct = Math.round((st.score / total) * 100);
    const msg = pct === 100 ? "🌟 Fantastic! You understood every detail." : pct >= 67 ? "👍 Good reading! Read it once more to get 100%." : "💪 Read the story again — you will understand more each time.";
    const area = $("#stories-area");
    area.innerHTML = `
      <div class="result-box tale-result">
        <div class="tale-art result-art">${t.art}</div>
        <div class="big">${pct}%</div>
        <p>${t.emoji} You finished <b>${t.titleZh}</b> — ${t.titleEn}! Score: <b>${st.score}/${total}</b></p>
        <p>${msg}</p>
        <p class="tale-moral">${t.moral}</p>
        <div class="tale-result-btns">
          <button type="button" class="sound-btn" id="story-again">🔁 Read again</button>
          <button type="button" class="small-btn" id="story-back">📚 Back to stories</button>
        </div>
      </div>`;
    area.querySelector("#story-again").onclick = () => openStory(st.i);
    area.querySelector("#story-back").onclick = () => renderStoryList();
    if (pct === 100) confetti();
  }

  // ---------- 初始化 ----------
  function init() {
    // Level drop-downs
    ["#vocab-level", "#listen-level", "#read-level", "#test-level"].forEach(sel => {
      const el = $(sel);
      if (el) el.innerHTML = LEVELS.map(l => `<option value="${l}">${l} · ${LEVEL_NAMES[l]}</option>`).join("");
    });

    // Pinyin tabs
    $$(".py-tab").forEach(b => {
      b.addEventListener("click", () => setPyMode(b.dataset.mode));
    });

    // Home: "Start with Pinyin" button
    const homePy = $("#home-pinyin");
    if (homePy) homePy.onclick = () => { showView("pinyin"); renderPinyin(); };

    // Home: level cards jump straight into that level's flashcards
    $$(".level-card").forEach(card => {
      card.addEventListener("click", () => {
        const lvl = card.dataset.level;
        ["#vocab-level", "#listen-level", "#read-level", "#test-level"].forEach(sel => {
          const el = $(sel);
          if (el) el.value = lvl;
        });
        showView("vocab");
        startVocab();
      });
    });

    // Preload voices
    if (speechOk) {
      window.speechSynthesis.getVoices();
      window.speechSynthesis.onvoiceschanged = () => window.speechSynthesis.getVoices();
    }

    // Sound test / help for phones with no sound
    const soundBtn = $("#sound-test");
    if (soundBtn) {
      soundBtn.addEventListener("click", () => {
        unlockSpeech();
        showSoundHelp(speechOk ? "ok" : "unsupported");
        if (speechOk) setTimeout(() => speak("你好！欢迎来到熊猫中文。我们一起学汉语吧！", 0.85), 180);
      });
    }
    const closeHelp = $("#sound-help-close");
    if (closeHelp) closeHelp.addEventListener("click", () => { $("#sound-help").hidden = true; });

    renderHome();
    renderStoryList();
    showView("home");
  }
  document.addEventListener("DOMContentLoaded", init);

  // ---------- 彩纸效果 ----------
  function confetti() {
    const colors = ["#e8543f", "#ffb703", "#2fb98b", "#3f9bf0", "#ff7eb6"];
    for (let i = 0; i < 40; i++) {
      const c = document.createElement("div");
      c.style.cssText = `position:fixed;top:-20px;left:${Math.random() * 100}vw;width:12px;height:12px;background:${colors[i % 5]};z-index:9999;pointer-events:none;opacity:.9;border-radius:2px;transition:transform 2.5s ease-in,opacity 2.5s;`;
      document.body.appendChild(c);
      requestAnimationFrame(() => {
        c.style.transform = `translate(${Math.random() * 200 - 100}px, ${window.innerHeight + 40}px) rotate(${Math.random() * 720}deg)`;
        c.style.opacity = "0";
      });
      setTimeout(() => c.remove(), 2600);
    }
  }
})();
