
//Label for cache
const CACHE_NAME = "satyam-notes-app-cache-v1"
// List of files to cache only the homepage and index.html for now, you can add more files if needed
const urlsToCache = [
  "/",
  "/index.html"
]
// Runs when the service worker is installed, it opens the cache and adds the specified files to it
self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        console.log("Caching App Shell")
        return cache.addAll(urlsToCache)
      })
  )
})
// Activate - delete old caches
self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys().then(keys => {
      return Promise.all(
        keys.map(key => {
          if (key !== CACHE_NAME) {
            return caches.delete(key)
          }
        })
      )
    })
  )
})

// Fetch - serve from cache first runs whenever a network request is made, it checks if the 
// requested resource is in the cache and serves it from there if available, otherwise it fetches it from the network
self.addEventListener("fetch", event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => {
        if (response) {
          return response
        }
        return fetch(event.request)
      })
  )
})