const CACHE='pladanjart-v1-2-1';
const ASSETS=["./", "./index.html", "./manifest.json", "./css/main.css", "./css/components.css", "./css/mobile.css", "./css/print.css", "./assets/icon-192.png", "./assets/icon-512.png", "./js/app.js", "./js/core/config.js", "./js/core/db.js", "./js/core/events.js", "./js/services/analytics-service.js", "./js/services/backup-service.js", "./js/services/customer-service.js", "./js/services/image-service.js", "./js/services/marketing-service.js", "./js/services/meta-import-service.js", "./js/services/order-service.js", "./js/services/seed-service.js", "./js/services/sender-service.js", "./js/services/settings-service.js", "./js/services/shipment-service.js", "./js/services/tracking-service.js", "./js/utils/csv.js", "./js/utils/date.js", "./js/utils/dom.js", "./js/utils/id.js", "./js/utils/money.js", "./js/views/analytics.js", "./js/views/backup.js", "./js/views/calendar.js", "./js/views/common.js", "./js/views/dashboard.js", "./js/views/marketing.js", "./js/views/more.js", "./js/views/order-detail.js", "./js/views/order-form.js", "./js/views/orders.js", "./js/views/queue.js", "./js/views/senders.js", "./js/views/settings.js", "./js/views/shipping-modal.js"];

self.addEventListener('install',event=>{
  self.skipWaiting();
  event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(ASSETS)));
});
self.addEventListener('activate',event=>{
  event.waitUntil(Promise.all([
    self.clients.claim(),
    caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('pladanjart-')&&k!==CACHE).map(k=>caches.delete(k))))
  ]));
});
self.addEventListener('fetch',event=>{
  if(event.request.method!=='GET') return;
  const url=new URL(event.request.url);
  if(url.origin!==location.origin) return;
  if(event.request.mode==='navigate'){
    event.respondWith(fetch(event.request).catch(()=>caches.match('./index.html')));
    return;
  }
  event.respondWith(caches.match(event.request,{ignoreSearch:true}).then(cached=>cached||fetch(event.request).then(response=>{
    if(response.ok){const copy=response.clone();caches.open(CACHE).then(cache=>cache.put(event.request,copy));}
    return response;
  })));
});
