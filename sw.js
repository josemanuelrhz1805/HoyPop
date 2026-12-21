/* HoyPop · modo sin conexión.
   Si cambias index.html en el futuro, sube también este archivo con otro número en VERSION. */
const VERSION = 'hoypop-v1';
const FONTS = 'hoypop-fuentes';
const CORE = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png', './icon-maskable-512.png', './apple-touch-icon.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== VERSION && k !== FONTS).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  if (url.origin === self.location.origin) {
    // Primero lo guardado (rápido y sin conexión); por detrás se actualiza para la próxima vez.
    e.respondWith(
      caches.match(req, { ignoreSearch: true }).then(hit => {
        const red = fetch(req).then(res => {
          if (res && res.ok) { const copia = res.clone(); caches.open(VERSION).then(c => c.put(req, copia)); }
          return res;
        }).catch(() => hit || (req.mode === 'navigate' ? caches.match('./index.html') : undefined));
        return hit || red;
      })
    );
    return;
  }

  if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
    e.respondWith(
      caches.open(FONTS).then(c => c.match(req).then(hit =>
        hit || fetch(req).then(res => { c.put(req, res.clone()); return res; }).catch(() => hit)
      ))
    );
  }
});
