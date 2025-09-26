const CACHE_NAME = 'my-site-cache-v1'

const urlsToCache = [
  './app.js',
  './main.css',
  './swtest.html'
];

self.addEventListener('install',(event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      console.log('Service Worker: 预缓存资源中...');
      return cache.addAll(urlsToCache) // 将urlsToCache中的资源添加到缓存中
    })
  )
})

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request).then(response => {
      // 如果缓存中有，直接返回，否则走网络
      return response || fetch(event.request)
    })
  )
})
