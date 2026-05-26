const CACHE_NAME = "catalog-app-v1";

const urlsToCache = [
    "/",
    "/css/styles.css",
    "/js/main.js"
];

// Install SW
self.addEventListener("install", event => {
    event.waitUntil(
        caches.open(CACHE_NAME)
        .then(cache => {
            return cache.addAll(urlsToCache);
        })
    );
});

// Fetch cached files
self.addEventListener("fetch", event => {
    event.respondWith(
        caches.match(event.request)
        .then(response => {
            return response || fetch(event.request);
        })
    );
});