const root=self.registration.scope,domain='gift:'+root+':',key=domain+'14.0',home=new URL('index.html',root).href;
const assets=[home,new URL('heart.png',root).href,new URL('app.webmanifest',root).href];
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const c=await caches.open(key);await c.addAll(assets);await self.skipWaiting()
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const k of await caches.keys())if(k.startsWith(domain)&&k!==key)await caches.delete(k);
 await self.clients.claim()
})()));
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);u.search='';u.hash='';
 const addr=u.href===root?home:u.href;
 if(e.request.method!=='GET'||!assets.includes(addr))return;
 e.respondWith((async()=>{
  const c=await caches.open(key);
  try{
   const r=await fetch(e.request);
   if(r.ok){await c.put(addr,r.clone());return r}
   return await c.match(addr)||r
  }catch{return await c.match(addr)||Response.error()}
 })())
});
