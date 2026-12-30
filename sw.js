const CACHE_NAME = 'byeolbit-saju-2027-v1';
const ASSETS = ['./', './index.html', './styles.css', './app.js', './config.js', './src/sajuEngine.js', './src/tarotEngine.js', './src/shareCard.js'];

self.addEventListener('install', (e) => {
    e.waitUntil(caches.open(CACHE_NAME).then((c) => c.addAll(ASSETS)).catch(() => {}));
});

self.addEventListener('fetch', (e) => {
    if (e.request.method !== 'GET') return;
    e.respondWith(
        fetch(e.request).catch(() => caches.match(e.request)),
    );
});
