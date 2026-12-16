const C='hibi-v8',F=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png']
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)));self.skipWaiting()})
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())))
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return
 const nav=e.request.mode==='navigate'||e.request.url.endsWith('/index.html')||e.request.url.endsWith('/hibi/')
 e.respondWith(fetch(e.request,nav?{cache:'no-cache'}:undefined).then(r=>{const c=r.clone();caches.open(C).then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))
})
self.addEventListener('push',e=>{
 let d={title:'Schedule by moni',body:'新しい自動提案が届きました'}
 try{if(e.data)d={...d,...e.data.json()}}catch{try{if(e.data)d.body=e.data.text()}catch{}}
 e.waitUntil(self.registration.showNotification(d.title,{body:d.body,icon:'icon-192.png',badge:'icon-192.png',lang:'ja',tag:'hibi-auto'}))
})
self.addEventListener('notificationclick',e=>{
 e.notification.close()
 e.waitUntil((async()=>{
  const list=await self.clients.matchAll({type:'window',includeUncontrolled:true})
  for(const c of list){
   if(c.url.startsWith(self.registration.scope)){try{await c.focus();c.postMessage({type:'hibi-refresh'});return}catch{}}
  }
  await self.clients.openWindow(self.registration.scope)
 })())
})
