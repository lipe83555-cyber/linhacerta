/* Linha ✓ — service worker do site inteiro. Faz duas coisas:
   1) o app (/app) abre rápido e também sem internet: os arquivos dele e as ruas já vistas ficam no aparelho;
   2) a página de uma viagem consegue mostrar a notificação de chegada.
   Quem só abre o link de uma viagem não baixa o app: ele só é guardado quando a página do app pede. */
'use strict';
const APP = 'linha-certa-app-94b9ef93be', MAPA = 'linha-certa-mapa-41836d6d16';
const FILES = [
 "/app/estilo.e1ce65e76d.css",
 "/app/rede.3c74958052.js",
 "/app/lugares.314e02abf9.js",
 "/app/app.d8a2940767.js",
 "/app/maplibre-gl.c3d5cc52aa.js",
 "/app/overpass-400.f835f9c7e1.woff2",
 "/app/overpass-600.34c3c4df94.woff2",
 "/app/overpass-700.6a855eb539.woff2",
 "/app/overpass-800.8f91d294b3.woff2",
 "/app/icone-192.c4500cfe6a.png",
 "/app/icone-aba.6fe30d84b8.png",
 "/manifest.webmanifest"
];
const mine = k => k.startsWith('linha-certa-');
const SOMA = /\.[0-9a-f]{10}\.\w+$/; // o nome leva a soma do conteúdo: mesmo nome, mesmo arquivo

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil((async () => {
  // versão nova: aproveita o que não mudou e apaga o resto. Sem soma no nome (o manifesto) não dá para saber se mudou: esse vem de novo da
  // internet. Copiar pelo nome deixou o ícone amarelo antigo na aba de quem já conhecia o site
  const olds = (await caches.keys()).filter(k => mine(k) && k !== APP && k !== MAPA);
  if (olds.length) {
    const c = await caches.open(APP);
    for (const k of olds) { const o = await caches.open(k); for (const f of FILES) if (SOMA.test(f) && !(await c.match(f))) { const r = await o.match(f); if (r) await c.put(f, r); } }
    await Promise.all(olds.map(k => caches.delete(k)));
  }
  await self.clients.claim();
})()));

// a página do app pede para guardar os arquivos, depois que já abriu
self.addEventListener('message', e => {
  if (e.data !== 'guardar') return;
  e.waitUntil((async () => {
    const c = await caches.open(APP);
    for (const f of FILES) if (!(await c.match(f))) { const r = await fetch(f); if (r.ok) await c.put(f, r); }
    if (!(await c.match('/app'))) { const r = await fetch('/app', { cache: 'no-cache' }); if (r.ok) await c.put('/app', r); }
  })().catch(() => { /* sem internet ou sem espaço: tenta na próxima vez */ }));
});

// a página do app vem da internet; se ela falhar ou demorar, vale a cópia guardada
function home(e) {
  const c = caches.open(APP), old = c.then(x => x.match('/app')), net = fetch(e.request).then(r => ({ r, copy: r.clone() }));
  e.waitUntil(Promise.all([c, old, net]).then(([x, o, n]) => o && n.r.ok ? x.put('/app', n.copy) : null).catch(() => { /* sem internet */ }));
  return old.then(o => !o ? net.then(n => n.r) : Promise.race([net.then(n => n.r.ok ? n.r : o, () => o), new Promise(ok => setTimeout(() => ok(o), 3000))]));
}
// sem internet, as outras páginas do site dão lugar ao app guardado, já na linha que a pessoa queria
async function page(e, path) {
  try { return await fetch(e.request); } catch (x) {
    if (!(await (await caches.open(APP)).match('/app'))) throw x;
    const m = /^\/linha\/(\w+)$/.exec(path); return Response.redirect('/app' + (m ? '#l-' + m[1] : ''), 302);
  }
}
async function keep(e, name) {
  const c = await caches.open(name), hit = await c.match(e.request, { ignoreVary: true });
  if (hit) return hit;
  const r = await fetch(e.request);
  if (r.ok) e.waitUntil(c.put(e.request, r.clone()).catch(() => { /* sem espaço */ }));
  return r;
}
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== self.location.origin) return;
  if (e.request.mode === 'navigate') { if (u.pathname === '/app') e.respondWith(home(e)); else if (/^\/((linhas|terminais)|(linha|terminal)\/[\w-]+)?$/.test(u.pathname)) e.respondWith(page(e, u.pathname)); return; }
  if (u.pathname.startsWith('/mapa/') || /^\/app\/m-[\w-]+\.[0-9a-f]{10}\.gz$/.test(u.pathname)) e.respondWith(keep(e, MAPA)); // ruas para andar a pé e blocos do mapa colorido
  else if (/^\/app\/.+\.(js|css|woff2)$/.test(u.pathname) || FILES.includes(u.pathname)) e.respondWith(keep(e, APP));
});

// toque na notificação de chegada: volta para a página da viagem
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const url = new URL((e.notification.data && e.notification.data.url) || './', self.location.href).href;
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(w => { const c = w.find(x => x.url === url); return c ? c.focus() : self.clients.openWindow(url); }));
});
