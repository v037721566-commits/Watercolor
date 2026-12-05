const V='water-colors-v2.35';
const CORE=['./','index.html','manifest.json','icon.png','icon-192.png','icon-512.png'];
const IMGS=['general-1','general-2','general-3','granulating','luminous','chromashine','chromapearl','nightfall','pearlsilver','pearlgold','wn-pro-1','wn-pro-2','wn-cotman','umae-a1','umae-a2','umae-a3','umae-a4','umae-b1','umae-b2','umae-c'].map(n=>'img/'+n+'.jpg');
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(V).then(async c=>{await c.addAll(CORE).catch(()=>{});await Promise.allSettled(IMGS.map(u=>c.add(u)))}))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
 const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 if(/\/img\//.test(r.url)){e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(V).then(c=>c.put(r,cp))}return res})));return}
 e.respondWith(fetch(r.url,{cache:'no-cache'}).then(res=>{if(res.ok){const cp=res.clone();caches.open(V).then(c=>c.put(r,cp))}return res})
  .catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||caches.match('index.html'))))});
