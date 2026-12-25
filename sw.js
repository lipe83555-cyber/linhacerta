/* Linha Certa — necessário para o navegador do celular mostrar a notificação de chegada da página do link. */
'use strict';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const url = new URL((e.notification.data && e.notification.data.url) || './', self.location.href).href;
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(w => { const c = w.find(x => x.url === url); return c ? c.focus() : self.clients.openWindow(url); }));
});
