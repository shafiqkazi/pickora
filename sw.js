/* Pickora অফলাইন সাপোর্ট */
const CACHE='pickora-v2';
const LOCAL=['./','index.html','manifest.json','icon-192.png','icon-512.png'];
const LIBS=[
  'https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js',
  'https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js',
  'https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js',
  'https://www.gstatic.com/firebasejs/10.12.2/firebase-auth-compat.js',
  'https://www.gstatic.com/firebasejs/10.12.2/firebase-database-compat.js'
];
self.addEventListener('install',e=>{
  e.waitUntil(caches.open(CACHE).then(async c=>{
    await c.addAll(LOCAL);
    await Promise.allSettled(LIBS.map(async u=>c.put(u,await fetch(u,{mode:'no-cors'}))));
  }).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',e=>{
  e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('pickora-')&&x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim()));
});
self.addEventListener('fetch',e=>{
  const req=e.request, url=new URL(req.url);
  if(req.method!=='GET')return;
  const keep=res=>{if(res.ok||res.type==='opaque'){const copy=res.clone();caches.open(CACHE).then(c=>c.put(req,copy))}return res};
  if(url.origin===location.origin){
    /* নিজের ফাইল: আগে ইন্টারনেট, না পেলে সেভ করা কপি */
    e.respondWith(fetch(req).then(keep).catch(()=>caches.match(req,{ignoreSearch:true})));
  }else if(LIBS.includes(req.url)||/^fonts\.(googleapis|gstatic)\.com$/.test(url.hostname)){
    e.respondWith(caches.match(req).then(hit=>hit||fetch(req).then(keep)));
  }
});
