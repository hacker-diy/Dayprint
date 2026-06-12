const CACHE_NAME = 'dayprint-v11-11-pwa-audit-fixes';
const ASSETS = [
  './',
  './index.html',
  './styles.css',
  './app.js',
  './manifest.webmanifest',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/maskable-512.png',
  './icons/apple-touch-icon-152.png',
  './icons/apple-touch-icon-167.png',
  './icons/apple-touch-icon-180.png',
  './icons/apple-touch-icon-192.png',
  './icons/apple-touch-icon-512.png',
  './assets/emblems/emblems.json',
  './assets/emblems/western/aquarius.png',
  './assets/emblems/western/aries.png',
  './assets/emblems/western/cancer.png',
  './assets/emblems/western/capricorn.png',
  './assets/emblems/western/gemini.png',
  './assets/emblems/western/leo.png',
  './assets/emblems/western/libra.png',
  './assets/emblems/western/pisces.png',
  './assets/emblems/western/sagittarius.png',
  './assets/emblems/western/scorpio.png',
  './assets/emblems/western/taurus.png',
  './assets/emblems/western/virgo.png',
  './assets/emblems/eastern/dog.png',
  './assets/emblems/eastern/dragon.png',
  './assets/emblems/eastern/goat.png',
  './assets/emblems/eastern/horse.png',
  './assets/emblems/eastern/monkey.png',
  './assets/emblems/eastern/ox.png',
  './assets/emblems/eastern/pig.png',
  './assets/emblems/eastern/rabbit.png',
  './assets/emblems/eastern/rat.png',
  './assets/emblems/eastern/rooster.png',
  './assets/emblems/eastern/snake.png',
  './assets/emblems/eastern/tiger.png',
];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)));
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))))
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;

  const request = event.request;
  const isNavigation = request.mode === 'navigate' || request.destination === 'document';

  event.respondWith(
    caches.match(request).then((cached) => {
      if (cached) return cached;

      return fetch(request)
        .then((response) => {
          if (response && response.ok && new URL(request.url).origin === self.location.origin) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
          }
          return response;
        })
        .catch(() => {
          if (isNavigation) return caches.match('./index.html');
          return caches.match(request);
        });
    })
  );
});
