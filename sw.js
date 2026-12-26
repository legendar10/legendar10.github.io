const CACHE = 'legendario-pwa-v1';
self.addEventListener('install', e => { self.skipWaiting(); });
self.addEventListener('activate', e => e.waitUntil((async()=>{for(const k of await caches.keys()) if(k.startsWith('legendario-pwa-') && k!==CACHE) await caches.delete(k); await self.clients.claim();})()));
self.addEventListener('fetch', e => {
 if(e.request.method!=='GET' || new URL(e.request.url).origin!==self.location.origin || e.request.mode!=='navigate') return;
 e.respondWith((async()=>{try{return await fetch(e.request,{cache:'no-store'});}catch{return new Response('<!doctype html><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1"><title>Legendario</title><h1>Legendario</h1><p>Koneksi internet diperlukan untuk membuka database terbaru.</p><button onclick="location.reload()">Coba lagi</button>',{headers:{'Content-Type':'text/html; charset=utf-8'}});}})());
});
