// Unified Cloud Sync (Supabase) + Local Backup (/api/state + localStorage)
(function () {
  const SUPABASE_URL = "https://xyqemhhhfphzcenkejog.supabase.co";
  const SUPABASE_KEY = "sb_publishable_wegcB9eKfyufJqz7nlZ6Fw_DuTVSAHh";
  const STATE_ROW_ID = "default";
  const LOCAL_CACHE_KEY = "timberline_state_cache_v1";

  const DEFAULT_STATE = {
    completedTasks: [],
    customTasks: [],
    achievements: [],
    habits: [],
    notes: "",
    streak: 2,
    lastCheckIn: "2026-12-26",
    prayersByDate: {}
  };

  function setSyncLabel(text) {
    const el = document.getElementById("syncStatus");
    if (el) el.textContent = text;
    const pill = document.getElementById("syncPill");
    if (pill) pill.textContent = text;
  }

  function isLocalHost() {
    return location.hostname === "127.0.0.1" || location.hostname === "localhost";
  }

  window.timberlineLoadState = async function () {
    try {
      const res = await fetch(
        `${SUPABASE_URL}/rest/v1/timberline_state?id=eq.${STATE_ROW_ID}&select=state`,
        {
          headers: {
            apikey: SUPABASE_KEY,
            Authorization: `Bearer ${SUPABASE_KEY}`,
            Accept: "application/json"
          }
        }
      );
      if (res.ok) {
        const rows = await res.json();
        if (Array.isArray(rows) && rows[0] && rows[0].state) {
          const merged = { ...DEFAULT_STATE, ...rows[0].state };
          localStorage.setItem(LOCAL_CACHE_KEY, JSON.stringify(merged));
          setSyncLabel("Cloud Synced · Supabase");
          return merged;
        }
      }
    } catch {}

    if (isLocalHost()) {
      try {
        const res = await fetch("/api/state");
        if (res.ok) {
          const data = await res.json();
          const merged = { ...DEFAULT_STATE, ...data };
          localStorage.setItem(LOCAL_CACHE_KEY, JSON.stringify(merged));
          setSyncLabel("Synced · localhost");
          return merged;
        }
      } catch {}
    }

    try {
      const cached = localStorage.getItem(LOCAL_CACHE_KEY);
      if (cached) {
        setSyncLabel("Offline Cache");
        return { ...DEFAULT_STATE, ...JSON.parse(cached) };
      }
    } catch {}

    setSyncLabel("Offline");
    return { ...DEFAULT_STATE };
  };

  window.timberlineSaveState = async function (nextState) {
    try {
      localStorage.setItem(LOCAL_CACHE_KEY, JSON.stringify(nextState));
    } catch {}

    let cloudOk = false;
    try {
      const res = await fetch(`${SUPABASE_URL}/rest/v1/timberline_state`, {
        method: "POST",
        headers: {
          apikey: SUPABASE_KEY,
          Authorization: `Bearer ${SUPABASE_KEY}`,
          "Content-Type": "application/json",
          Prefer: "resolution=merge-duplicates"
        },
        body: JSON.stringify({
          id: STATE_ROW_ID,
          state: nextState,
          updated_at: new Date().toISOString()
        })
      });
      if (res.ok) cloudOk = true;
    } catch {}

    if (isLocalHost()) {
      fetch("/api/state", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(nextState)
      }).catch(() => {});
    }

    if (cloudOk) {
      setSyncLabel("Saved to Cloud · " + new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }));
    } else {
      setSyncLabel("Saved Locally");
    }
  };

  // Register Service Worker for standalone mobile & desktop app install
  const swUrl = document.currentScript && document.currentScript.src
    ? new URL("./sw.js", document.currentScript.src).href
    : "./sw.js";
  if ("serviceWorker" in navigator && (location.protocol === "https:" || isLocalHost())) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register(swUrl).catch(() => {});
    });
  }

  // Expose one-tap "Install App" button when browser supports native PWA install (Android / Chrome / Edge)
  let deferredPrompt = null;
  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    deferredPrompt = e;
    const btnRow = document.querySelector(".topbar .btn-row");
    if (btnRow && !document.getElementById("pwaInstallBtn")) {
      const b = document.createElement("button");
      b.id = "pwaInstallBtn";
      b.className = "btn";
      b.textContent = "Install App";
      b.title = "Install Timberline Workspace as a standalone app";
      b.onclick = async () => {
        if (!deferredPrompt) return;
        deferredPrompt.prompt();
        await deferredPrompt.userChoice;
        deferredPrompt = null;
        b.remove();
      };
      btnRow.insertBefore(b, btnRow.firstChild);
    }
  });
})();
