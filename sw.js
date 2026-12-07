// Çevrimdışı önbellek: uygulama dosyaları + gezdiğin harita parçaları ve fotoğraflar
const V = "rota-v4";
const SHELL = ["./", "index.html", "css/style.css", "js/data.js", "js/details.js", "js/app.js", "manifest.webmanifest", "icons/icon-192.png",
  "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css", "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"];
self.addEventListener("install", e => { e.waitUntil(caches.open(V).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V && k !== "rota-rt").map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET") return;
  // Uygulama dosyaları: önce internet (güncel kalsın), yoksa önbellek
  if (u.origin === location.origin || u.host === "unpkg.com") {
    e.respondWith(fetch(e.request).then(r => { const c = r.clone(); caches.open(V).then(x => x.put(e.request, c)); return r; }).catch(() => caches.match(e.request)));
    return;
  }
  // Harita parçaları, Vikipedi fotoğrafları ve özetleri: önce önbellek
  if (/tile\.openstreetmap\.org|upload\.wikimedia\.org|thumb\.wikimedia\.org|wikipedia\.org\/api/.test(u.href)) {
    e.respondWith(caches.open("rota-rt").then(c => c.match(e.request).then(hit => hit || fetch(e.request).then(r => { if (r.ok || r.type === "opaque") c.put(e.request, r.clone()); return r; }))));
  }
});
self.addEventListener("notificationclick", e => { e.notification.close(); e.waitUntil(self.clients.matchAll({ type: "window" }).then(cs => cs[0] ? cs[0].focus() : self.clients.openWindow("./"))); });
