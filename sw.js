// 인터넷이 되면 항상 새 파일, 안 되면 저장해 둔 파일
const C = 'tycoon-1797394909610', FILES = ["./assets/index-BhFbZVjR.js","./assets/index-DUEHB6tS.css","./assets/web-B-Ccd_4r.js","./bgm.m4a","./icon-192.png","./icon-512.png","./index.html","./manifest.json"];
self.addEventListener('install', e => e.waitUntil(caches.open(C).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('tycoon-') && x !== C).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).catch(async () => (await caches.match(e.request, { ignoreSearch: true })) || Response.error()));
});
