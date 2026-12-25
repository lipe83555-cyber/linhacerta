/* Linha Certa — avisa que a pessoa chegou mesmo com a página do link fechada. O ntfy.sh manda só a mensagem de
   fim da viagem (canal "-fim"), lacrada; a chave ficou guardada neste aparelho quando a pessoa pediu o aviso. */
'use strict';
const NTFY = 'https://ntfy.sh/';
const db = () => new Promise((ok, no) => { const r = indexedDB.open('linhacerta', 1); r.onupgradeneeded = () => r.result.createObjectStore('viagens', { keyPath: 'topic' }); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); });
const run = async (mode, f) => { const d = await db(); try { return await new Promise((ok, no) => { const r = f(d.transaction('viagens', mode).objectStore('viagens')); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); }); } finally { d.close(); } };
const bytes = s => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((s.length + 3) % 4)), c => c.charCodeAt(0));
async function open(box, key) {
  const all = bytes(String(box).slice(4)), k = await crypto.subtle.importKey('raw', bytes(key), { name: 'AES-GCM' }, false, ['decrypt']);
  return JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: all.slice(0, 12) }, k, all.slice(12))));
}
const clk = ms => new Intl.DateTimeFormat('pt-BR', { hour: '2-digit', minute: '2-digit', timeZone: 'America/Sao_Paulo' }).format(new Date(ms));
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('push', e => e.waitUntil((async () => {
  let title = 'A viagem acabou', body = 'Toque para ver.', topic = '', url = './';
  try {
    const m = e.data.json().message; topic = String(m.topic).replace(/-fim$/, '');
    const v = await run('readonly', s => s.get(topic));
    if (v) {
      url = v.url; const x = await open(m.message, v.key), who = x.nm || 'A pessoa';
      if (x.st === 'arrived') { title = who + ' chegou'; body = `Às ${clk(x.t)}${x.to ? ', ' + x.to : ''}.`; }
      else if (x.st === 'cancelled') { title = who + ' cancelou a viagem'; body = `Às ${clk(x.t)}. A viagem acabou.`; }
      else body = `${who} parou de compartilhar às ${clk(x.t)}.`;
    }
  } catch (err) { /* mensagem que não dá para ler: avisa só que acabou */ }
  await self.registration.showNotification(title, { body, tag: topic || 'viagem', icon: 'icone.png', data: { url }, vibrate: [300, 120, 300], lang: 'pt-BR' });
  try { // viagem encerrada: apaga a chave e, se não houver outra, cancela os avisos
    if (topic) await run('readwrite', s => s.delete(topic));
    const sub = (await run('readonly', s => s.count())) ? null : await self.registration.pushManager.getSubscription();
    if (sub) { await fetch(NTFY + 'v1/webpush', { method: 'DELETE', body: JSON.stringify({ endpoint: sub.endpoint }) }); await sub.unsubscribe(); }
  } catch (err) { /* o navegador limpa depois */ }
})()));
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const url = new URL((e.notification.data && e.notification.data.url) || './', self.location.href).href;
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(w => { const c = w.find(x => x.url === url); return c ? c.focus() : self.clients.openWindow(url); }));
});
