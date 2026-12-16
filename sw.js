'use strict';
const PREFIX='MindQuick-'+self.registration.scope+'-', CACHE=PREFIX+'shell-1.1.0';
const ASSETS=['./','index.html','app.js?v=1.1','wheel.js?v=1.1','style.css?v=1.1','manifest.webmanifest','icon-192.png','icon-512.png','catalogs/stimulus.json','catalogs/perception.json','catalogs/emotion.json','catalogs/reaction.json'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(PREFIX)&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==self.location.origin||!u.href.startsWith(self.registration.scope))return;if(u.pathname.includes('/catalogs/')&&u.searchParams.has('live')){e.respondWith(fetch(e.request,{cache:'no-store'}));return;}if(e.request.mode==='navigate'){e.respondWith(caches.open(CACHE).then(async c=>await c.match('index.html')||fetch(e.request)));return;}e.respondWith(caches.open(CACHE).then(async c=>await c.match(e.request)||fetch(e.request)));});
