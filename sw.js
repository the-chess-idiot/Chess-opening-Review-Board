// Offline support for the IXXXIXI Review Board app.
// The app shell is cached on first visit. Your data (mydata.js) and the page itself are fetched fresh when online,
// so weekly updates show up, and fall back to the saved copy offline. The full engine (sf19-full-*.wasm, 99 MB)
// is not cached here: the page saves it once in its own storage.
const V = 'rb-app-v2';
const SHELL = ['./', 'index.html', 'chess.js', 'openings.js', 'mydata.js', 'stockfish-19-lite-single.js', 'stockfish-19-lite-single.wasm', 'stockfish-19-single.js', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(V).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET') return;
  const u = new URL(r.url); if (u.origin !== location.origin) return;
  if (/sf19-full-\d\.wasm$/.test(u.pathname)) return;
  const fresh = r.mode === 'navigate' || /(index\.html|mydata\.js|openings\.js)$/.test(u.pathname) || u.pathname.endsWith('/');
  if (fresh) {
    e.respondWith(fetch(r).then(res => { if (res.ok) { const c = res.clone(); caches.open(V).then(ca => ca.put(r, c)); } return res; }).catch(() => caches.match(r).then(m => m || caches.match('index.html'))));
  } else {
    e.respondWith(caches.match(r).then(m => m || fetch(r).then(res => { if (res.ok) { const c = res.clone(); caches.open(V).then(ca => ca.put(r, c)); } return res; })));
  }
});
