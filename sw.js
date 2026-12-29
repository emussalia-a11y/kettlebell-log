// Bump VERSION on every release so phones pick up the new files.
const VERSION='v15',SHELL='shell-'+VERSION,THUMBS='thumbs';
const FILES=['./','index.html','style.css','data.js','library.js','body.js','logic.js','config.js','sync.js','motion.js','supabase.js','app.js','manifest.webmanifest','icon.svg','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(SHELL).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('shell-')&&x!==SHELL).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);if(e.request.method!=='GET')return;
  if(u.origin===location.origin)e.respondWith(caches.open(SHELL).then(c=>c.match(e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)));
  else if(u.hostname==='i.ytimg.com')e.respondWith(caches.open(THUMBS).then(async c=>{const h=await c.match(e.request);if(h)return h;const r=await fetch(e.request);await c.put(e.request,r.clone());const k=await c.keys();if(k.length>200)await Promise.all(k.slice(0,k.length-200).map(x=>c.delete(x)));return r}));
});
