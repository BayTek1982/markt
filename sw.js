/* Zwischenspeicher: zuerst Internet, ohne Internet die letzte gespeicherte Fassung – auch für die Kursdateien */
const CACHE="markt-v2",DATEN=/^\/BayTek1982\/coin-scanner\/(markt-data\/kurse|main\/data\/(stocks|russell|kennzahlen))\.json$/;
self.addEventListener("install",e=>self.skipWaiting());
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith("markt-v")&&x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{const r=e.request,u=new URL(r.url);if(r.method!=="GET"||r.headers.has("range"))return;
  const daten=u.hostname==="raw.githubusercontent.com"&&DATEN.test(u.pathname);if(u.origin!==location.origin&&!daten)return;
  const key=daten?u.origin+u.pathname:r; /* Kursdateien ohne ?t=… ablegen, sonst sammeln sich alte an */
  e.respondWith(fetch(r).then(a=>{if(a.ok&&a.status===200){const c=a.clone();e.waitUntil(caches.open(CACHE).then(x=>x.put(key,c)).catch(()=>{}))}return a}).catch(()=>caches.match(key).then(a=>a||(r.mode==="navigate"?caches.match("./"):undefined)).then(a=>a||Response.error())))});
