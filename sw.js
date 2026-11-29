const CACHE = 'ironlog-refined-v1';
const BASE = self.registration.scope;
const ASSETS = ['./','index.html','manifest.json','icon-192.png','icon-512.png','logo.svg'].map(p=>new URL(p,BASE).href);
const DEPS = ['https://cdnjs.cloudflare.com/ajax/libs/react/18.2.0/umd/react.production.min.js','https://cdnjs.cloudflare.com/ajax/libs/react-dom/18.2.0/umd/react-dom.production.min.js','https://cdnjs.cloudflare.com/ajax/libs/babel-standalone/7.23.9/babel.min.js'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c=>c.addAll([...ASSETS,...DEPS])).then(()=>self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('ironlog-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if(e.request.method!=='GET') return;
  if(e.request.mode==='navigate' && e.request.url.startsWith(BASE)){
    e.respondWith(fetch(e.request).catch(()=>caches.match(new URL('index.html',BASE).href))); return;
  }
  if(ASSETS.includes(e.request.url)||DEPS.includes(e.request.url)){
    e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request))); 
  }
});
