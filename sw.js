// Sayfa ve veri önce internetten alınır (güncel sürüm için); internet yoksa önbellekten verilir.
// Ses paketleri ve resimler önce önbellekten verilir.
const C='tmc-v27';
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(['./','index.html','data.js','data-en.js','kokek.js','alistirma.js','okuma.js','logic.js','img/logo.png','img/ogretmen-2.jpg','fonts/plex-latin.woff2','fonts/plex-latin-ext.woff2','fonts/plex-cyrillic.woff2','fonts/plex-cyrillic-ext.woff2','fonts/sofia-latin.woff2','fonts/sofia-latin-ext.woff2','fonts/sofia-cyrillic.woff2','fonts/sofia-cyrillic-ext.woff2']).catch(()=>{})));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const u=new URL(e.request.url);
  if(u.origin!==location.origin)return;
  const sabit=/\/(paket|img|fonts)\//.test(u.pathname);
  const kaydet=res=>{if(res.ok){const cp=res.clone();caches.open(C).then(c=>c.put(e.request,cp))}return res};
  e.respondWith(sabit
    ? caches.match(e.request).then(r=>r||fetch(e.request).then(kaydet))
    : fetch(e.request).then(kaydet).catch(()=>caches.match(e.request)));
});
