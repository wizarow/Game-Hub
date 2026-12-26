/* Here so Android will offer "Install app". Always the network first, so a new upload shows at once;
   the saved copy is used only when there is no connection. Only the hub's own files are touched. */
var CACHE = 'games-night';
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function (e) {
  var req = e.request, url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== location.origin) return;
  var key = url.origin + url.pathname;   // never keep sign-in codes or other query strings
  e.respondWith(fetch(req).then(function (res) {
    if (res.ok) { var copy = res.clone(); caches.open(CACHE).then(function (c) { c.put(key, copy); }); }
    return res;
  }).catch(function () { return caches.match(key).then(function (hit) { return hit || Response.error(); }); }));
});
