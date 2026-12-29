const CACHE="recus-v1",SHELL=["./","index.html","manifest.webmanifest","icon-192.png","icon-512.png"];
self.addEventListener("install",e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET")return;
  const own=new URL(e.request.url).origin===location.origin;
  const put=r=>{if(r.ok){const copy=r.clone();caches.open(CACHE).then(c=>c.put(e.request,copy))}return r};
  e.respondWith(own?fetch(e.request).then(put).catch(()=>caches.match(e.request))
    :caches.match(e.request).then(hit=>hit||fetch(e.request).then(put)));
});
