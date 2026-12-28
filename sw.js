const CACHE='worldtv-web-83a3049c7d8095';
const SHELL=['./','./index.html','./hls.js','./manifest.webmanifest','./icon-180.png','./icon-192.png','./icon-512.png'+'','./art-au.jpg','./art-br.jpg','./art-eg.jpg','./art-fr.jpg','./art-gb.jpg','./art-gr.jpg','./art-jp.jpg','./art-mx.jpg','./art-pt.jpg','./art-sg.jpg','./art-us.jpg','./art-za.jpg'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('worldtv-web-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('message',event=>{if(event.data?.type==='worldtv-cache-version')event.ports[0]?.postMessage(CACHE)});
self.addEventListener('fetch',event=>{
 const r=event.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==self.location.origin)return;
 const path=new URL(u.pathname,self.location.origin).href;
 const shell=SHELL.some(x=>new URL(x,self.registration.scope).href===path);
 if(r.mode==='navigate'){event.respondWith(fetch(r).catch(()=>caches.open(CACHE).then(c=>c.match('./index.html'))));return}
 if(!shell)return;
 event.respondWith(caches.open(CACHE).then(c=>c.match(r)).then(v=>v||fetch(r)));
});
