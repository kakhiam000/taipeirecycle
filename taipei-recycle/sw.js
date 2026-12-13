const version='cycle-4'
self.oninstall=e=>e.waitUntil(caches.open(version).then(c=>c.addAll(['./','./index.html','./app.js','./art.js','./app.webmanifest','./icon.svg','./stops.js','./locations.js'])).then(()=>self.skipWaiting()))
self.onactivate=e=>e.waitUntil(self.clients.claim())
self.onfetch=e=>{let u=new URL(e.request.url);if(u.origin!==location.origin||e.request.method!=='GET')return
e.respondWith(fetch(e.request).catch(async()=>await (await caches.open(version)).match(e.request,{ignoreSearch:true})||(e.request.mode==='navigate'?await (await caches.open(version)).match('./'):Response.error())))}
