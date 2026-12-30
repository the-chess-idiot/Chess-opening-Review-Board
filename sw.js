// Offline support. Built by standalone.py. Every version has its own cache and file addresses, so an update can never mix with old files.
// The page and mydata.js are fetched fresh when online; the full engine (sf19-full-*.wasm) is saved by the page itself.
const V = 'rb-app-1798663436';
const SHELL = ["./", "base.css?v=1798663436", "cinema.css?v=1798663436", "book.js?v=1798663436", "pieces.js?v=1798663436", "cinema.js?v=1798663436", "app.js?v=1798663436", "chess.js?v=1798663436", "openings.js?v=1798663436", "mydata.js?v=1798663436", "guides.js?v=1798663436", "concepts.js?v=1798663436", "scan.js?v=1798663436", "puzzles.js?v=1798663436", "stockfish-19-lite-single.js", "stockfish-19-lite-single.wasm", "stockfish-19-single.js", "manifest.webmanifest", "icon-192.png"];
self.addEventListener('install', e => { e.waitUntil(caches.open(V).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET') return;
  const u = new URL(r.url); if (u.origin !== location.origin) return;
  if (/(sf19-full-[0-9][.]wasm|sw[.]js)$/.test(u.pathname)) return;
  const keep = res => { if (res.ok) { const c = res.clone(); caches.open(V).then(ca => ca.put(r, c)); } return res; };
  if (r.mode === 'navigate' || /mydata\.js$/.test(u.pathname)) e.respondWith(fetch(r, { cache: 'no-cache' }).then(keep).catch(() => caches.match(r).then(m => m || caches.match('./'))));
  else e.respondWith(caches.match(r).then(m => m || fetch(r).then(keep)));
});
