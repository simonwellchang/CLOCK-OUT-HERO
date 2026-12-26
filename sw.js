const CACHE_NAME = 'clock-out-hero-v1';
const CORE_ASSETS = [
'./',
'./index.html',
'./manifest.webmanifest',
'./favicon.ico',
'./src/data/fishing_data.js',
'./src/systems/save.js',
'./assets/favicon-32.png',
'./assets/favicon-64.png',
'./assets/apple-touch-icon.png',
'./assets/icon-192.png',
'./assets/icon-512.png',
'./assets/hero_avatar.png',
'./assets/hero_plate_bg.png',
'./assets/codex_book_bg.png',
'./assets/music_radio_bg.png',
'./assets/title_bg_16x9.jpg',
'./assets/logo_clock_out_hero.png'
];
self.addEventListener('install', (event) => {
event.waitUntil(
caches.open(CACHE_NAME).then((cache) =>
Promise.all(
CORE_ASSETS.map((url) =>
cache.add(url).catch(() => null)
)
)
).then(() => self.skipWaiting())
);
});
self.addEventListener('activate', (event) => {
event.waitUntil(
caches.keys().then((keys) =>
Promise.all(
keys
.filter((k) => k !== CACHE_NAME)
.map((k) => caches.delete(k))
)
).then(() => self.clients.claim())
);
});
self.addEventListener('fetch', (event) => {
const req = event.request;
if (req.method !== 'GET') return;
const url = new URL(req.url);
if (url.origin !== self.location.origin) return;
const isCode =
req.mode === 'navigate' ||
/\.(?:html|css|js|webmanifest)$/i.test(url.pathname);
if (isCode) {
event.respondWith(
fetch(req)
.then((res) => {
if (res && res.status === 200) {
const copy = res.clone();
caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
}
return res;
})
.catch(() => caches.match(req).then((r) => r || caches.match('./index.html')))
);
return;
}
event.respondWith(
caches.match(req).then((cached) => {
if (cached) return cached;
return fetch(req).then((res) => {
if (res && res.status === 200) {
const copy = res.clone();
caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
}
return res;
});
})
);
});