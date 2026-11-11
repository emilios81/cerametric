// CeraMetric Campo: guarda la app en el celular para usarla sin señal en la excavación.
// AL PUBLICAR UNA VERSIÓN NUEVA, SUBIR V: si no, los celulares siguen con la vieja guardada.
const V="cm-campo-v1.0";
const CORE=["./","index.html","manifest.webmanifest","icono.svg","icono-192.png","icono-512.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
// Primero lo guardado (abre al instante y sin señal); en paralelo se baja la copia nueva
// para la próxima vez. Las tipografías de Google también se guardan; si nunca se bajaron,
// la app usa las del sistema y anda igual.
self.addEventListener("fetch",e=>{
  const r=e.request;if(r.method!=="GET")return;
  const u=new URL(r.url);
  const fonts=u.hostname==="fonts.googleapis.com"||u.hostname==="fonts.gstatic.com";
  if(u.origin!==location.origin&&!fonts)return;
  e.respondWith(caches.match(r,{ignoreSearch:true}).then(hit=>{
    const net=fetch(r).then(res=>{if(res&&(res.ok||res.type==="opaque")){const cp=res.clone();caches.open(V).then(c=>c.put(r,cp))}return res}).catch(()=>hit);
    return hit||net;
  }));
});
