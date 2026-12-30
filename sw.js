// Bump this version when deploying changes to any cached file.
const cacheName = "vhv5-selector-v4";
const assets = [
  "./",
  "./selector.js",
  "./styles.css",
  "./manifest.webmanifest",
  "./vhv5-180.png",
  "./vhv5-192.png",
  "./vhv5-512.png",
  "./images/omron.png",
  "./images/reader.jpeg",
  "./images/diagram.jpeg",
  "./images/verification.jpeg",
  "./images/builtin.jpeg",
  "./images/single.jpeg",
  "./images/quad.jpeg",
  "./images/power.jpeg",
  "./images/straight.jpeg",
  "./images/angled.jpeg",
  "./images/nist.jpeg",
  "./images/standard.jpeg",
  "./images/bracket.jpeg",
  "./images/mount.jpeg",
  "./images/reader-only.jpeg",
];
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(cacheName)
      .then((cache) =>
        cache.addAll(
          assets.map(
            (path) =>
              new Request(new URL(path, self.registration.scope), {
                cache: "reload",
              }),
          ),
        ),
      )
      // Promote the complete release without waiting for all tabs to close.
      .then(() => self.skipWaiting()),
  );
});
self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      for (const key of await caches.keys()) {
        if (key.startsWith("vhv5-selector-") && key !== cacheName)
          await caches.delete(key);
      }
      await self.clients.claim();
    })(),
  );
});
self.addEventListener("fetch", (event) => {
  const url = new URL(event.request.url);
  if (
    event.request.method !== "GET" ||
    !url.href.startsWith(self.registration.scope)
  )
    return;
  const path = url.pathname.slice(
    new URL(self.registration.scope).pathname.length,
  );
  const key = path === "index.html" ? "./" : "./" + path;
  if (!assets.includes(key)) return;
  event.respondWith(
    caches
      .open(cacheName)
      .then((cache) => cache.match(key))
      .then((hit) => hit || fetch(event.request)),
  );
});
