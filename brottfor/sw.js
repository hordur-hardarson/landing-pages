// Use a separate named cache. Never intercept POSTs, other pages or external links.
const CACHE = 'hk-brottfor-v2';
const files = [
  './', 'style.css', 'app.js', 'checklists.js', 'confirmation.js', 'manifest.webmanifest',
  'assets/logo.svg', 'assets/icons.svg', 'assets/icon-192.png', 'assets/icon-512.png',
  'assets/sans.woff2', 'assets/mono.woff2',
  'assets/husafell.webp', 'assets/akureyri.webp', 'assets/reykjavik.webp',
  'assets/husafell-controls.webp', 'assets/husafell-lid.webp', 'assets/husafell-sauna.webp', 'assets/akureyri-switch.webp',
].map(path => new URL(path, self.registration.scope).href);

self.addEventListener('install', event => event.waitUntil((async () => {
  const cache = await caches.open(CACHE);
  await cache.addAll(files.map(url => new Request(url, { cache: 'reload' })));
  await self.skipWaiting();
})()));
self.addEventListener('activate', event => event.waitUntil((async () => {
  const names = await caches.keys();
  await Promise.all(names.filter(name => name.startsWith('hk-brottfor-') && name !== CACHE)
    .map(name => caches.delete(name)));
  await self.clients.claim();
})()));
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;
  const path = url.origin + url.pathname;
  const key = path === files[0] + 'index.html' ? files[0] : path;
  if (!files.includes(key)) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    try {
      const response = await fetch(event.request, { cache: 'no-cache' });
      if (response.ok && !response.redirected) return response;
      return (await cache.match(key)) || response;
    } catch {
      return (await cache.match(key)) || Response.error();
    }
  })());
});
