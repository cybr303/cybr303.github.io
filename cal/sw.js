// Red primero (siempre la versión nueva si hay conexión), caché como respaldo sin conexión.
const V = "cal-v2";
const A = ["./", "manifest.webmanifest", "icon-192.png", "icon-180.png", "zxing.min.js",
  "../fonts/ibm-plex-sans-latin-400-normal.woff2", "../fonts/ibm-plex-sans-latin-600-normal.woff2",
  "../fonts/ibm-plex-mono-latin-500-normal.woff2"];
self.addEventListener("install", e => e.waitUntil(caches.open(V).then(c => c.addAll(A)).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => clients.claim())));
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => {
    const cp = r.clone(); caches.open(V).then(c => c.put(e.request, cp)); return r;
  }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
