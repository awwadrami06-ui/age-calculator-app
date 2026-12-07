
const CACHE_NAME = "age-calculator-v1";

const FILES = [
    "./",
    "./index.html",
    "./age.html",
    "./compare.html",
    "./messages.html",
    "./privacy.html",
    "./style.css",
    "./script.js",
    "./compare.js",
    "./messages.js",
    "./manifest.json",
    "./icons/icon-192.png",
    "./icons/icon-512.png"
];

self.addEventListener("install", function(event) {
    event.waitUntil(
        caches.open(CACHE_NAME).then(function(cache) {
            return cache.addAll(FILES);
        })
    );
});

self.addEventListener("activate", function(event) {
    event.waitUntil(
        caches.keys().then(function(names) {
            return Promise.all(
                names
                    .filter(function(name) {
                        return name !== CACHE_NAME;
                    })
                    .map(function(name) {
                        return caches.delete(name);
                    })
            );
        })
    );
});

self.addEventListener("fetch", function(event) {
    if (event.request.method === "GET") {
        event.respondWith(
            caches.match(event.request).then(function(response) {
                return response || fetch(event.request);
            })
        );
    }
});
