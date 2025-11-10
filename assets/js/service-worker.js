// Name of the cache (update the version when you change files)
const CACHE_NAME = "ecosys-cache-v1";

// List of URLs to cache (include correct path!)
const urlsToCache = [
  "/demo/ecosys/executive/login-exe.html",
  "/demo/ecosys/executive/exe-dashboard.html",
  "/demo/ecosys/executive/open-exe.html",
  "/demo/ecosys/executive/draft.html",
  "/demo/ecosys/executive/successful-leads.html",
  "/demo/ecosys/executive/closed-leads.html",
  "/demo/ecosys/executive/lead-gen.html",
  "/demo/ecosys/executive/total-claim.html",
  "/demo/ecosys/executive/successful-claim.html",
  "/demo/ecosys/executive/disputed-claim.html",
  "/demo/ecosys/executive/rejected-claim.html",
  "/demo/ecosys/executive/disputed.html",
  "/demo/ecosys/executive/rejected.html",
  "/demo/ecosys/executive/successful-detail.html",
  "/demo/ecosys/executive/disputed-detail.html",
  "/demo/ecosys/executive/rejected-detail.html",
  "/demo/ecosys/executive/assets/css/styles.css",
  "/demo/ecosys/icons/icon-192.png",
  "/demo/ecosys/icons/icon-512.png",
  "/demo/ecosys/offline.html"   // custom offline page
];

// Install and cache assets
self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(urlsToCache))
  );
  console.log("Service Worker installed");
});

// Activate: clean old caches
self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(name => {
          if (name !== CACHE_NAME) {
            console.log("Deleting old cache:", name);
            return caches.delete(name);
          }
        })
      );
    })
  );
  console.log("Service Worker activated");
});

// Fetch: cache-first, fallback to network, then offline.html
self.addEventListener("fetch", event => {
  event.respondWith(
    caches.match(event.request).then(response => {
      return (
        response ||
        fetch(event.request).catch(() => {
          if (event.request.destination === "document") {
            return caches.match("/demo/ecosys/offline.html");
          }
        })
      );
    })
  );
});
