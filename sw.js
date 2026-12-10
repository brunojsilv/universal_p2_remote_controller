const CACHE_NAME = 'sony-ir-v4';
const ASSETS = [
  '/universal_p2_remote_controller/sony_ir_v3.html',
  '/universal_p2_remote_controller/manifest.json'
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)));
});

self.addEventListener('fetch', (e) => {
  e.respondWith(
    caches.match(e.request).then((res) => res || fetch(e.request))
  );
});
