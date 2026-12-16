/* Multiple-Choice-Lernseite – reines HTML/JS, kein Build nötig. */
(function () {
  "use strict";

  const topics = [];
  const subjects = (window.SUBJECTS || []).map((s) => ({ ...s, topics: [] }));
  const app = document.getElementById("app");
  const STORE_KEY = "mc-progress-v1";
  let loadingSubject = null;

  // ---------- Themen laden ----------
  window.registerTopic = function (topic) {
    if (!topic || !Array.isArray(topic.questions)) return;
    topic.questions = topic.questions.filter(validQuestion);
    topic.questions.forEach((q) => (q._topic = topic.id));
    topic.subject = loadingSubject;
    topics.push(topic);
    if (loadingSubject) loadingSubject.topics.push(topic);
  };

  function validQuestion(q) {
    const ok = q && typeof q.q === "string" && Array.isArray(q.options) &&
      q.options.length === 4 && Number.isInteger(q.answer) && q.answer >= 0 && q.answer < 4;
    if (!ok) console.warn("Ungültige Frage übersprungen:", q);
    return ok;
  }

  function loadScript(src) {
    return new Promise((resolve) => {
      const s = document.createElement("script");
      s.src = src;
      s.onload = resolve;
      s.onerror = () => { console.error("Konnte nicht laden:", src); resolve(); };
      document.body.appendChild(s);
    });
  }

  // ---------- Fortschritt (localStorage) ----------
  function loadProgress() {
    try { return JSON.parse(localStorage.getItem(STORE_KEY)) || {}; } catch { return {}; }
  }
  function saveProgress(p) { localStorage.setItem(STORE_KEY, JSON.stringify(p)); }
  function qKey(q) {
    let h = 0;
    for (let i = 0; i < q.q.length; i++) h = (h * 31 + q.q.charCodeAt(i)) | 0;
    return "q" + (h >>> 0).toString(36);
  }
  function topicStats(topic) {
    const p = loadProgress()[topic.id] || {};
    let correct = 0, wrong = 0;
    for (const q of topic.questions) {
      const v = p[qKey(q)];
      if (v === true) correct++; else if (v === false) wrong++;
    }
    return { correct, wrong, open: topic.questions.length - correct - wrong, total: topic.questions.length };
  }
  function record(topic, q, isCorrect) {
    const p = loadProgress();
    const id = q._topic || topic.id;
    p[id] = p[id] || {};
    p[id][qKey(q)] = isCorrect;
    saveProgress(p);
  }

  // ---------- Hilfsfunktionen ----------
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }
  const findTopic = (id) => topics.find((t) => t.id === id);
  const findSubject = (id) => subjects.find((s) => s.id === id);
  const subjectHash = (s) => (s ? "#/subject/" + encodeURIComponent(s.id) : "#/");

  // ---------- Ansichten ----------
  function renderSubjects() {
    const list = subjects.filter((s) => s.topics.length);
    if (!list.length) {
      app.innerHTML = `<div class="card empty"><h2>Noch keine Themen</h2>
        <p class="muted">Lade PDFs hoch – daraus werden Fragen erzeugt und in <code>data/</code> abgelegt.</p></div>`;
      return;
    }
    app.innerHTML = `
      <h1>Fächer</h1>
      <p class="muted">Wähle das Fach, das du lernen möchtest.</p>
      <div class="topic-list">
        ${list.map((s) => {
          let total = 0, correct = 0, wrong = 0;
          s.topics.forEach((t) => { const st = topicStats(t); total += st.total; correct += st.correct; wrong += st.wrong; });
          const pct = total ? Math.round((correct / total) * 100) : 0;
          return `<div class="topic-card subject-card" data-id="${esc(s.id)}">
            <h2>${s.icon ? esc(s.icon) + " " : ""}${esc(s.title)}</h2>
            <div class="bar"><span style="width:${pct}%"></span></div>
            <div class="topic-meta"><span>${s.topics.length} Themen · ${total} Fragen</span>
              <span>✅ ${correct} · ❌ ${wrong} · ⏳ ${total - correct - wrong}</span></div>
          </div>`;
        }).join("")}
      </div>`;
    app.querySelectorAll(".subject-card").forEach((el) =>
      el.addEventListener("click", () => (location.hash = "#/subject/" + encodeURIComponent(el.dataset.id))));
  }

  function renderHome(subject) {
    const topics = subject.topics;
    const total = topics.reduce((n, t) => n + t.questions.length, 0);
    const prog = loadProgress();
    const open = topics.flatMap((t) => t.questions).filter((q) => (prog[q._topic] || {})[qKey(q)] === undefined);
    app.innerHTML = `
      <p><a href="#/" class="back-link">← Alle Fächer</a></p>
      <h1>${esc(subject.title)}</h1>
      <p class="muted">${topics.length} Themen · ${total} Fragen. Wähle ein Thema zum Lernen.</p>
      <div class="mode-row">
        ${open.length
          ? `<button class="btn" id="mix-open">⏳ Offene Fragen zufällig (${open.length})</button>`
          : `<button class="btn" disabled>🎉 Alle Fragen bearbeitet</button>`}
        <button class="btn secondary" id="mix-all">🎲 Alle Themen gemischt (${total})</button>
        <button class="btn secondary" id="mix-exam">📝 Probeprüfung: 40 zufällige Fragen</button>
      </div>
      <div class="topic-list">
        ${topics.map((t) => {
          const s = topicStats(t);
          const pct = s.total ? Math.round((s.correct / s.total) * 100) : 0;
          return `<div class="topic-card" data-id="${esc(t.id)}">
            <h2>${esc(t.title)}</h2>
            ${t.description ? `<div class="muted small">${esc(t.description)}</div>` : ""}
            <div class="bar"><span style="width:${pct}%"></span></div>
            <div class="topic-meta"><span>${s.total} Fragen</span>
              <span>✅ ${s.correct} · ❌ ${s.wrong} · ⏳ ${s.open}</span></div>
          </div>`;
        }).join("")}
      </div>`;
    const all = topics.flatMap((t) => t.questions);
    const mixTopic = { id: "mix", title: subject.title + " – alle Themen gemischt", subject };
    const mo = document.getElementById("mix-open");
    if (mo) mo.onclick = () => startQuiz({ id: "mix", title: subject.title + " – offene Fragen", subject }, open);
    document.getElementById("mix-all").onclick = () => startQuiz(mixTopic, all);
    document.getElementById("mix-exam").onclick = () =>
      startQuiz({ id: "mix", title: subject.title + " – Probeprüfung", subject }, shuffle(all).slice(0, 40));
    app.querySelectorAll(".topic-card").forEach((el) =>
      el.addEventListener("click", () => (location.hash = "#/topic/" + encodeURIComponent(el.dataset.id))));
  }

  function renderTopic(topic) {
    const s = topicStats(topic);
    app.innerHTML = `
      <p><a href="${subjectHash(topic.subject)}" class="back-link">← ${esc(topic.subject ? topic.subject.title : "Übersicht")}</a></p>
      <div class="card">
        <h1>${esc(topic.title)}</h1>
        ${topic.description ? `<p class="muted">${esc(topic.description)}</p>` : ""}
        ${topic.source ? `<p class="muted small">Quelle: ${esc(topic.source)}</p>` : ""}
        <p>${s.total} Fragen · ✅ ${s.correct} richtig · ❌ ${s.wrong} falsch · ⏳ ${s.open} noch offen</p>
        <div class="mode-row">
          <button class="btn" data-mode="all">Alle Fragen (${s.total})</button>
          ${s.open ? `<button class="btn secondary" data-mode="open">Nur offene (${s.open})</button>` : ""}
          ${s.wrong + s.open ? `<button class="btn secondary" data-mode="todo">Falsche & offene (${s.wrong + s.open})</button>` : ""}
          ${s.wrong ? `<button class="btn secondary" data-mode="wrong">Nur falsche (${s.wrong})</button>` : ""}
          <button class="btn secondary" data-mode="reset">Fortschritt zurücksetzen</button>
        </div>
      </div>`;
    app.querySelectorAll("[data-mode]").forEach((b) => b.addEventListener("click", () => {
      const mode = b.dataset.mode;
      if (mode === "reset") {
        if (!confirm("Fortschritt für dieses Thema löschen?")) return;
        const p = loadProgress(); delete p[topic.id]; saveProgress(p);
        return renderTopic(topic);
      }
      const p = loadProgress()[topic.id] || {};
      let qs = topic.questions;
      if (mode === "open") qs = qs.filter((q) => p[qKey(q)] === undefined);
      if (mode === "todo") qs = qs.filter((q) => p[qKey(q)] !== true);
      if (mode === "wrong") qs = qs.filter((q) => p[qKey(q)] === false);
      startQuiz(topic, qs);
    }));
  }

  function startQuiz(topic, questions) {
    const state = { topic, list: shuffle(questions), i: 0, right: 0, wrongList: [] };
    renderQuestion(state);
  }

  function renderQuestion(state) {
    const { topic, list, i } = state;
    const q = list[i];
    // Antworten mischen, richtige Antwort merken
    const opts = shuffle(q.options.map((text, idx) => ({ text, correct: idx === q.answer })));
    const letters = ["A", "B", "C", "D"];

    app.innerHTML = `
      <div class="card">
        <div class="quiz-head"><span>${esc(topic.title)}</span>
          <span>Frage ${i + 1} / ${list.length} · ✅ ${state.right}</span></div>
        <div class="bar"><span style="width:${(i / list.length) * 100}%"></span></div>
        <div class="question">${esc(q.q)}</div>
        <div class="options">
          ${opts.map((o, k) => `<button class="option" data-k="${k}">
            <span class="key">${letters[k]}</span><span>${esc(o.text)}</span></button>`).join("")}
        </div>
        <div id="after"></div>
      </div>`;

    const buttons = [...app.querySelectorAll(".option")];
    let answered = false;

    function choose(k) {
      if (answered) return;
      answered = true;
      const isCorrect = opts[k].correct;
      buttons.forEach((b, idx) => {
        b.disabled = true;
        if (opts[idx].correct) b.classList.add("correct");
        else if (idx === k) b.classList.add("wrong");
      });
      if (isCorrect) state.right++; else state.wrongList.push(q);
      record(topic, q, isCorrect);

      const last = i === list.length - 1;
      document.getElementById("after").innerHTML = `
        <div class="feedback ${isCorrect ? "ok" : "bad"}">
          <strong>${isCorrect ? "✅ Richtig!" : "❌ Falsch."}</strong>
          ${!isCorrect ? `Richtig wäre: <b>${esc(q.options[q.answer])}</b>` : ""}
          ${q.explanation ? `<div class="small" style="margin-top:6px">${esc(q.explanation)}</div>` : ""}
        </div>
        <div class="actions">
          <button class="btn" id="next">${last ? "Ergebnis anzeigen" : "Nächste Frage →"}</button>
        </div>`;
      document.getElementById("next").addEventListener("click", next);
      document.getElementById("next").focus();
    }

    function next() {
      document.removeEventListener("keydown", onKey);
      state.i++;
      if (state.i >= list.length) renderResult(state); else renderQuestion(state);
    }

    function onKey(e) {
      if (!document.body.contains(buttons[0])) return document.removeEventListener("keydown", onKey);
      const map = { "1": 0, "2": 1, "3": 2, "4": 3, a: 0, b: 1, c: 2, d: 3 };
      const k = map[e.key.toLowerCase()];
      if (!answered && k !== undefined) choose(k);
      else if (answered && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); next(); }
    }

    buttons.forEach((b) => b.addEventListener("click", () => choose(+b.dataset.k)));
    document.addEventListener("keydown", onKey);
  }

  function renderResult(state) {
    const { topic, list, right, wrongList } = state;
    const pct = Math.round((right / list.length) * 100);
    const msg = pct === 100 ? "Perfekt! 🎉" : pct >= 80 ? "Sehr gut! 💪" : pct >= 50 ? "Gut, weiter üben! 📖" : "Dranbleiben! 🔁";
    app.innerHTML = `
      <div class="card" style="text-align:center">
        <h1>${esc(topic.title)}</h1>
        <div class="result-score">${right} / ${list.length}</div>
        <p>${pct}% richtig – ${msg}</p>
        <div class="actions" style="justify-content:center">
          ${wrongList.length ? `<button class="btn" id="retry-wrong">Falsche wiederholen (${wrongList.length})</button>` : ""}
          <button class="btn secondary" id="again">Nochmal alle</button>
          <button class="btn secondary" id="back">Zur Themenübersicht</button>
        </div>
      </div>`;
    const rw = document.getElementById("retry-wrong");
    if (rw) rw.onclick = () => startQuiz(topic, wrongList);
    document.getElementById("again").onclick = () => startQuiz(topic, list);
    document.getElementById("back").onclick = () => {
      const h = subjectHash(topic.subject);
      if (location.hash === h) route(); else location.hash = h;
    };
  }

  // ---------- Routing ----------
  function route() {
    const t = location.hash.match(/^#\/topic\/(.+)$/);
    const s = location.hash.match(/^#\/subject\/(.+)$/);
    const topic = t && findTopic(decodeURIComponent(t[1]));
    const subject = s && findSubject(decodeURIComponent(s[1]));
    if (topic) renderTopic(topic);
    else if (subject && subject.topics.length) renderHome(subject);
    else renderSubjects();
    window.scrollTo(0, 0);
  }

  document.getElementById("home-link").addEventListener("click", (e) => {
    e.preventDefault(); location.hash = "#/"; route();
  });
  window.addEventListener("hashchange", route);

  (async function init() {
    for (const subject of subjects) {
      loadingSubject = subject;
      for (const file of subject.files || []) await loadScript(subject.dir + file);
    }
    loadingSubject = null;
    route();
  })();
})();
