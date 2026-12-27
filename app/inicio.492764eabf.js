/* Linha Certa — página inicial: as linhas desenhadas no chão, o letreiro do ônibus e o campo do número.
   O mapa e o letreiro são dois <canvas>, em volta da imagem do ônibus; o resto da página é só marcação (corpo.js).
   Os dados (window.LCCHAO) saem de chao.js. O app em si (mapa, previsão, guia) fica em /app. */
(() => {
'use strict';
const FILES = ["rede.3c74958052.js", "app.71b6315e01.js", "estilo.e1ce65e76d.css", "lugares.e177b6e684.js"]; // arquivos do app para adiantar: tools/build_site.py põe os nomes
// link de viagem no formato antigo (até o app 1.4) aponta para a raiz do site
if (/^#lc[a-z2-7]{24}\./.test(location.hash)) location.replace('/viagem' + location.hash);

const $ = s => document.querySelector(s), $$ = s => Array.from(document.querySelectorAll(s));
const cena = $('[data-cena]'), chao = $('[data-chao]'), led = $('[data-led]'), campo = $('#numero'), form = $('[data-form]');
const foto = { v: $('[data-f=v]'), a: $('[data-f=a]'), c: $('[data-f=c]') }; // verde, azul e cinza, no mesmo lugar e no mesmo tamanho
const calmo = matchMedia('(prefers-reduced-motion:reduce)'), D = window.LCCHAO || { linhas: [], letras: {} };
// chave igual para "4", "004", "ns1" e "NS1"
const chave = s => String(s || '').toUpperCase().replace(/[^A-Z0-9]/g, '').replace(/^0+(?=\d)/, '');
const porN = new Map(D.linhas.map(l => [chave(l[0]), l]));

// ---------- a cena ----------
// Do chão (metros a partir da frente do ônibus, x para a frente) para a imagem (0 a 1). Medido no render: tools/onibus
const H = [-.0772228, .0654051, .3285431, -.0182429, -.0105326, .7861025, -.0591916, -.0341743];
// O visor do letreiro na imagem, da esquerda para a direita: x e y da borda de cima, x e y da borda de baixo
const VISOR = [[.28043, .34983, .2779, .37307], [.28527, .34994, .28274, .37325], [.29016, .35006, .28764, .37343], [.29512, .35017, .29259, .37361], [.30013, .35028, .29761, .37378], [.3052, .35039, .30269, .37395], [.31034, .3505, .30783, .37413], [.31553, .35061, .31302, .3743], [.32078, .35072, .31828, .37447], [.32609, .35083, .32359, .37464], [.33146, .35094, .32897, .3748], [.33689, .35104, .3344, .37497], [.34238, .35115, .33989, .37514], [.34793, .35125, .34544, .3753], [.35353, .35136, .35106, .37546], [.3592, .35146, .35672, .37562], [.36492, .35156, .36245, .37578], [.3707, .35166, .36824, .37594], [.37654, .35176, .37408, .37609], [.38244, .35186, .37999, .37625], [.3884, .35196, .38595, .3764], [.39441, .35206, .39196, .37655], [.40048, .35215, .39804, .3767], [.40661, .35225, .40417, .37685], [.41279, .35234, .41036, .37699]];
const PERTO = .16, LONGE = 10; // além disso o chão já sumiu no horizonte
let cor = 'v', quer = 'v', atual = null, antes = null, mistura = 1, texto = '', acende = 1, pos = null, quadro = 0, nitidez = 2;

// trajeto de uma linha, em metros
function cru(l) { const p = [], d = l[11]; let x = 0, y = 0; for (let i = 0; i < d.length; i += 2) { x += d[i]; y += d[i + 1]; p.push([x, y]); } return p; }
// todas as linhas num vetor só: x1, y1, x2, y2 de cada trecho
const rede = (() => { const o = []; for (const l of D.linhas) { const p = cru(l); for (let i = 1; i < p.length; i++) o.push(p[i - 1][0], p[i - 1][1], p[i][0], p[i][1]); } return Float32Array.from(o); })();

// A faixa laranja é larga: volta de terminal e retorno de bairro passariam por cima dela mesma. Isto tira as voltinhas,
// os bicos e arredonda as curvas. Vale só para o desenho; as paradas são encostadas no eixo da faixa depois.
function enxuga(P, tol) { // Douglas-Peucker
  const fica = new Uint8Array(P.length), pilha = [[0, P.length - 1]]; fica[0] = fica[P.length - 1] = 1;
  while (pilha.length) {
    const [a, b] = pilha.pop(), vx = P[b][0] - P[a][0], vy = P[b][1] - P[a][1], n = Math.hypot(vx, vy); let m = tol, k = -1;
    for (let i = a + 1; i < b; i++) { const wx = P[i][0] - P[a][0], wy = P[i][1] - P[a][1], d = n > 1 ? Math.abs(vx * wy - vy * wx) / n : Math.hypot(wx, wy); if (d > m) { m = d; k = i; } }
    if (k > 0) { fica[k] = 1; pilha.push([a, k], [k, b]); }
  }
  return P.filter((_, i) => fica[i]);
}
const somas = P => { const S = [0]; for (let i = 1; i < P.length; i++) S.push(S[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1])); return S; };
function semVolta(P) {
  const S = somas(P), r = []; let i = 0;
  while (i < P.length) { r.push(P[i]); let j = i + 2, k = -1; while (j < P.length && S[j] - S[i] < 420) { const d = Math.hypot(P[j][0] - P[i][0], P[j][1] - P[i][1]); if (d < 52 && S[j] - S[i] > 2.4 * d + 30) k = j; j++; } i = k > 0 ? k : i + 1; }
  if (r[r.length - 1] !== P[P.length - 1]) r.push(P[P.length - 1]);
  return r;
}
function semBico(P) {
  for (let volta = 0; volta < 4; volta++) for (let i = 1; i < P.length - 1; i++) { const a = P[i - 1], b = P[i], c = P[i + 1], u = [b[0] - a[0], b[1] - a[1]], v = [c[0] - b[0], c[1] - b[1]], m = Math.hypot(u[0], u[1]), n = Math.hypot(v[0], v[1]), cs = (u[0] * v[0] + u[1] * v[1]) / (m * n || 1); if ((cs < -.2 && Math.min(m, n) < 120) || Math.min(m, n) < 14) { P.splice(i, 1); i--; } }
  return P;
}
function faixa(l) {
  if (l.eixo) return;
  const p = cru(l); let q = semBico(enxuga(semVolta(p), 11));
  for (let k = 0; k < 2; k++) { const r = [q[0]]; for (let i = 0; i < q.length - 1; i++) { const a = q[i], b = q[i + 1]; r.push([a[0] * .75 + b[0] * .25, a[1] * .75 + b[1] * .25], [a[0] * .25 + b[0] * .75, a[1] * .25 + b[1] * .75]); } r.push(q[q.length - 1]); q = r; }
  const S = somas(p), fim = S[S.length - 1] || 1, esc = Math.min(1, fim / (l[12].reduce((a, b) => a + b, 0) || 1)); let i = 0, ac = 0;
  l.eixo = q;
  l.paradas = l[12].map(v => {
    ac += v; const s = Math.min(fim, ac * esc); while (i < S.length - 2 && S[i + 1] < s) i++;
    const f = (s - S[i]) / ((S[i + 1] - S[i]) || 1), x = p[i][0] + (p[i + 1][0] - p[i][0]) * f, y = p[i][1] + (p[i + 1][1] - p[i][1]) * f; let m = 1e9, r = [x, y];
    for (let j = 1; j < q.length; j++) { const a = q[j - 1], b = q[j], vx = b[0] - a[0], vy = b[1] - a[1], n = vx * vx + vy * vy || 1, g = Math.max(0, Math.min(1, ((x - a[0]) * vx + (y - a[1]) * vy) / n)), x0 = a[0] + vx * g, y0 = a[1] + vy * g, d = (x - x0) ** 2 + (y - y0) ** 2; if (d < m) { m = d; r = [x0, y0]; } }
    return r;
  });
}

function tela(c) {
  const w = c.offsetWidth, h = c.offsetHeight, k = Math.min(window.devicePixelRatio || 1, nitidez), W = Math.round(w * k), A = Math.round(h * k), x = c.getContext('2d');
  if (c.width !== W || c.height !== A) { c.width = W; c.height = A; }
  x.setTransform(k, 0, 0, k, 0, 0); x.clearRect(0, 0, w, h);
  return { x, w, h, r: c.getBoundingClientRect() };
}
// a imagem do ônibus dentro da cena: canto, largura e altura
function onde(t) { const f = foto.v.getBoundingClientRect(); return { ox: f.left - t.r.left, oy: f.top - t.r.top, W: f.width, A: f.height }; }

function pinta() {
  if (!pos) return;
  const t = tela(chao), { ox, oy, W, A } = onde(t), x = t.x; if (!W) return;
  const k = pos.k / 100, co = Math.cos(pos.a) * k, si = Math.sin(pos.a) * k, larg = Math.max(1, t.w / W), px = pos.x, py = pos.y;
  const [h0, h1, h2, h3, h4, h5, h6, h7] = H, X0 = -40, X1 = t.w + 40, Y0 = -40, Y1 = t.h + 40;
  const ponto = (X, Y, novo) => { const d = h6 * X + h7 * Y + 1, u = ox + W * (h0 * X + h1 * Y + h2) / d, v = oy + A * (h3 * X + h4 * Y + h5) / d; if (novo) x.moveTo(u, v); else x.lineTo(u, v); };
  // um trecho da linha com largura de verdade no chão, já em perspectiva. A largura é l0 + l1 x a distância
  // (sem closePath: preencher já fecha cada forma, e no Chrome ele refaz a conta do desenho inteiro a cada chamada)
  function trecho(ax, ay, bx, by, l0, l1) {
    let d1 = h6 * ax + h7 * ay + 1, d2 = h6 * bx + h7 * by + 1;
    if ((d1 < PERTO && d2 < PERTO) || (d1 > LONGE && d2 > LONGE)) return;
    if (d1 < PERTO) { const q = (PERTO - d1) / (d2 - d1); ax += (bx - ax) * q; ay += (by - ay) * q; d1 = PERTO; } else if (d2 < PERTO) { const q = (PERTO - d2) / (d1 - d2); bx += (ax - bx) * q; by += (ay - by) * q; d2 = PERTO; }
    const u1 = ox + W * (h0 * ax + h1 * ay + h2) / d1, v1 = oy + A * (h3 * ax + h4 * ay + h5) / d1, u2 = ox + W * (h0 * bx + h1 * by + h2) / d2, v2 = oy + A * (h3 * bx + h4 * by + h5) / d2;
    const g1 = (l0 + l1 * d1) * W * .09 / d1, g2 = (l0 + l1 * d2) * W * .09 / d2; // folga para a largura
    if ((u1 < X0 - g1 && u2 < X0 - g2) || (u1 > X1 + g1 && u2 > X1 + g2) || (v1 < Y0 - g1 && v2 < Y0 - g2) || (v1 > Y1 + g1 && v2 > Y1 + g2)) return;
    const vx = bx - ax, vy = by - ay, n = Math.hypot(vx, vy); if (n < 1e-4) return;
    const nx = -vy / n / 2, ny = vx / n / 2, m1 = l0 + l1 * d1, m2 = l0 + l1 * d2;
    ponto(ax + nx * m1, ay + ny * m1, 1); ponto(bx + nx * m2, by + ny * m2); ponto(bx - nx * m2, by - ny * m2); ponto(ax - nx * m1, ay - ny * m1);
  }
  // roda no mesmo sentido dos trechos: somadas num desenho só, as partes não abrem buraco uma na outra
  function disco(X, Y, r) { const d = h6 * X + h7 * Y + 1; if (d < PERTO * 1.4 || d > LONGE) return; const u = ox + W * (h0 * X + h1 * Y + h2) / d, v = oy + A * (h3 * X + h4 * Y + h5) / d, m = 40 + r * W * .13 / d; if (u < -m || u > t.w + m || v < -m || v > t.h + m) return; const n = 26; for (let i = 0; i < n; i++) { const g = -i / n * 6.283185; ponto(X + Math.cos(g) * r, Y + Math.sin(g) * r, !i); } }

  x.fillStyle = '#b3c0d4'; x.beginPath();
  const R = rede, e = .024 * larg;
  for (let i = 0; i < R.length; i += 4) { const a = R[i] - px, b = R[i + 1] - py, c = R[i + 2] - px, d = R[i + 3] - py; trecho(a * co + b * si, b * co - a * si, c * co + d * si, d * co - c * si, e, e); }
  x.fill();
  function sua(l, op) {
    if (!l || op <= 0) return;
    const piso = q => { const a = q[0] - px, b = q[1] - py; return [a * co + b * si, b * co - a * si]; }, P = l.eixo.map(piso); x.globalAlpha = op;
    for (const [lg, c] of [[2.05, '#ffffff'], [1.5, '#cf4908']]) { x.fillStyle = c; x.beginPath(); P.forEach((q, i) => { if (i) trecho(P[i - 1][0], P[i - 1][1], q[0], q[1], lg, 0); disco(q[0], q[1], lg / 2); }); x.fill(); }
    x.fillStyle = '#ffffff'; x.beginPath(); for (const s of l.paradas) { const q = piso(s); disco(q[0], q[1], .3); } x.fill(); x.globalAlpha = 1;
  }
  sua(antes, 1 - mistura); sua(atual, mistura);
  // o chão some no horizonte e no pé da cena
  const cel = t.w < 820, y0 = oy + A * .335, g = x.createLinearGradient(0, y0, 0, t.h), z = v => Math.max(0, Math.min(1, (v - y0) / (t.h - y0)));
  g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(z(oy + A * (cel ? .42 : .47)), 'rgba(0,0,0,.62)'); g.addColorStop(z(oy + A * (cel ? .5 : .6)), 'rgba(0,0,0,1)'); g.addColorStop(z(t.h - (cel ? 18 : 40)), 'rgba(0,0,0,1)'); g.addColorStop(1, 'rgba(0,0,0,0)');
  x.globalCompositeOperation = 'destination-in'; x.fillStyle = g; x.fillRect(0, 0, t.w, t.h); x.globalCompositeOperation = 'source-over';
  letreiro();
}

function letreiro() {
  const t = tela(led), { ox, oy, W, A } = onde(t), x = t.x, f = foto[cor]; if (!W || !texto || !f.complete || !f.naturalWidth) return; // sem ônibus, sem letreiro
  const L = Array.from(texto, c => D.letras[c] || D.letras[' ']), w = L.reduce((n, g) => n + g[0] + 2, -2);
  const COL = Math.max(188, w + 8), n = VISOR.length - 1; let c = (COL - w) / 2; const ate = c + w * acende;
  const no = (c0, r) => { const u = Math.max(0, Math.min(1, c0 / COL)) * n, i = Math.min(n - 1, Math.floor(u)), q = u - i, v = .045 + .91 * r / 15, a = VISOR[i], b = VISOR[i + 1], tx = a[0] + (b[0] - a[0]) * q, ty = a[1] + (b[1] - a[1]) * q, bx = a[2] + (b[2] - a[2]) * q, by = a[3] + (b[3] - a[3]) * q; return [ox + W * (tx + (bx - tx) * v), oy + A * (ty + (by - ty) * v)]; };
  const p0 = no(94, 0), p1 = no(95, 0), cel = Math.hypot(p1[0] - p0[0], p1[1] - p0[1]), fo = cel > 2.6 ? .1 : 0; // de perto, um vão entre os pontos de luz
  x.beginPath();
  for (const g of L) {
    for (let r = 0; r < 15; r++) for (let k = 0; k < g[0]; k++) if (g[r + 1] >> (g[0] - 1 - k) & 1 && c + k < ate) { const a = no(c + k + fo, r + fo), b = no(c + k + 1 - fo, r + fo), d = no(c + k + 1 - fo, r + 1 - fo), e = no(c + k + fo, r + 1 - fo); x.moveTo(a[0], a[1]); x.lineTo(b[0], b[1]); x.lineTo(d[0], d[1]); x.lineTo(e[0], e[1]); }
    c += g[0] + 2;
  }
  x.shadowColor = 'rgba(255,92,20,.85)'; x.shadowBlur = Math.max(4, cel * 9); x.fillStyle = '#ff8a3c'; x.fill(); x.shadowBlur = 0; x.fillStyle = '#ffa05c'; x.globalAlpha = .55; x.fill(); x.globalAlpha = 1;
}

// ---------- trocar de linha ----------
const alvo = l => ({ x: l[8], y: l[9], a: l[10], k: l[7] }), sinal = l => l[0] + '  ' + l[3];
// o ônibus azul e o cinza só são baixados quando fazem falta
function traz(c) { const i = foto[c]; if (!i.dataset.src) return; for (const e of [i.previousElementSibling, i]) e.srcset = e.dataset.srcset; i.src = i.dataset.src; delete i.dataset.src; }
function mostra(c) {
  quer = c; if (c === cor) return; traz(c);
  const i = foto[c], troca = () => { if (quer !== c || c === cor) return; for (const k in foto) foto[k].style.opacity = k === c ? 1 : 0; cor = c; letreiro(); };
  if (i.complete && i.naturalWidth) troca(); else i.addEventListener('load', troca, { once: true });
}
function diz(a, b, ir) { $('[data-resp1]').textContent = a; const e = $('[data-resp2]'); e.textContent = b; if (ir) { const q = document.createElement('a'); q.href = '/app#busca-' + encodeURIComponent(ir); q.textContent = 'procure no mapa'; e.append(q); } }
const sobre = l => l[13] || l[5] + ' km' + (l[6] ? `, ${l[6]} paradas` : '. A RMTC não publica os pontos dela.');
function muro(n) {
  for (const a of $$('.muro a.sua')) { a.classList.remove('sua', 'longe'); a.removeAttribute('aria-current'); }
  const a = $(`.muro a[data-n="${n}"]`); if (!a) return;
  const m = a.parentElement, longe = a.offsetTop - m.offsetTop > m.clientHeight - 20; // no celular a lista é cortada: o risco vai para o começo
  a.classList.add('sua'); a.classList.toggle('longe', longe); a.setAttribute('aria-current', 'true');
}
function vai(l) {
  if (!l || l === atual) return;
  const de = pos, pa = alvo(l); faixa(l); muro(l[0]); diz('Sentido ' + l[4], sobre(l)); cancelAnimationFrame(quadro);
  if (calmo.matches || !atual) { atual = l; antes = null; mistura = acende = 1; pos = pa; texto = sinal(l); mostra(l[2]); pinta(); return; }
  // quem digita depressa passa por outras linhas (a 009 antes da 938): o que já sumiu da tela não volta a aparecer no caminho
  antes = antes && mistura < .5 ? antes : atual; atual = l; const luz = acende;
  const da = ((pa.a - de.a + Math.PI) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI) - Math.PI, DUR = 1250; let t0 = 0, ult = 0, lento = 0, trocou = false;
  const passo = ag => {
    if (!t0) t0 = ag; else if (ag - ult > 34 && ++lento === 3 && nitidez > 1) nitidez = 1; // celular que não acompanha: menos pontos na tela enquanto o mapa anda
    ult = ag;
    const u = Math.min(1, (ag - t0) / DUR), e = u < .5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2;
    pos = { x: de.x + (pa.x - de.x) * e, y: de.y + (pa.y - de.y) * e, a: de.a + da * e, k: de.k + (pa.k - de.k) * e };
    mistura = Math.max(0, Math.min(1, (u - .3) / .4)); acende = u < .45 ? luz * (1 - Math.min(1, u / .25)) : Math.min(1, (u - .45) / .45);
    if (!trocou && u >= .36) { trocou = true; texto = sinal(l); mostra(l[2]); }
    if (u < 1) quadro = requestAnimationFrame(passo); else { antes = null; nitidez = 2; }
    pinta();
  };
  quadro = requestAnimationFrame(passo);
}

// ---------- campo do número ----------
const acha = v => porN.get(chave(v)), digita = () => vai(acha(campo.value));
campo.addEventListener('input', digita);
campo.addEventListener('focus', () => setTimeout(() => campo.setSelectionRange(0, 9))); // digitar já troca o número que está lá
form.addEventListener('click', e => { const b = e.target.closest('[data-ir]'); if (b) { campo.value = b.dataset.ir; digita(); } });
form.addEventListener('submit', e => {
  e.preventDefault(); const q = campo.value.trim(), l = acha(q);
  if (l) location.href = '/app#l-' + l[0]; else if (!q) campo.focus(); else if (!porN.size) location.href = '/app#busca-' + encodeURIComponent(q);
  else { diz('Não existe linha ' + q.toUpperCase(), 'Confira no letreiro ou ', q); campo.focus(); }
});
// quem já usou o app neste navegador vê as linhas favoritas no lugar das sugestões
try {
  const fav = (JSON.parse(localStorage.getItem('lc2.fav') || '[]') || []).map(acha).filter(Boolean).slice(0, 4), o = $('[data-outras]');
  if (fav.length) { $$('[data-ir]').forEach(b => b.remove()); o.firstElementChild.textContent = 'Suas linhas:'; for (const l of fav) { const b = document.createElement('button'); b.type = 'button'; b.dataset.ir = b.textContent = l[0]; o.append(b); } }
} catch (e) { /* sem acesso ao armazenamento */ }

// ---------- começo ----------
if (porN.size) {
  vai(acha(campo.value) || porN.values().next().value);
  new ResizeObserver(() => { cancelAnimationFrame(quadro); quadro = requestAnimationFrame(() => { nitidez = 2; pos = alvo(atual); antes = null; mistura = acende = 1; texto = sinal(atual); mostra(atual[2]); pinta(); }); }).observe(cena);
  foto.v.addEventListener('load', letreiro);
}
// depois que a página abriu: os outros ônibus e os arquivos do app, para o mapa abrir na hora
const net = navigator.connection || {};
if (!net.saveData && !/2g/.test(net.effectiveType || '')) addEventListener('load', () => setTimeout(() => { traz('a'); traz('c'); for (const f of FILES) { const l = document.createElement('link'); l.rel = 'prefetch'; l.href = '/app/' + f; document.head.appendChild(l); } }, 1500));
})();
