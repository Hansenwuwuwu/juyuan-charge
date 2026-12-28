// 清理此站旧预览的离线副本。实时读数不缓存。
self.addEventListener('install',event=>event.waitUntil(self.skipWaiting()))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const id of await caches.keys()){
  if(/^juyuan-[0-9]+$/.test(id))await caches.delete(id)
 }
 await self.clients.claim()
})()))
