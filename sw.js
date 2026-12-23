/* Ancienne adresse : l'ancien mode hors ligne s'efface, pour que la page relais s'affiche. Seulement les copies de ce jeu. */
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('xs:fleurs-de-resistance:')).map(n=>caches.delete(n)))).then(()=>self.registration.unregister())));
