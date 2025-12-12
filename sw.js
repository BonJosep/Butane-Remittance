// Simple service worker for offline caching
const CACHE = 'butane-v1';
const ASSETS = [
  '/',
  '/index.html'
];
// On install, cache the app shell
self.addEventListener('install', ev=>{
  ev.waitUntil(
    caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting())
  );
});
self.addEventListener('activate', ev=>{
  ev.waitUntil(self.clients.claim());
});
self.addEventListener('fetch', ev=>{
  ev.respondWith(
    caches.match(ev.request).then(resp=>resp || fetch(ev.request).catch(()=>caches.match('/index.html')))
  );
});
