// Abgelöst durch den RD Hub: entfernt die alte gespeicherte App (jp-kalk-v10 und älter) und meldet sich ab.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    for (const key of await caches.keys()) if (key.startsWith('jp-kalk')) await caches.delete(key);
    await self.registration.unregister();
    for (const client of await self.clients.matchAll({ type: 'window', includeUncontrolled: true })) {
      if (new URL(client.url).pathname.startsWith('/jp-kalkulator/')) client.navigate(client.url).catch(() => {});
    }
  })());
});
