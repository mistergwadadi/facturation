const C="fact-v2",F=["./","index.html","manifest.webmanifest","icon-192.png","jspdf.umd.min.js","pdf.js"];
self.addEventListener("install",e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F))));
self.addEventListener("fetch",e=>e.respondWith(fetch(e.request).catch(()=>caches.match(e.request))));
