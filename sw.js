/* Optional offline shell for GitHub Pages. Never caches receiving transactions or uploads. */
const KEY='ecoshop-sgrs-002-file-shell-v3';
const shell=()=>new URL('index.html',self.registration.scope).href;
self.addEventListener('install',event=>event.waitUntil(caches.open(KEY).then(cache=>cache.add(shell())).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('ecoshop-sgrs-002-file-shell-')&&k!==KEY).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{
 const r=event.request,u=new URL(r.url),scope=new URL(self.registration.scope);
 if(r.method!=='GET'||r.mode!=='navigate'||u.origin!==scope.origin||!(u.pathname===scope.pathname||u.pathname===new URL(shell()).pathname))return;
 event.respondWith((async()=>{try{const response=await fetch(r);if(response.ok){let cache=await caches.open(KEY);await cache.put(shell(),response.clone())}return response}catch(e){return await caches.match(shell())||new Response('Open the application online once to prepare offline access.',{status:503,headers:{'Content-Type':'text/plain'}})}})());
});
