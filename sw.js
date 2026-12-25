const C="fact-v5",F=["./","index.html","manifest.webmanifest","icon-192.png","jspdf.umd.min.js","pdf.js"];
self.addEventListener("install",e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F))));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k))))));
self.addEventListener("fetch",e=>e.respondWith(fetch(e.request).catch(()=>caches.open(C).then(c=>c.match(e.request)))));
