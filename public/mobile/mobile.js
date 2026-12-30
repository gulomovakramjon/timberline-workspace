// Timberline Mobile v2 — Redesigned editorial mobile frontend synced with Supabase
(function () {
  const DEFAULT_HABITS = [
    { id: "h1", label: "💧 Hydrate" },
    { id: "h2", label: "📖 Arabic 15m" },
    { id: "h3", label: "💻 Code 30m" },
    { id: "h4", label: "🛡️ Cyber Lab" },
    { id: "h5", label: "🎓 Check LMS" }
  ];

  const STARTER_CARDS = [
    { id: "fc-1", ar: "كِتَابٌ", trans: "kitābun", en: "Book", root: "ك-ت-ب (writing)", ex: "هٰذَا كِتَابٌ جَدِيدٌ — This is a new book." },
    { id: "fc-2", ar: "يَكْتُبُ", trans: "yaktubu", en: "He writes / is writing", root: "ك-ت-ب (writing)", ex: "الطَّالِبُ يَكْتُبُ الدَّرْسَ — The student writes the lesson." },
    { id: "fc-3", ar: "مَدْرَسَةٌ", trans: "madrasatun", en: "School", root: "د-ر-س (studying)", ex: "أَذْهَبُ إِلَى الْمَدْرَسَةِ — I go to school." },
    { id: "fc-4", ar: "عِلْمٌ", trans: "ʿilmun", en: "Knowledge / Science", root: "ع-ل-م (knowing)", ex: "طَلَبُ الْعِلْمِ مُهِمٌّ — Seeking knowledge is important." },
    { id: "fc-5", ar: "يَتَعَلَّمُ", trans: "yataʿallamu", en: "He learns", root: "ع-ل-م (knowing)", ex: "هُوَ يَتَعَلَّمُ اللُّغَةَ الْعَرَبِيَّةَ — He is learning Arabic." },
    { id: "fc-6", ar: "بَيْتٌ", trans: "baytun", en: "House / Home", root: "ب-ي-ت (dwelling)", ex: "الْبَيْتُ كَبِيرٌ وَجَمِيلٌ — The house is big and beautiful." },
    { id: "fc-7", ar: "وَقْتٌ", trans: "waqtun", en: "Time", root: "و-ق-ت (time)", ex: "الْوَقْتُ ثَمِينٌ — Time is precious." },
    { id: "fc-8", ar: "عَمَلٌ", trans: "ʿamalun", en: "Work / Action", root: "ع-م-ل (working)", ex: "أُحِبُّ عَمَلِي — I love my work." },
    { id: "fc-9", ar: "صَدِيقٌ", trans: "ṣadīqun", en: "Friend", root: "ص-د-ق (truth)", ex: "هٰذَا صَدِيقِي الْقَدِيمُ — This is my old friend." },
    { id: "fc-10", ar: "مَاءٌ", trans: "māʾun", en: "Water", root: "م-و-ه", ex: "أَشْرَبُ مَاءً بَارِدًا — I drink cold water." },
    { id: "fc-11", ar: "قَلَمٌ", trans: "qalamun", en: "Pen", root: "ق-ل-م", ex: "الْقَلَمُ عَلَى الْمَكْتَبِ — The pen is on the desk." },
    { id: "fc-12", ar: "شُكْرًا جَزِيلًا", trans: "shukran jazīlan", en: "Thank you very much", root: "ش-ك-ر", ex: "شُكْرًا جَزِيلًا عَلَى مُسَاعَدَتِكَ — Thank you very much for your help." }
  ];

  const COURSES = [
    {
      id: "30883", name: "Statistika (M)", credits: "6 cr", grade: "40/50 · Grade 4",
      url: "https://lms.tuit.uz/student/my-courses/show/30883",
      tasks: [
        { name: "Assignment-1 (Amaliyot)", deadline: "13-10-2026", score: "0 / 5", status: "low" },
        { name: "Statistics task 1 (Ma’ruza)", deadline: "30-10-2026", score: "21 / 21", status: "ok" },
        { name: "Assignment-2 (Amaliyot)", deadline: "13-11-2026", score: "1 / 5", status: "low" },
        { name: "Assignment-3 (Amaliyot)", deadline: "01-12-2026", score: "9 / 10", status: "ok" },
        { name: "Oraliq nazorat (Ma’ruza)", deadline: "14-12-2026", score: "9 / 9", status: "ok" }
      ]
    },
    {
      id: "30964", name: "Mikroiqtisodiyot 1", credits: "5 cr", grade: "36/50 · 1 pending",
      url: "https://lms.tuit.uz/student/my-courses/show/30964",
      tasks: [
        { name: "Assignment 1 (Amaliyot)", deadline: "19-10-2026", score: "5.3 / 7", status: "ok" },
        { name: "1st Assignment (Ma’ruza)", deadline: "31-10-2026", score: "10 / 10", status: "ok" },
        { name: "Assignment (Amaliyot)", deadline: "04-12-2026", score: "7.3 / 8", status: "ok" },
        { name: "2nd Assignment (Ma’ruza)", deadline: "05-12-2026", score: "9 / 10", status: "ok" },
        { name: "Assignment (Amaliyot · PPTX)", deadline: "07-12-2026", score: "4.4 / 5", status: "ok" },
        { name: "Oraliq nazorat (Ma’ruza)", deadline: "19-12-2026", score: "— / 10", status: "pending" }
      ]
    },
    {
      id: "30882", name: "Iqtisodiy siyosat", credits: "5 cr", grade: "49/50 · Grade 5",
      url: "https://lms.tuit.uz/student/my-courses/show/30882",
      tasks: [
        { name: "ЗАДАНИЕ_№1–№4 & Ma’ruza", deadline: "14-12-2026", score: "41 / 41", status: "ok" },
        { name: "Oraliq nazorat (Ma’ruza)", deadline: "17-12-2026", score: "8 / 9", status: "ok" }
      ]
    },
    {
      id: "30881", name: "Iqtisodiyotda ma'lumotlar tahlili", credits: "5 cr", grade: "49/50 · Grade 5",
      url: "https://lms.tuit.uz/student/my-courses/show/30881",
      tasks: [
        { name: "Tasks 1–4 & Assignments 1–3", deadline: "13-12-2026", score: "41 / 41", status: "ok" },
        { name: "Oraliq nazorat (Ma’ruza)", deadline: "16-12-2026", score: "8 / 9", status: "ok" }
      ]
    },
    {
      id: "30990", name: "Falsafa", credits: "4 cr", grade: "49/50 · Grade 5",
      url: "https://lms.tuit.uz/student/my-courses/show/30990",
      tasks: [
        { name: "Tasks 1–3 & Independent work", deadline: "14-12-2026", score: "39 / 40", status: "ok" },
        { name: "Oraliq nazorat (Ma’ruza)", deadline: "14-12-2026", score: "10 / 10", status: "ok" }
      ]
    },
    {
      id: "30878", name: "Ekonometrikaga kirish", credits: "5 cr", grade: "34/50 · 1 pending",
      url: "https://lms.tuit.uz/student/my-courses/show/30878",
      tasks: [
        { name: "1st Assignment (Ma’ruza)", deadline: "30-10-2026", score: "10 / 10", status: "ok" },
        { name: "Assessment during seminar", deadline: "07-11-2026", score: "6 / 10", status: "ok" },
        { name: "2nd Assignment, econometrics", deadline: "04-12-2026", score: "10 / 10", status: "ok" },
        { name: "Topshiriq 2 (Amaliyot)", deadline: "09-12-2026", score: "8 / 10", status: "ok" },
        { name: "Oraliq nazorat (Ma’ruza)", deadline: "19-12-2026", score: "— / 10", status: "pending" }
      ]
    }
  ];

  const AI_STACK = [
    { name: "Google AI Studio", tag: "$0 Free API", url: "https://aistudio.google.com/" },
    { name: "Groq Cloud", tag: "Fast Free Tier", url: "https://console.groq.com/" },
    { name: "Ollama Local", tag: "100% Offline", url: "https://ollama.com/" },
    { name: "Supabase pgvector", tag: "Free Cloud DB", url: "https://supabase.com/" }
  ];

  const PRAYER_KEYS = ["Fajr", "Dhuhr", "Asr", "Maghrib", "Isha"];
  let prayerTimings = { Fajr: "06:18", Dhuhr: "12:25", Asr: "15:28", Maghrib: "17:04", Isha: "18:32" };

  let state = {
    completedTasks: [],
    customTasks: [],
    achievements: [],
    habits: [],
    notes: "",
    arabicNotes: "",
    arabicCards: [],
    masteredCards: [],
    lmsCustom: [],
    streak: 2,
    lastCheckIn: null,
    prayersByDate: {}
  };

  let activeTab = "home";
  let taskFilter = "active";
  let studyTrack = "cyber";
  let cardIdx = 0;
  let cardFlipped = false;
  let openCourses = new Set();

  // Backdrop modes: sanctuary (9:16 portrait photo) -> paper -> dark
  const MODES = ["sanctuary", "paper", "dark"];
  let modeIdx = Number(localStorage.getItem("tb_mobile_mode") || 0) % MODES.length;

  // Focus timer
  let timerSec = 25 * 60;
  let timerRunning = false;
  let timerHandle = null;

  function esc(s) {
    return String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function todayKey() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  }

  function saveState() {
    if (window.timberlineSaveState) window.timberlineSaveState(state);
  }

  function applyMode() {
    document.body.classList.remove("mode-paper", "mode-dark");
    const m = MODES[modeIdx];
    if (m === "paper") document.body.classList.add("mode-paper");
    if (m === "dark") document.body.classList.add("mode-dark");
    const lbl = document.getElementById("modeLabel");
    if (lbl) lbl.textContent = m === "sanctuary" ? "Scene" : m === "paper" ? "Paper" : "Dark";
    localStorage.setItem("tb_mobile_mode", String(modeIdx));
  }

  window.cycleMode = function () {
    modeIdx = (modeIdx + 1) % MODES.length;
    applyMode();
  };

  const TAB_TITLES = {
    home: "Today",
    tasks: "My Tasks",
    study: "Study Hub",
    progress: "Progress",
    lms: "TUIT LMS"
  };

  window.switchTab = function (tab) {
    activeTab = tab;
    document.querySelectorAll(".tab-view").forEach(v => v.classList.toggle("active", v.id === "view-" + tab));
    document.querySelectorAll(".m-nav-btn").forEach(b => b.classList.toggle("active", b.dataset.tab === tab));
    document.getElementById("headerTitle").textContent = TAB_TITLES[tab] || "Today";
    window.scrollTo({ top: 0, behavior: "instant" });
    renderAll();
  };

  // Prayer Times (Tashkent Hanafi via Aladhan API)
  async function loadPrayerTimes() {
    const cacheKey = "timberline_prayers_" + todayKey();
    try {
      const cached = localStorage.getItem(cacheKey);
      if (cached) {
        prayerTimings = JSON.parse(cached);
        updatePrayerUI();
        return;
      }
      const res = await fetch("https://api.aladhan.com/v1/timingsByCity?city=Tashkent&country=Uzbekistan&method=3&school=1");
      if (res.ok) {
        const json = await res.json();
        if (json && json.data && json.data.timings) {
          const t = json.data.timings;
          prayerTimings = {
            Fajr: String(t.Fajr).slice(0, 5),
            Dhuhr: String(t.Dhuhr).slice(0, 5),
            Asr: String(t.Asr).slice(0, 5),
            Maghrib: String(t.Maghrib).slice(0, 5),
            Isha: String(t.Isha).slice(0, 5)
          };
          localStorage.setItem(cacheKey, JSON.stringify(prayerTimings));
        }
      }
    } catch {}
    updatePrayerUI();
  }

  function parseHM(hm) {
    const [h, m] = hm.split(":").map(Number);
    const d = new Date();
    d.setHours(h || 0, m || 0, 0, 0);
    return d;
  }

  function formatCountdown(ms) {
    const s = Math.max(0, Math.floor(ms / 1000));
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    const sec = s % 60;
    if (h > 0) return `${h}h ${String(m).padStart(2, "0")}m`;
    return `${String(m).padStart(2, "0")}:${String(sec).padStart(2, "0")}`;
  }

  function getPrayerStatus() {
    const now = new Date();
    let currentIdx = -1;
    for (let i = 0; i < PRAYER_KEYS.length; i++) {
      if (now >= parseHM(prayerTimings[PRAYER_KEYS[i]])) currentIdx = i;
    }
    const nextIdx = (currentIdx + 1) % PRAYER_KEYS.length;
    let nextDate = parseHM(prayerTimings[PRAYER_KEYS[nextIdx]]);
    if (nextIdx === 0 && currentIdx === PRAYER_KEYS.length - 1) {
      nextDate = new Date(nextDate.getTime() + 86400000);
    }
    const prayed = (state.prayersByDate && state.prayersByDate[todayKey()]) || [];
    const currentKey = currentIdx >= 0 ? PRAYER_KEYS[currentIdx] : null;
    return {
      currentKey,
      nextKey: PRAYER_KEYS[nextIdx],
      diff: nextDate - now,
      prayed,
      needsCurrent: !!(currentKey && !prayed.includes(currentKey))
    };
  }

  function updatePrayerUI() {
    const st = getPrayerStatus();
    const heroSalah = document.getElementById("heroSalah");
    if (heroSalah) {
      heroSalah.classList.toggle("due", st.needsCurrent);
      document.getElementById("heroSalahLbl").textContent = st.needsCurrent
        ? "Time to pray · Tashkent"
        : "Next Salah · Tashkent Hanafi";
      document.getElementById("heroSalahName").textContent = st.needsCurrent
        ? `${st.currentKey} (${prayerTimings[st.currentKey]})`
        : `${st.nextKey} at ${prayerTimings[st.nextKey]}`;
      document.getElementById("heroSalahCd").textContent = formatCountdown(st.diff);
    }

    const grid = document.getElementById("prayerGrid");
    if (grid) {
      grid.innerHTML = PRAYER_KEYS.map(k => {
        const isPrayed = st.prayed.includes(k);
        const isCur = st.currentKey === k && !isPrayed;
        return `<button class="prayer-cell ${isPrayed ? 'prayed' : ''} ${isCur ? 'current' : ''}" onclick="togglePrayer('${k}')">
          <span class="prayer-cell-name">${k}</span>
          <span class="prayer-cell-time">${prayerTimings[k]}</span>
          <span class="prayer-cell-check">${isPrayed ? '✓' : ''}</span>
        </button>`;
      }).join("");
    }
    const badge = document.getElementById("prayerCountBadge");
    if (badge) badge.textContent = `${st.prayed.length} / 5`;
  }

  window.togglePrayer = function (key) {
    if (!state.prayersByDate) state.prayersByDate = {};
    const tk = todayKey();
    const list = state.prayersByDate[tk] || [];
    state.prayersByDate[tk] = list.includes(key) ? list.filter(x => x !== key) : [...list, key];
    updatePrayerUI();
    saveState();
  };

  // Home rendering
  function renderHome() {
    const now = new Date();
    const h = now.getHours();
    document.getElementById("heroGreet").textContent =
      h < 12 ? "Good morning" : h < 17 ? "Good afternoon" : "Good evening";
    document.getElementById("heroDate").textContent = now.toLocaleDateString("en-US", {
      weekday: "long", month: "short", day: "numeric"
    });

    const tasks = state.customTasks || [];
    const activeTasks = tasks.filter(t => !t.done);
    const doneTasks = tasks.filter(t => t.done).length;
    const habitsDone = (state.habits || []).length;
    const totalDaily = tasks.length + DEFAULT_HABITS.length;
    const pct = totalDaily ? Math.min(100, Math.round(((doneTasks + habitsDone) / totalDaily) * 100)) : 0;

    document.getElementById("heroPct").textContent = pct + "%";
    const ring = document.getElementById("heroRing");
    if (ring) {
      const c = 2 * Math.PI * 24;
      ring.style.strokeDasharray = c.toFixed(2);
      ring.style.strokeDashoffset = (c * (1 - pct / 100)).toFixed(2);
    }

    document.getElementById("statActiveTasks").textContent = activeTasks.length;
    document.getElementById("statStreak").textContent = `${state.streak || 1}d`;

    const checkedToday = state.lastCheckIn === todayKey();
    const ciBtn = document.getElementById("checkinBtn");
    ciBtn.classList.toggle("done", checkedToday);
    ciBtn.textContent = checkedToday ? "✓ Checked In" : "🔥 Check In";

    // Up Next preview on Home (top 3 active tasks)
    const upNext = document.getElementById("homeTaskPreview");
    if (upNext) {
      upNext.innerHTML = activeTasks.length
        ? activeTasks.slice(0, 3).map(t => `
            <div class="task-row" style="padding:10px 12px;">
              <button class="task-check" onclick="toggleTaskDone('${t.id}')" aria-label="Complete"></button>
              <div class="task-body">
                <div class="task-title" style="font-size:14px;">${esc(t.text)}</div>
                ${t.due ? `<div class="task-meta"><span class="pill">📅 ${esc(t.due)}</span></div>` : ''}
              </div>
            </div>
          `).join("")
        : `<div style="font-size:13px;color:var(--muted);padding:4px 2px;">All clear for today. Add a quick task above anytime.</div>`;
    }

    // Habits horizontal rail
    document.getElementById("habitCountBadge").textContent = `${habitsDone}/${DEFAULT_HABITS.length}`;
    document.getElementById("habitRail").innerHTML = DEFAULT_HABITS.map(hb => {
      const isDone = (state.habits || []).includes(hb.id);
      return `<button class="habit-chip ${isDone ? 'done' : ''}" onclick="toggleHabit('${hb.id}')">
        <span>${hb.label}</span>
        <span>${isDone ? '✓' : ''}</span>
      </button>`;
    }).join("");

    // Wins
    const wins = state.achievements || [];
    document.getElementById("winsBadge").textContent = `${wins.length}`;
    document.getElementById("winList").innerHTML = wins.length
      ? wins.slice(0, 6).map((w, idx) => `
          <div class="win-item">
            <span>✨ ${esc(typeof w === "string" ? w : w.text)}</span>
            <button class="mini-ico-btn" onclick="deleteWin(${idx})">×</button>
          </div>
        `).join("")
      : `<div style="font-size:12.5px;color:var(--muted);">No wins logged yet today.</div>`;

    const notesEl = document.getElementById("homeNotes");
    if (notesEl && document.activeElement !== notesEl) {
      notesEl.value = state.notes || "";
    }

    updatePrayerUI();
  }

  window.quickAddHomeTask = function () {
    const inp = document.getElementById("homeQuickTask");
    const txt = inp.value.trim();
    if (!txt) return;
    if (!Array.isArray(state.customTasks)) state.customTasks = [];
    state.customTasks.unshift({ id: "t-" + Date.now(), text: txt, done: false, due: "", priority: 0, flagged: false });
    inp.value = "";
    renderAll();
    saveState();
  };

  window.doCheckIn = function () {
    const tk = todayKey();
    if (state.lastCheckIn === tk) return;
    state.streak = (state.streak || 0) + 1;
    state.lastCheckIn = tk;
    renderHome();
    saveState();
  };

  window.toggleHabit = function (id) {
    const list = state.habits || [];
    state.habits = list.includes(id) ? list.filter(x => x !== id) : [...list, id];
    renderHome();
    saveState();
  };

  window.addWin = function () {
    const inp = document.getElementById("winInput");
    const txt = inp.value.trim();
    if (!txt) return;
    if (!Array.isArray(state.achievements)) state.achievements = [];
    state.achievements.unshift({ text: txt, date: todayKey() });
    inp.value = "";
    renderHome();
    saveState();
  };

  window.deleteWin = function (idx) {
    state.achievements.splice(idx, 1);
    renderHome();
    saveState();
  };

  // Tasks tab
  window.setTaskFilter = function (f) {
    taskFilter = f;
    renderTasks();
  };

  window.quickAddTabTask = function () {
    const inp = document.getElementById("tabQuickTask");
    const txt = inp.value.trim();
    if (!txt) return;
    if (!Array.isArray(state.customTasks)) state.customTasks = [];
    state.customTasks.unshift({ id: "t-" + Date.now(), text: txt, done: false, due: "", priority: 0, flagged: false });
    inp.value = "";
    renderAll();
    saveState();
  };

  function renderTasks() {
    const tasks = state.customTasks || [];
    const active = tasks.filter(t => !t.done);
    const flagged = tasks.filter(t => !t.done && t.flagged);
    const done = tasks.filter(t => t.done);

    document.getElementById("taskFilterBar").innerHTML = [
      { id: "active", lbl: `Active (${active.length})` },
      { id: "flagged", lbl: `Flagged (${flagged.length})` },
      { id: "done", lbl: `Done (${done.length})` }
    ].map(f => `<button class="seg-btn ${taskFilter === f.id ? 'active' : ''}" onclick="setTaskFilter('${f.id}')">${f.lbl}</button>`).join("");

    const shown = taskFilter === "active" ? active : taskFilter === "flagged" ? flagged : done;
    const listEl = document.getElementById("mobileTaskList");
    if (!shown.length) {
      listEl.innerHTML = `<div class="card empty-state">No ${taskFilter} tasks right now.</div>`;
      return;
    }

    listEl.innerHTML = shown.map(t => {
      const prio = t.priority ? "!".repeat(Number(t.priority)) : "";
      return `<div class="task-row ${t.done ? 'done' : ''}">
        <button class="task-check" onclick="toggleTaskDone('${t.id}')" aria-label="Toggle task">${t.done ? '✓' : ''}</button>
        <div class="task-body">
          <div class="task-title">${prio ? `<span style="color:var(--terra);font-weight:800;margin-right:4px;">${prio}</span>` : ''}${esc(t.text)}</div>
          ${t.due ? `<div class="task-meta"><span class="pill">📅 ${esc(t.due)}</span></div>` : ''}
        </div>
        <div class="task-actions">
          <button class="mini-ico-btn ${t.flagged ? 'flagged' : ''}" onclick="toggleTaskFlag('${t.id}')" aria-label="Flag">⚑</button>
          <button class="mini-ico-btn" onclick="deleteTask('${t.id}')" aria-label="Delete">🗑</button>
        </div>
      </div>`;
    }).join("");
  }

  window.toggleTaskDone = function (id) {
    const t = (state.customTasks || []).find(x => String(x.id) === String(id));
    if (!t) return;
    t.done = !t.done;
    renderAll();
    saveState();
  };

  window.toggleTaskFlag = function (id) {
    const t = (state.customTasks || []).find(x => String(x.id) === String(id));
    if (!t) return;
    t.flagged = !t.flagged;
    renderTasks();
    saveState();
  };

  window.deleteTask = function (id) {
    state.customTasks = (state.customTasks || []).filter(x => String(x.id) !== String(id));
    renderAll();
    saveState();
  };

  window.openTaskSheet = function () {
    document.getElementById("taskSheet").classList.add("open");
    setTimeout(() => document.getElementById("newTaskText").focus(), 80);
  };

  window.closeSheets = function () {
    document.querySelectorAll(".sheet-backdrop").forEach(s => s.classList.remove("open"));
  };

  window.submitNewTask = function () {
    const txt = document.getElementById("newTaskText").value.trim();
    if (!txt) return;
    const due = document.getElementById("newTaskDue").value;
    const prio = Number(document.getElementById("newTaskPrio").value || 0);
    const flagged = document.getElementById("newTaskFlag").checked;
    if (!Array.isArray(state.customTasks)) state.customTasks = [];
    state.customTasks.unshift({
      id: "t-" + Date.now(), text: txt, done: false, due: due || "", priority: prio, flagged
    });
    document.getElementById("newTaskText").value = "";
    document.getElementById("newTaskDue").value = "";
    document.getElementById("newTaskPrio").value = "0";
    document.getElementById("newTaskFlag").checked = false;
    window.closeSheets();
    renderAll();
    saveState();
  };

  // Study Tab
  window.setStudyTrack = function (tr) { studyTrack = tr; renderStudy(); };
  window.toggleRoadmap = function (id) {
    const list = state.completedTasks || [];
    state.completedTasks = list.includes(id) ? list.filter(x => x !== id) : [...list, id];
    renderStudy();
    renderProgress();
    saveState();
  };

  function allArabicCards() { return [...(state.arabicCards || []), ...STARTER_CARDS]; }
  window.flipCard = function () { cardFlipped = !cardFlipped; renderStudy(); };
  window.stepCard = function (delta) {
    const cards = allArabicCards();
    cardIdx = (cardIdx + delta + cards.length) % cards.length;
    cardFlipped = false;
    renderStudy();
  };
  window.speakCard = function (e) {
    if (e) e.stopPropagation();
    const c = allArabicCards()[cardIdx];
    if (!c || !("speechSynthesis" in window)) return;
    const u = new SpeechSynthesisUtterance(c.ar);
    u.lang = "ar-SA";
    u.rate = 0.85;
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(u);
  };
  window.toggleCardMastered = function () {
    const c = allArabicCards()[cardIdx];
    if (!c) return;
    const m = state.masteredCards || [];
    state.masteredCards = m.includes(c.id) ? m.filter(x => x !== c.id) : [...m, c.id];
    renderStudy();
    saveState();
  };

  function renderStudy() {
    document.getElementById("studySegBar").innerHTML = [
      { id: "cyber", lbl: "🛡️ Cyber" },
      { id: "ai", lbl: "🤖 AI Eng" },
      { id: "arabic", lbl: "📖 Arabic" }
    ].map(t => `<button class="seg-btn ${studyTrack === t.id ? 'active' : ''}" onclick="setStudyTrack('${t.id}')">${t.lbl}</button>`).join("");

    const rm = window.MCC_ROADMAP || { cyber: [], ai: [], arabic: [] };
    const phases = rm[studyTrack] || [];
    const items = phases.flatMap(p => p.items);
    const doneCount = items.filter(i => (state.completedTasks || []).includes(i.id)).length;
    const pct = items.length ? Math.round((doneCount / items.length) * 100) : 0;

    const titles = {
      cyber: { t: "Cybersecurity · 12 Weeks", sub: "Bandit, TryHackMe, OWASP & Burp Suite" },
      ai: { t: "AI Engineering · $0 Stack", sub: "15 enterprise milestones · Free APIs, RAG & Agents" },
      arabic: { t: "Arabic Study · Zero-Vocab", sub: "Exact Lesson 1 videos & Harakat flashcards" }
    };

    let html = `
      <div class="track-banner ${studyTrack}">
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <div>
            <div style="font-size:15.5px;font-weight:800;">${titles[studyTrack].t}</div>
            <div style="font-size:11.5px;opacity:0.84;margin-top:2px;">${titles[studyTrack].sub}</div>
          </div>
          <div style="font-size:21px;font-weight:800;font-variant-numeric:tabular-nums;">${pct}%</div>
        </div>
        <div class="progress-track"><div class="progress-fill" style="width:${pct}%;"></div></div>
        <div style="font-size:11.5px;font-weight:700;opacity:0.85;">${doneCount} of ${items.length} milestones completed</div>
      </div>
    `;

    if (studyTrack === "ai") {
      html += `
        <div class="card">
          <div class="card-head" style="margin-bottom:8px;">
            <div class="card-title">⚡ $0 Free-Tier AI Stack</div>
          </div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
            ${AI_STACK.map(s => `
              <a href="${s.url}" target="_blank" rel="noopener" style="text-decoration:none;color:var(--ink);background:rgba(30,26,20,0.06);padding:10px 11px;border-radius:13px;display:block;">
                <div style="font-size:12.5px;font-weight:800;">${s.name}</div>
                <div style="font-size:11px;color:var(--muted);margin-top:2px;">${s.tag} ↗</div>
              </a>
            `).join("")}
          </div>
        </div>
      `;
    }

    if (studyTrack === "arabic") {
      const cards = allArabicCards();
      const c = cards[cardIdx] || STARTER_CARDS[0];
      const isMastered = (state.masteredCards || []).includes(c.id);
      html += `
        <div class="card">
          <div class="card-head">
            <div>
              <div class="card-title">🃏 Harakat Flashcards</div>
              <div class="card-sub">${cardIdx + 1}/${cards.length} · ${(state.masteredCards || []).length} mastered</div>
            </div>
            <button class="btn sm ghost" onclick="speakCard(event)">🔊 Listen</button>
          </div>
          <div class="flashcard" onclick="flipCard()">
            ${!cardFlipped ? `
              <div class="fc-ar">${esc(c.ar)}</div>
              <div class="fc-trans">${esc(c.trans)}</div>
              <div style="font-size:11px;opacity:0.65;margin-top:5px;">Tap to reveal meaning</div>
            ` : `
              <div class="fc-en">${esc(c.en)}</div>
              <div class="fc-trans">${esc(c.ar)} · ${esc(c.trans)}</div>
              ${c.root ? `<div style="font-size:12px;opacity:0.8;">Root: ${esc(c.root)}</div>` : ''}
              ${c.ex ? `<div class="fc-ex">${esc(c.ex)}</div>` : ''}
            `}
          </div>
          <div class="fc-controls">
            <button class="btn sm ghost" onclick="stepCard(-1)">← Prev</button>
            <button class="btn sm ${isMastered ? 'terra' : 'ghost'}" onclick="toggleCardMastered()">${isMastered ? '✓ Known' : 'Known'}</button>
            <button class="btn sm ghost" onclick="flipCard()">Flip</button>
            <button class="btn sm ghost" onclick="stepCard(1)">Next →</button>
          </div>
        </div>
      `;
    }

    // Collapsible phases (first phase open by default for clean mobile scanning)
    phases.forEach((p, idx) => {
      const pDone = p.items.filter(i => (state.completedTasks || []).includes(i.id)).length;
      html += `
        <details class="fold-card" ${idx === 0 ? 'open' : ''}>
          <summary>
            <span style="padding-right:8px;">${esc(p.phase)}</span>
            <span class="pill sage">${pDone}/${p.items.length}</span>
          </summary>
          <div class="fold-body">
            ${p.items.map(item => {
              const isDone = (state.completedTasks || []).includes(item.id);
              return `
                <div class="rm-card ${isDone ? 'done' : ''}">
                  <label class="rm-top">
                    <input type="checkbox" ${isDone ? 'checked' : ''} onchange="toggleRoadmap('${item.id}')" />
                    <span class="rm-txt">${esc(item.title)}</span>
                  </label>
                  <div class="rm-links">
                    ${item.yt ? `<a class="link-chip yt" href="${item.yt}" target="_blank" rel="noopener">▶ Video</a>` : ''}
                    ${item.coursera ? `<a class="link-chip coursera" href="${item.coursera}" target="_blank" rel="noopener">🎓 Coursera</a>` : ''}
                    ${item.url ? `<a class="link-chip" href="${item.url}" target="_blank" rel="noopener">Open ↗</a>` : ''}
                  </div>
                </div>
              `;
            }).join("")}
          </div>
        </details>
      `;
    });

    document.getElementById("studyContent").innerHTML = html;
  }

  // Progress Tab
  function renderProgress() {
    const rm = window.MCC_ROADMAP || { cyber: [], ai: [], arabic: [] };
    const tracks = [
      { key: "cyber", name: "Cybersecurity", cls: "cyber", items: rm.cyber.flatMap(p => p.items) },
      { key: "ai", name: "AI Engineering", cls: "ai", items: rm.ai.flatMap(p => p.items) },
      { key: "arabic", name: "Arabic Study", cls: "arabic", items: rm.arabic.flatMap(p => p.items) }
    ];
    const completed = state.completedTasks || [];
    const totalCourse = tracks.reduce((a, t) => a + t.items.length, 0);
    const doneCourse = tracks.reduce((a, t) => a + t.items.filter(i => completed.includes(i.id)).length, 0);
    const overallPct = totalCourse ? Math.round((doneCourse / totalCourse) * 100) : 0;

    document.getElementById("progressOverall").innerHTML = `
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px;">
        <div>
          <div class="card-title">📊 Academic Mastery</div>
          <div class="card-sub">${doneCourse} of ${totalCourse} course milestones</div>
        </div>
        <div style="font-size:24px;font-weight:800;color:var(--terra);">${overallPct}%</div>
      </div>
      <div style="display:flex;flex-direction:column;gap:9px;">
        ${tracks.map(t => {
          const d = t.items.filter(i => completed.includes(i.id)).length;
          const p = t.items.length ? Math.round((d / t.items.length) * 100) : 0;
          return `<div class="track-banner ${t.cls}" style="padding:12px 14px;" onclick="studyTrack='${t.key}';switchTab('study');">
            <div style="display:flex;justify-content:space-between;font-size:13.5px;font-weight:800;">
              <span>${t.name}</span><span>${d}/${t.items.length} (${p}%)</span>
            </div>
            <div class="progress-track"><div class="progress-fill" style="width:${p}%;"></div></div>
          </div>`;
        }).join("")}
        <div class="track-banner lms" style="padding:12px 14px;" onclick="switchTab('lms');">
          <div style="display:flex;justify-content:space-between;font-size:13.5px;font-weight:800;">
            <span>TUIT LMS · Term 3</span><span>33/37 Graded · GPA 3.90</span>
          </div>
          <div class="progress-track"><div class="progress-fill" style="width:89%;"></div></div>
        </div>
      </div>
    `;

    const alerts = [];
    COURSES.forEach(c => {
      c.tasks.forEach(t => {
        if (t.status === "pending") alerts.push({ type: "pending", title: `${c.name}: ${t.name}`, sub: `Pending (${t.score}) · ${t.deadline}`, url: c.url });
        if (t.status === "low") alerts.push({ type: "low", title: `${c.name}: ${t.name}`, sub: `Low score (${t.score}) — follow up`, url: c.url });
      });
    });

    document.getElementById("progressAlerts").innerHTML = alerts.map(a => `
      <a class="alert-item ${a.type}" href="${a.url}" target="_blank" rel="noopener">
        <div>
          <div style="font-size:13px;font-weight:800;">${esc(a.title)}</div>
          <div style="font-size:11.5px;color:var(--muted);margin-top:2px;">${esc(a.sub)}</div>
        </div>
        <span style="font-weight:800;font-size:13px;">↗</span>
      </a>
    `).join("");
  }

  // LMS Tab
  window.toggleCourse = function (id) {
    if (openCourses.has(id)) openCourses.delete(id);
    else openCourses.add(id);
    renderLMS();
  };
  window.addLmsPin = function () {
    const tEl = document.getElementById("lmsPinTitle");
    const uEl = document.getElementById("lmsPinUrl");
    const title = tEl.value.trim();
    if (!title) return;
    if (!Array.isArray(state.lmsCustom)) state.lmsCustom = [];
    state.lmsCustom.unshift({ title, url: uEl.value.trim(), date: todayKey() });
    tEl.value = "";
    uEl.value = "";
    renderLMS();
    saveState();
  };
  window.deleteLmsPin = function (idx) {
    state.lmsCustom.splice(idx, 1);
    renderLMS();
    saveState();
  };

  function renderLMS() {
    const custom = state.lmsCustom || [];
    document.getElementById("lmsPinnedList").innerHTML = custom.length
      ? custom.map((c, idx) => `
          <div class="alert-item pending" style="margin-bottom:6px;">
            <a href="${esc(c.url || 'https://lms.tuit.uz/student/my-courses')}" target="_blank" rel="noopener" style="text-decoration:none;color:inherit;flex:1;">
              <div style="font-size:13px;font-weight:800;">📌 ${esc(c.title)}</div>
              <div style="font-size:11px;color:var(--muted);">${esc(c.date || 'Today')}</div>
            </a>
            <button class="mini-ico-btn" onclick="deleteLmsPin(${idx})">×</button>
          </div>
        `).join("")
      : `<div style="font-size:12px;color:var(--muted);margin-bottom:6px;">No pinned announcements yet.</div>`;

    document.getElementById("lmsCourseList").innerHTML = COURSES.map(c => {
      const isOpen = openCourses.has(c.id);
      return `
        <div class="course-card ${isOpen ? 'open' : ''}">
          <button class="course-head" onclick="toggleCourse('${c.id}')">
            <div>
              <div class="course-name">${esc(c.name)}</div>
              <div class="course-sub">${esc(c.credits)} · ${esc(c.grade)}</div>
            </div>
            <span style="font-size:16px;color:var(--muted);">${isOpen ? '▴' : '▾'}</span>
          </button>
          <div class="course-body">
            ${c.tasks.map(t => `
              <div class="lms-task-row">
                <div>
                  <div style="font-weight:700;">${esc(t.name)}</div>
                  <div style="font-size:11px;color:var(--muted);">Due ${esc(t.deadline)}</div>
                </div>
                <span class="pill ${t.status === 'low' ? 'terra' : t.status === 'pending' ? 'ochre' : 'sage'}">${esc(t.score)}</span>
              </div>
            `).join("")}
            <a class="btn sm ghost" href="${c.url}" target="_blank" rel="noopener" style="width:100%;margin-top:8px;">Open in TUIT LMS ↗</a>
          </div>
        </div>
      `;
    }).join("");
  }

  // Focus Timer
  function updateTimerDisplay() {
    const m = Math.floor(timerSec / 60);
    const s = timerSec % 60;
    const el = document.getElementById("timerDisplay");
    if (el) el.textContent = `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
    const btn = document.getElementById("timerStartBtn");
    if (btn) btn.textContent = timerRunning ? "Pause" : "Start Focus";
  }
  window.openTimerSheet = function () {
    updateTimerDisplay();
    document.getElementById("timerSheet").classList.add("open");
  };
  window.setTimerPreset = function (mins) {
    timerRunning = false;
    clearInterval(timerHandle);
    timerSec = mins * 60;
    updateTimerDisplay();
  };
  window.toggleTimer = function () {
    if (timerRunning) {
      timerRunning = false;
      clearInterval(timerHandle);
    } else {
      timerRunning = true;
      timerHandle = setInterval(() => {
        if (timerSec > 0) { timerSec--; updateTimerDisplay(); }
        else { timerRunning = false; clearInterval(timerHandle); updateTimerDisplay(); }
      }, 1000);
    }
    updateTimerDisplay();
  };

  function renderAll() {
    renderHome();
    renderTasks();
    renderStudy();
    renderProgress();
    renderLMS();
  }

  // Enter-key quick capture
  document.getElementById("homeQuickTask").addEventListener("keydown", e => {
    if (e.key === "Enter") window.quickAddHomeTask();
  });
  document.getElementById("tabQuickTask").addEventListener("keydown", e => {
    if (e.key === "Enter") window.quickAddTabTask();
  });
  let noteTimeout = null;
  document.getElementById("homeNotes").addEventListener("input", e => {
    state.notes = e.target.value;
    clearTimeout(noteTimeout);
    noteTimeout = setTimeout(() => saveState(), 600);
  });

  // Boot
  applyMode();
  loadPrayerTimes();
  setInterval(updatePrayerUI, 1000);

  if (window.timberlineLoadState) {
    window.timberlineLoadState().then(s => {
      state = { ...state, ...s };
      const dot = document.getElementById("syncDot");
      const lbl = document.getElementById("syncStatus");
      if (dot && lbl && lbl.textContent.includes("Offline")) dot.classList.add("offline");
      renderAll();
    });
  } else {
    renderAll();
  }
})();
