const CACHE = 'stillwealth-v18';
const FILES = ['./', './index.html', './src/app.js', './src/style.css', './src/illustrations.svg', './manifest.webmanifest', './icon.svg', './data/expense-catalog.json', './seed.json'];
self.addEventListener('install', event => event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(FILES))));
self.addEventListener('activate', event => event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key.startsWith('stillwealth-') && key !== CACHE).map(key => caches.delete(key))))));
self.addEventListener('fetch', event => { if (event.request.method === 'GET' && new URL(event.request.url).origin === self.location.origin) event.respondWith(fetch(event.request).catch(() => caches.match(event.request))); });
