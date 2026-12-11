// ReadingTurtle offline cache (generated at build time)
const CACHE = 'rt-mxj5jfiv';
const FILES = ["./","apple-touch-icon-precomposed.png","apple-touch-icon.png","art/apple-touch-icon.png","art/avatar.webp","art/favicon-32.png","art/icon-192.png","art/icon-512.png","art/icon-maskable-192.png","art/icon-maskable-512.png","art/logo.webp","art/mascot-small.webp","art/mascot.webp","art/stickers/artist.webp","art/stickers/audiobook.webp","art/stickers/book-detective.webp","art/stickers/book-hello.webp","art/stickers/book-hug.webp","art/stickers/book-idea.webp","art/stickers/book-map.webp","art/stickers/book-pile.webp","art/stickers/book-stack.webp","art/stickers/book-stamp.webp","art/stickers/bookshelf.webp","art/stickers/calm.webp","art/stickers/checklist.webp","art/stickers/cheer.webp","art/stickers/cozy-cocoa.webp","art/stickers/daydream.webp","art/stickers/detective.webp","art/stickers/ebook.webp","art/stickers/explore.webp","art/stickers/graduate.webp","art/stickers/hello.webp","art/stickers/hike.webp","art/stickers/hush.webp","art/stickers/idea.webp","art/stickers/laptop.webp","art/stickers/library-cart.webp","art/stickers/love.webp","art/stickers/magic-book.webp","art/stickers/music.webp","art/stickers/okay.webp","art/stickers/reading-nook.webp","art/stickers/reading-time.webp","art/stickers/reading.webp","art/stickers/sad.webp","art/stickers/science.webp","art/stickers/sleepy.webp","art/stickers/snack.webp","art/stickers/stargaze.webp","art/stickers/story-time.webp","art/stickers/study.webp","art/stickers/tablet-love.webp","art/stickers/thumbs-up.webp","art/stickers/travel.webp","art/stickers/trophy.webp","art/stickers/wonder.webp","art/stickers/workout.webp","art/stickers/world.webp","art/stickers/wow.webp","assets/index-CzihuVJa.css","assets/index-DRFsimo3.js","assets/ponyfill-BcC5E3Ro.js","assets/zxing_reader-DphUacma.wasm","fonts/baloo2-devanagari.woff2","fonts/baloo2-latin.woff2","fonts/inter-latin.woff2","fonts/kalam-devanagari-400-normal.woff2","fonts/kalam-devanagari-700-normal.woff2","fonts/kalam-latin-400-normal.woff2","fonts/kalam-latin-700-normal.woff2","fonts/mukta-devanagari-400-normal.woff2","fonts/mukta-devanagari-700-normal.woff2","fonts/mukta-latin-400-normal.woff2","fonts/mukta-latin-700-normal.woff2","fonts/noto-devanagari.woff2","fonts/tillana-devanagari-400-normal.woff2","fonts/tillana-devanagari-700-normal.woff2","fonts/tillana-latin-400-normal.woff2","fonts/tillana-latin-700-normal.woff2","fonts/yatra-one-devanagari-400-normal.woff2","fonts/yatra-one-latin-400-normal.woff2","index.html","manifest.webmanifest"];
// A new version takes over as soon as it is downloaded (old copies never get stuck), and its
// files come fresh from the network, not from the browser's own cache.
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())); });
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
  if (e.request.method !== 'GET' || url.origin !== location.origin || url.pathname.includes('/api/') || url.pathname.endsWith('/admin') || url.pathname.endsWith('/version.json')) return;
  // Opening the app: the newest page from the network when it answers within a few seconds,
  // otherwise the saved one (offline, or a slow connection).
  if (e.request.mode === 'navigate') {
    e.respondWith((async () => {
      try {
        const res = await Promise.race([fetch(e.request, { cache: 'no-store' }), new Promise((_, no) => setTimeout(() => no(new Error('slow')), 4000))]);
        if (res && res.ok) { const c = await caches.open(CACHE); await c.put('./', res.clone()); return res; }
        throw new Error('bad');
      } catch { return (await caches.match('./')) || fetch(e.request); }
    })());
    return;
  }
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then((hit) => hit || fetch(e.request).catch(() => caches.match('./'))));
});
