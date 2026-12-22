// Holii ♡ — offline helper. Online: always the newest version. Offline: the saved copy.
const CACHE = "holii-v1";
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  const mine = url.origin === self.location.origin;
  const fonts = url.hostname === "fonts.googleapis.com" || url.hostname === "fonts.gstatic.com";
  if (!mine && !fonts) return;
  e.respondWith(
    fetch(req).then(res => {
      const copy = res.clone();
      caches.open(CACHE).then(c => c.put(req, copy));
      if (mine && req.mode === "navigate") { const c2 = res.clone(); caches.open(CACHE).then(c => c.put("./", c2)); }
      return res;
    }).catch(() =>
      caches.match(req, { ignoreSearch: true }).then(m => m || (req.mode === "navigate" ? caches.match("./") : undefined))
    )
  );
});
