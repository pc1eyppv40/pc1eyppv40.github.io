const C='pc-gh1';
const CORE=["./","index.html","manifest.webmanifest","cairo.css","SLXVc1nY6HkvangtZmpQdkhzfH5lkSscQyyS8p4_RHH1.woff2","SLXVc1nY6HkvangtZmpQdkhzfH5lkSscRiyS8p4_RA.woff2","SLXVc1nY6HkvangtZmpQdkhzfH5lkSscSCyS8p4_RHH1.woff2","icon-180.png","icon-192.png","icon-512.png"];
const HEAVY=["jspdf.umd.min.js","xlsx.full.min.js","pdf.min.mjs","pdf.worker.min.mjs","jbig2.wasm","openjpeg.wasm","qcms_bg.wasm"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>Promise.allSettled(CORE.map(u=>c.add(u)))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('message',e=>{if(e.data==='warm')e.waitUntil(caches.open(C).then(async c=>{for(const u of HEAVY){try{if(!(await c.match(u)))await c.add(u)}catch(_){}}}))});
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET'||new URL(q.url).origin!==location.origin)return;
e.respondWith(caches.match(q,{ignoreSearch:true}).then(r=>r||fetch(q).then(n=>{if(n&&n.ok){const cp=n.clone();caches.open(C).then(c=>c.put(q,cp))}return n})))});
