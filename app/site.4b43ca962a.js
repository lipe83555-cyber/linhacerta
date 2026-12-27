/* Linha Certa — dias, feriados e tabela de horários: diz se uma linha está rodando agora e quando ela volta.
   Usado pelo app (net.js, app.js) e pelas páginas do site (site/paginas). Não acessa a internet. */
(function (root) {
'use strict';
// ---------- dias e horários ----------
function easter(y) { const a = y % 19, b = Math.floor(y / 100), c = y % 100, d = b >> 2, e = b % 4, f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30, i = c >> 2, k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451), n = h + l - 7 * m + 114; return [Math.floor(n / 31), n % 31 + 1]; }
const FIX = { '1-1': 'Confraternização Universal', '4-21': 'Tiradentes', '5-1': 'Dia do Trabalho', '5-24': 'Nossa Senhora Auxiliadora', '9-7': 'Independência', '10-12': 'Nossa Senhora Aparecida', '10-24': 'Aniversário de Goiânia', '11-2': 'Finados', '11-15': 'Proclamação da República', '11-20': 'Consciência Negra', '12-25': 'Natal' };
function holiday(y, m, d) {
  const f = FIX[m + '-' + d];
  if (f) return f;
  const [em, ed] = easter(y), t = Date.UTC(y, m - 1, d), e = Date.UTC(y, em - 1, ed), k = Math.round((t - e) / 864e5);
  return k === -2 ? 'Sexta-feira Santa' : k === 60 ? 'Corpus Christi' : '';
}
// relógio de Goiânia (UTC-3, sem horário de verão). De madrugada ainda vale o dia de serviço anterior
function clock(ms) {
  let t = new Date((ms == null ? Date.now() : ms) - 3 * 36e5), min = t.getUTCHours() * 60 + t.getUTCMinutes();
  if (min < 180) { t = new Date(t - 864e5); min += 1440; }
  const y = t.getUTCFullYear(), m = t.getUTCMonth() + 1, d = t.getUTCDate(), w = t.getUTCDay(), hol = holiday(y, m, d);
  return { min, k: hol || w === 0 ? 'd' : w === 6 ? 's' : 'u', hol, w, y, m, d };
}
// situação da linha agora, pela tabela publicada: off (não circula hoje), antes, rodando, pausa (sem saídas neste período), depois, sem (sem tabela)
function status(L, c) {
  c = c || clock();
  const f = L.f, h = { k: c.k, hol: c.hol };
  if (f && f.n) { // linhas da madrugada, todos os dias
    const m = c.min % 1440, x = { a: f.n[0], z: f.n[1], b: [[f.n[0], f.n[1], f.n[2], f.n[2]]] };
    return Object.assign(h, { a: x.a, z: x.z, x, b: m >= x.a && m <= x.z + 15 ? x.b[0] : null, st: m >= x.a && m <= x.z + 15 ? 'rodando' : 'antes' });
  }
  const x = f && f[c.k];
  if (x === 0) return Object.assign(h, { st: 'off' });
  if (!x || (x.a == null && !x.b.length)) return Object.assign(h, { st: 'sem' });
  const a = x.a != null ? x.a : x.b[0][0], end = x.z != null ? x.z : x.b.length ? x.b[x.b.length - 1][1] : null;
  const o = Object.assign(h, { a, z: x.z, b: null, x });
  if (c.min < a) { o.st = 'antes'; return o; }
  if (end != null && c.min > end) { o.st = 'depois'; return o; }
  o.st = 'rodando';
  o.b = x.b.find(b => c.min >= b[0] && c.min < b[1]) || (x.b.length && c.min < x.b[0][0] ? x.b[0] : null);
  if (!o.b) { const nx = x.b.find(b => b[0] > c.min); if (nx) { o.st = 'pausa'; o.nx = nx[0]; } }
  return o;
}
// véspera de Natal e de Ano-Novo: a RMTC roda com programação especial, que ela não publica por linha
const special = c => { c = c || clock(); return c.m === 12 && c.d === 24 ? 'véspera de Natal' : c.m === 12 && c.d === 31 ? 'véspera de Ano-Novo' : ''; };
const hhmm = m => String(Math.floor(m / 60) % 24).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0');

// ---------- em palavras ----------
const TIPO = { e: 'Eixo', a: 'Alimentadora', x: 'Expressa', h: 'Eixo Anhanguera', b: 'BRT Norte-Sul', n: '24 horas' };
const FLAG = { autodromo: 'Linha especial, só em dias de evento no autódromo', carnaval: 'Linha especial de Carnaval', cemiterio: 'Só circula no Dia de Finados', evento: 'Linha direta, só em datas de evento' };
const DIA = { u: 'dia útil', s: 'sábado', d: 'domingo e feriado' }, WD = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'];
const every = b => !b[3] ? 'em horários de pico' : b[2] === b[3] ? `a cada ${b[2]} min` : `a cada ${b[2]} a ${b[3]} min`;
// depois da meia-noite ainda vale a tabela da véspera: o dia seguinte dela já é hoje
const late = () => clock().min >= 1440;
// a próxima vez que a linha começa a rodar: { day: 'hoje', at: minuto da primeira saída, nx: 1 se é só um intervalo do dia }
function firstRun(L0) {
  if (L0.flag) return null;
  const c0 = clock(), s0 = status(L0, c0), z = late() ? 1 : 0;
  if (L0.f && L0.f.n) return { day: 'de madrugada', at: L0.f.n[0], k: s0.k };
  if (s0.st === 'antes') return { day: 'hoje', at: s0.a, k: s0.k };
  if (s0.st === 'pausa') return { day: 'hoje', at: s0.nx, nx: 1, k: s0.k };
  for (let i = 1; i < 8; i++) { const c = clock(Date.now() + i * 864e5); c.min = 720; const s = status(L0, c); if (s.st !== 'off' && s.st !== 'sem') return { day: i === z ? 'hoje' : i === 1 + z ? 'amanhã' : WD[c.w], at: s.a, k: s.k }; }
  return null;
}
const firstTxt = L0 => { const r = firstRun(L0); return r ? `O ${r.nx ? 'próximo' : 'primeiro'} ônibus sai ${r.day}${r.at != null ? ', às ' + hhmm(r.at) : ''}.` : ''; };
const back1 = L0 => { const r = firstRun(L0); return r && r.at != null ? `, volta ${r.day} às ${hhmm(r.at)}` : ''; };
const shut = s => s.st === 'off' || s.st === 'depois';
const between = x => x.b.map(b => `das ${hhmm(b[0])} às ${hhmm(b[1])}`).join(' e ');
// frase curta da situação pela tabela
function brief(L0, s) {
  s = s || status(L0);
  return s.st === 'off' ? (L0.flag && FLAG[L0.flag]) || (late() ? 'Não circula agora' : 'Não circula hoje') + back1(L0) : s.st === 'depois' ? 'Já encerrou' + back1(L0) : s.st === 'antes' ? 'Começa às ' + hhmm(s.a) : s.st === 'pausa' ? 'Sem saídas agora, volta às ' + hhmm(s.nx) : s.st === 'sem' ? FLAG[L0.flag] || (L0.f ? 'Sem horário publicado para ' + DIA[s.k] : TIPO[L0.ty] + ', sem tabela publicada') : s.x.p ? 'Só no pico, ' + between(s.x) : s.b ? 'Passa ' + every(s.b) : 'Poucos horários hoje';
}

const LCH = { clock, holiday, status, special, hhmm, TIPO, FLAG, DIA, WD, every, late, firstRun, firstTxt, back1, shut, between, brief };
if (typeof module !== 'undefined' && module.exports) module.exports = LCH; else root.LCH = LCH;
})(typeof window !== 'undefined' ? window : globalThis);

;
/* Linha Certa — páginas de dentro do site: a situação das linhas agora, o filtro da lista e a página de cada linha.
   O app em si (mapa, previsão, guia) fica em /app. Os horários vêm de horario.js, o mesmo do app. */
(() => {
'use strict';
const H = window.LCH, $ = (s, r) => (r || document).querySelector(s), $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
const PLAIN = { á: 'a', à: 'a', â: 'a', ã: 'a', ä: 'a', é: 'e', ê: 'e', è: 'e', í: 'i', î: 'i', ó: 'o', ô: 'o', õ: 'o', ö: 'o', ú: 'u', ü: 'u', ç: 'c', ñ: 'n' };
const nrm = s => String(s || '').toLowerCase().replace(/[áàâãäéêèíîóôõöúüçñ]/g, c => PLAIN[c]).replace(/[^a-z0-9]+/g, ' ').replace(/([a-z])(\d)/g, '$1 $2').replace(/(\d)([a-z])/g, '$1 $2').trim();
const LL = (window.LCL ? window.LCL.L : []).map(([n, name, ty, flag, f]) => ({ n, name, ty, flag, f: f || null }));
const byN = new Map(LL.map(L => [L.n, L]));

// ---------- situação agora ----------
const lit = s => s.st === 'rodando';
const cap = s => s[0].toUpperCase() + s.slice(1);
function agora() {
  const c = H.clock(); for (const L of LL) L.s = H.status(L, c);
  $$('[data-l]').forEach(e => { const L = byN.get(e.dataset.l); if (!L) return; e.textContent = lit(L.s) ? 'Rodando agora' + (L.s.b ? ', ' + H.every(L.s.b) : '') : cap(H.brief(L, L.s)); e.classList.toggle('ok', lit(L.s)); });
}
if (LL.length) { agora(); setInterval(() => { if (!document.hidden) agora(); }, 30000); document.addEventListener('visibilitychange', () => { if (!document.hidden) agora(); }); }

// ---------- lista de linhas ----------
const Q = $('#f');
if (Q) {
  const A = $$('#lista li'), B = $$('#tipos button'); let t = '';
  const run = () => { const w = nrm(Q.value).split(' ').filter(Boolean); let n = 0; for (const e of A) { const b = ' ' + e.dataset.b.replace(/\bt\b/g, 't terminal').replace(/\bjd\b/g, 'jd jardim').replace(/\bpca\b/g, 'pca praca'), ok = (!t || e.dataset.t === t) && w.every(x => b.includes(' ' + x)); e.hidden = !ok; if (ok) n++; } $('#vazio').hidden = n > 0; };
  Q.addEventListener('input', run);
  B.forEach(b => b.addEventListener('click', () => { t = b.dataset.t; B.forEach(x => x.setAttribute('aria-pressed', String(x === b))); run(); }));
}

// ---------- página de uma linha ----------
const J = $('#linha');
if (J) {
  const L = JSON.parse(J.textContent), e = $('#estado'), e2 = $('#estado2'); L.f = L.f || null;
  const run = () => {
    const s = H.status(L), on = lit(s), sp = H.special();
    if (!L.f) return; // sem tabela publicada: fica o texto da página
    e.className = 'estado ' + (on ? 'ok' : H.shut(s) ? 'bad' : 'mut');
    e.textContent = on ? 'Rodando agora' + (s.b ? ', ' + H.every(s.b) : '') : cap(H.brief(L, s));
    if (s.hol && e2.dataset.t == null) { e2.dataset.t = e2.textContent; e2.textContent = `Hoje é feriado (${s.hol}): vale a tabela de domingo. ` + e2.dataset.t; } else if (sp && e2.dataset.t == null) { e2.dataset.t = e2.textContent; e2.textContent = `Hoje é ${sp}: a RMTC pode rodar com horário reduzido. ` + e2.dataset.t; }
    for (const e of $$('[data-dia]')) { const h = e.dataset.dia === s.k, t = $('h3', e); e.classList.toggle('hoje', h); if (h && !$('em', t)) t.insertAdjacentHTML('beforeend', '<em>hoje</em>'); else if (!h && $('em', t)) $('em', t).remove(); }
  };
  run(); setInterval(run, 30000);
  if (matchMedia('(max-width:759px)').matches) $$('.sentidos details').forEach(d => { d.open = false; }); // no celular a lista de pontos abre com um toque
  const m = $('#mandar');
  if (navigator.share || navigator.clipboard) { m.hidden = false; m.addEventListener('click', () => { const u = location.origin + location.pathname; if (navigator.share) navigator.share({ title: 'Linha ' + L.n, text: `Linha ${L.n}, ${L.name}: horários e pontos`, url: u }).catch(() => { /* fechou */ }); else navigator.clipboard.writeText(u).then(() => { m.textContent = 'Endereço copiado'; }); }); }
}
})();
