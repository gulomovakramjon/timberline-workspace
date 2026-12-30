const CACHE_NAME = "timberline-app-v4";
const CORE_ASSETS = [
  "./",
  "./index.html",
  "./mobile/index.html",
  "./mobile/mobile.css?v=2",
  "./mobile/mobile.js?v=2",
  "./mobile/mobile-bg.jpg?v=1",
  "./cybersecurity.html",
  "./ai-engineering.html",
  "./arabic-study.html",
  "./lms.html",
  "./progress.html",
  "./shell.css?v=9",
  "./shell.js?v=15",
  "./sync.js?v=3",
  "./icon-192.png",
  "./icon-512.png",
  "./logo-icon.jpg?v=1",
  "./manifest.json"
];

self.addEventListener("install", (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS)).catch(() => {})
  );
  self.skipWaiting();
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== self.location.origin) return;
  if (url.pathname.includes("/api/")) return;
  e.respondWith(
    fetch(e.request)
      .then((res) => {
        if (res && res.status === 200) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((c) => c.put(e.request, copy)).catch(() => {});
        }
        return res;
      })
      .catch(() => caches.match(e.request))
  );
});
