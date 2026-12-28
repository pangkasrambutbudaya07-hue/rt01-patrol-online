const CACHE = "rt01-patrol-v1";

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE).then(cache =>
      cache.addAll([
        "/rt01-patrol-online/",
        "/rt01-patrol-online/index.html",
        "/rt01-patrol-online/manifest.webmanifest",
        "/rt01-patrol-online/icon-rt01.png",
        "/rt01-patrol-online/tailwind.css",
        "/rt01-patrol-online/lucide.js"
      ])
    )
  );
  self.skipWaiting();
});

self.addEventListener("activate", event => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener("fetch", event => {
  if (event.request.method !== "GET") return;
  event.respondWith(
    fetch(event.request).catch(() =>
      caches.match(event.request)
    )
  );
});
