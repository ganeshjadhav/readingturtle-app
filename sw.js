// ReadingTurtle offline cache (generated at build time)
const CACHE = 'rt-mx63p39o';
const FILES = ["./","apple-touch-icon-precomposed.png","apple-touch-icon.png","art/apple-touch-icon.png","art/avatar.webp","art/favicon-32.png","art/icon-192.png","art/icon-512.png","art/icon-maskable-192.png","art/icon-maskable-512.png","art/logo.webp","art/mascot-small.webp","art/mascot.webp","assets/index-B31cMvkA.css","assets/index-CfUEjIUm.js","assets/ponyfill-BcC5E3Ro.js","assets/zxing_reader-DphUacma.wasm","fonts/baloo2-devanagari.woff2","fonts/baloo2-latin.woff2","fonts/inter-latin.woff2","fonts/kalam-devanagari-400-normal.woff2","fonts/kalam-devanagari-700-normal.woff2","fonts/kalam-latin-400-normal.woff2","fonts/kalam-latin-700-normal.woff2","fonts/mukta-devanagari-400-normal.woff2","fonts/mukta-devanagari-700-normal.woff2","fonts/mukta-latin-400-normal.woff2","fonts/mukta-latin-700-normal.woff2","fonts/noto-devanagari.woff2","fonts/tillana-devanagari-400-normal.woff2","fonts/tillana-devanagari-700-normal.woff2","fonts/tillana-latin-400-normal.woff2","fonts/tillana-latin-700-normal.woff2","fonts/yatra-one-devanagari-400-normal.woff2","fonts/yatra-one-latin-400-normal.woff2","index.html","manifest.webmanifest"];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES))); });
self.addEventListener('message', (e) => { if (e.data?.type === 'SKIP_WAITING') self.skipWaiting(); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
// Notifications from home base (Web Push). Tapping one opens the app at the right screen.
self.addEventListener('push', (e) => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch { d = { body: e.data && e.data.text() }; }
  e.waitUntil(self.registration.showNotification(d.title || 'ReadingTurtle', { body: d.body || '', tag: d.tag, icon: 'art/icon-192.png', badge: 'art/favicon-32.png', data: { url: d.url || '#/' } }));
});
self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  const url = new URL(self.registration.scope).href + (e.notification.data && e.notification.data.url || '#/');
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((cs) => {
    const c = cs[0];
    if (c) return c.navigate ? c.navigate(url).then((w) => (w || c).focus()).catch(() => c.focus()) : c.focus();
    return self.clients.openWindow(url);
  }));
});
self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin || url.pathname.includes('/api/') || url.pathname.endsWith('/admin')) return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then((hit) => hit || fetch(e.request).catch(() => caches.match('./'))));
});
