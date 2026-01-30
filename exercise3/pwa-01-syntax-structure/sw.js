/* eslint-disable no-restricted-globals */
const CACHE_NAME = 'pwa-starter-v1';
const APP_SHELL = [
    './',
    './index.html',
    './offline.html',
    './styles.css',
    './app.js',
    './manifest.json',
    './assets/icon-192.png',
    './assets/icon-512.png',
    './data/hello.json'
];

self.addEventListener('install', (event) => {
    event.waitUntil(
        // https://developer.mozilla.org/en-US/docs/Web/API/Cache
        caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_SHELL))
    );
    self.skipWaiting();
});

self.addEventListener('activate', (event) => {
    event.waitUntil((async () => {
        // Alte Caches aufräumen
        const keys = await caches.keys();
        await Promise.all(keys.map((k) => (k !== CACHE_NAME ? caches.delete(k) : null)));
        // Navigation Preload (wo unterstützt) aktivieren
        if ('navigationPreload' in self.registration) {
            await self.registration.navigationPreload.enable();
        }
        await self.clients.claim();
    })());
});

// listen auf das "Fetch" Event / Fetch API zum Aufruf von Daten, sowie eventueller Nutzung von Cache
self.addEventListener('fetch', (event) => {
    const { request } = event;
    if (request.method !== 'GET') return;

    // Seiten-Navigation: Network-First mit Offline-Fallback
    if (request.mode === 'navigate') {
        event.respondWith((async () => {
            try {
                const preload = await event.preloadResponse;
                if (preload) return preload;
                const network = await fetch(request);
                const cache = await caches.open(CACHE_NAME);
                cache.put(request, network.clone());
                return network;
            } catch {
                const cache = await caches.open(CACHE_NAME);
                const cached = await cache.match(request);
                return cached || cache.match('./offline.html');
            }
        })());
        return;
    }

    const url = new URL(request.url);

    // Gleiches Origin: Stale-While-Revalidate für statische Assets/JSON
    if (url.origin === self.location.origin) {
        event.respondWith((async () => {
            const cache = await caches.open(CACHE_NAME);
            const cached = await cache.match(request);
            const networkPromise = fetch(request).then((res) => {
                cache.put(request, res.clone());
                return res;
            }).catch(() => null);
            return cached || networkPromise || fetch(request);
        })());
    }
});
