const CACHE = "brew-co-v2";
const STATIC_ASSETS = ["/favicon.svg"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(STATIC_ASSETS)));
  self.skipWaiting();
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))),
      )
      .then(() => self.clients.claim()),
  );
});

// HTML navigations always go to the network first, so a deploy is visible
// immediately — only offline visitors fall back to whatever was last cached.
// Hashed build assets (/assets/*) are safe to cache-first since their
// filename changes whenever their content does.
self.addEventListener("fetch", (e) => {
  const isNavigation = e.request.mode === "navigate";
  const isHashedAsset = e.request.url.includes("/assets/");

  if (isNavigation) {
    e.respondWith(
      fetch(e.request).catch(() => caches.match(e.request)),
    );
    return;
  }

  if (isHashedAsset) {
    e.respondWith(
      caches.match(e.request).then((cached) => {
        if (cached) return cached;
        return fetch(e.request).then((res) => {
          const clone = res.clone();
          caches.open(CACHE).then((c) => c.put(e.request, clone));
          return res;
        });
      }),
    );
    return;
  }

  e.respondWith(
    fetch(e.request).catch(() => caches.match(e.request)),
  );
});
