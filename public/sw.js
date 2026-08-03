const CACHE_VERSION = "gallery-hub-shell-v1";

self.addEventListener("install", () => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener("fetch", () => {
  // The app stays network-first so local settings and project changes never become stale.
});

void CACHE_VERSION;
