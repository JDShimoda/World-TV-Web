const CACHE='worldtv-web-2f07e08b22554a';
const SHELL=['./','./index.html','./hls.js','./manifest.webmanifest','./icon-180.png','./icon-192.png','./icon-512.png'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL))));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('worldtv-web-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{
 const r=event.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==self.location.origin)return;
 const path=new URL(u.pathname,self.location.origin).href;
 const shell=SHELL.some(x=>new URL(x,self.registration.scope).href===path);
 if(r.mode==='navigate'){event.respondWith(fetch(r).catch(()=>caches.match('./index.html')));return}
 if(!shell)return;
 event.respondWith(caches.match(r).then(v=>v||fetch(r)));
});
