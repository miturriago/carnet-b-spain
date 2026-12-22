// Service worker: guarda la app en el móvil para que abra al instante y funcione sin conexión.
// Sube VERSION cuando quieras forzar que todos descarguen de nuevo los archivos.
const VERSION = "v3";
const CACHE = "carnetb-" + VERSION;
const SHELL = ["/", "/index.html", "/app.js", "/firebase.js", "/firebase-config.js", "/manifest.webmanifest", "/icon.svg", "/icons/icon-192.png", "/icons/apple-touch-icon.png"];
// De fuera solo se guardan el SDK de Firebase y las fuentes. Nunca los datos de Firestore ni el login.
const EXTERNAL = /^https:\/\/(www\.gstatic\.com\/firebasejs\/|fonts\.googleapis\.com\/|fonts\.gstatic\.com\/)/;

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((ks) => Promise.all(ks.filter((k) => k.startsWith("carnetb-") && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  const own = url.origin === self.location.origin && !url.pathname.startsWith("/__/");
  if (!own && !EXTERNAL.test(req.url)) return;

  // Páginas: primero la red (para tener lo último) y, sin conexión, la copia guardada
  if (req.mode === "navigate") {
    e.respondWith(
      fetch(req)
        .then((r) => {
          const copy = r.clone();
          caches.open(CACHE).then((c) => c.put("/index.html", copy));
          return r;
        })
        .catch(() => caches.match("/index.html"))
    );
    return;
  }

  // Resto: responde con la copia guardada al momento y la actualiza por detrás
  e.respondWith(
    caches.open(CACHE).then((c) =>
      c.match(req).then((hit) => {
        const net = fetch(req)
          .then((r) => {
            if (r.ok || r.type === "opaque") c.put(req, r.clone());
            return r;
          })
          .catch(() => hit);
        return hit || net;
      })
    )
  );
});
