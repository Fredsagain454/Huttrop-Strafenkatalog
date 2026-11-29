// Offline-Cache: App-Dateien zuerst aus dem Netz, sonst aus dem Cache. Dropbox-Aufrufe werden nie gecacht.
// Bei jeder neuen Version mit anpassen (gleich wie <meta name="app-version"> in index.html)
const CACHE = "strafenkasse-1.14.0";
const FILES = ["./", "./index.html", "./manifest.json", "./icon-192.png", "./icon-512.png", "./apple-touch-icon.png", "./logo.png", "./anleitung.html",
  ...["erfassen1","erfassen2","uebersicht","spieler","guthaben1","guthaben2","bericht","top3","zinsen","optionen"].map(n => `./anleitung/${n}.jpg`)];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))); self.clients.claim(); });
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin || u.search) return; // Update-Prüfung (?v=…) immer direkt ans Netz
  e.respondWith(fetch(e.request).then(r => { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); return r; })
    .catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match("./index.html"))));
});
