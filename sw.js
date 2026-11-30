var PREFIX = 'brook-key-';
var CACHE_NAME = PREFIX + 'v1';
var ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './icons/icon-180.png',
  './icons/icon-192.png',
  './icons/icon-512.png'
];

self.addEventListener('install', function(e){
  e.waitUntil(
    caches.open(CACHE_NAME)
      .then(function(cache){
        return Promise.all(ASSETS.map(function(u){
          return fetch(u, {cache:'reload'}).then(function(r){
            if (!r.ok) throw new Error('Bad response for ' + u);
            return cache.put(u, r);
          });
        }));
      })
      .then(function(){ return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function(e){
  e.waitUntil(
    caches.keys().then(function(keys){
      return Promise.all(keys
        .filter(function(k){ return k.indexOf(PREFIX) === 0 && k !== CACHE_NAME; })
        .map(function(k){ return caches.delete(k); }));
    }).then(function(){ return self.clients.claim(); })
  );
});

function store(req, resp){
  if (resp && resp.ok) {
    var copy = resp.clone();
    caches.open(CACHE_NAME).then(function(c){ c.put(req, copy); });
  }
  return resp;
}

self.addEventListener('fetch', function(e){
  var req = e.request;
  if (req.method !== 'GET') return;
  var url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  // Only handle files that belong to this app's folder
  var scope = new URL(self.registration.scope);
  if (url.pathname.indexOf(scope.pathname) !== 0) return;

  if (req.mode === 'navigate') {
    // Network first (so updates apply when online), fall back to cache quickly when offline or slow
    e.respondWith(new Promise(function(resolve){
      var done = false;
      function fromCache(){
        return caches.match('./index.html').then(function(r){ return r || caches.match(req); });
      }
      var timer = setTimeout(function(){
        fromCache().then(function(r){ if (r && !done) { done = true; resolve(r); } });
      }, 2500);
      fetch(req.url, {cache:'no-cache'}).then(function(resp){
        clearTimeout(timer);
        if (resp && resp.ok) {
          caches.open(CACHE_NAME).then(function(c){ c.put('./index.html', resp.clone()); });
          if (!done) { done = true; resolve(resp); }
        } else {
          fromCache().then(function(r){ if (!done) { done = true; resolve(r || resp); } });
        }
      }).catch(function(){
        clearTimeout(timer);
        fromCache().then(function(r){ if (!done) { done = true; resolve(r || Response.error()); } });
      });
    }));
    return;
  }

  // Other files: cache first, refresh in background
  e.respondWith(
    caches.match(req).then(function(cached){
      var net = fetch(req).then(function(r){ return store(req, r); }).catch(function(){ return cached; });
      return cached || net;
    })
  );
});
