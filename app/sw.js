const CACHE='alm-app-v4';
const ASSETS=['/app/','/app/index.html','/app/manifest.json','/app/icon.svg','/app/icon-maskable.svg','/app/2-data.json'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('message',e=>{if(e.data&&e.data.type==='SKIP_WAITING'){self.skipWaiting()}});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin||!u.pathname.startsWith('/app/'))return;
  const isNav=e.request.mode==='navigate'||((e.request.headers.get('accept')||'').indexOf('text/html')>=0);
  const isData=u.pathname.endsWith('/2-data.json');
  if(isNav||isData){
    e.respondWith(fetch(e.request).then(res=>{const cp=res.clone();caches.open(CACHE).then(c=>c.put(e.request,cp));return res})
      .catch(()=>caches.match(e.request).then(r=>r||caches.match('/app/'))));
    return;
  }
  e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(res=>{const cp=res.clone();caches.open(CACHE).then(c=>c.put(e.request,cp));return res})));
});
