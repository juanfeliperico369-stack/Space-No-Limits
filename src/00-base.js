/* Base: utilidades, azar con semilla, guardado, controles, sonido. Nada aquí conoce las pantallas. */
const VERSION = '__VERSION__', EDICION = '__EDICION__'; // web | libre | completa
const $ = (s, r) => (r || document).querySelector(s), $$ = (s, r) => [...(r || document).querySelectorAll(s)];
const TAU = Math.PI * 2, lim = (v, a, b) => v < a ? a : v > b ? b : v, mez = (a, b, t) => a + (b - a) * t;
const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const dist = (a, b, c, d) => Math.hypot(a - c, b - d);
const angD = (a, b) => { let d = (b - a) % TAU; if (d > Math.PI) d -= TAU; if (d < -Math.PI) d += TAU; return d; };
function azar(semilla) { // mulberry32
  let a = (typeof semilla === 'string' ? [...semilla].reduce((h, c) => Math.imul(h ^ c.charCodeAt(0), 16777619), 2166136261) : semilla) >>> 0;
  const r = () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  r.e = (x, y) => x + (y - x) * r(); r.i = (x, y) => Math.floor(r.e(x, y + 1)); r.de = l => l[Math.floor(r() * l.length)];
  r.mezcla = l => { l = l.slice(); for (let i = l.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [l[i], l[j]] = [l[j], l[i]]; } return l; };
  return r;
}
function ruido1(sem) { const r = azar(sem), t = Array.from({ length: 256 }, () => r()); return x => { const i = Math.floor(x), f = x - i, u = f * f * (3 - 2 * f); return mez(t[i & 255], t[(i + 1) & 255], u); }; }
const num = n => { n = Math.floor(n); return n < 10000 ? String(n) : n < 1e6 ? (n / 1000).toFixed(n < 1e5 ? 1 : 0) + 'k' : (n / 1e6).toFixed(1) + 'M'; };

/* ---------- guardado ---------- */
const CLAVE = 'sinlimites.v1';
const NUEVA = () => ({
  v: 1, director: '', nivel: 0, est: {}, cred: 400, cien: 0, mat: 60, xp: 0,
  mejoras: { motor: 0, tanque: 0, casco: 0, timon: 0, traje: 0, laser: 0 },
  col: {}, rutas: [], rec: {}, logros: {}, marcas: {}, retos: {}, retoDia: '', isla: { est: {}, dec: 0 }, fanR: [], cosm: {}, puesto: { nave: 'ceiba', traje: 'coral', estela: 'fuego', filtro: 'tinta' },
  afin: { ciencia: 0, vida: 0, gente: 0 }, dec: {}, sup: {}, siempre: { n: 0, sis: [], rep: 0 }, final: '', vistos: {}, todo: EDICION !== 'libre', compra: {},
  cuenta: { vuelos: 0, perfectas: 0, minerales: 0, caidas: 0, distancia: 0, tiempo: 0 }, visto: Date.now(),
  aj: { idioma: '', luz: 'auto', luzT: '', musica: .5, efectos: .8, voz: false, vibra: true, tam: 1, contraste: false, quieto: false, zurdo: false, vel: 1, ayuda: 'no', invul: false, disparo: true, dos: false, fantasma: true, avisos: false, fps: false, teclas: { izq: 'ArrowLeft', der: 'ArrowRight', arr: 'ArrowUp', aba: 'ArrowDown', a: 'Space', b: 'KeyX' } }
});
function une(b, g) { if (g && typeof g === 'object' && !Array.isArray(g)) for (const k of Object.keys(g)) { if (k === '__proto__') continue; b[k] = b[k] && typeof b[k] === 'object' && !Array.isArray(b[k]) ? une(b[k], g[k]) : g[k]; } return b; }
let S = NUEVA();
function carga() { try { const t = localStorage.getItem(CLAVE); if (t) S = une(NUEVA(), JSON.parse(t)); } catch (e) { S = NUEVA(); } if (EDICION !== 'libre') S.todo = true; }
let guardaT = 0;
function guarda(ya) { clearTimeout(guardaT); const f = () => { S.visto = Date.now(); try { localStorage.setItem(CLAVE, JSON.stringify(S)); } catch (e) { } }; ya ? f() : guardaT = setTimeout(f, 400); }

/* ---------- controles: teclado, mando y toque dejan todo en E ---------- */
const E = { x: 0, y: 0, a: false, b: false, aP: false, bP: false };
const Tecla = {}, Toque = { x: 0, y: 0, a: false, b: false, id: null, ox: 0, oy: 0 };
let antesA = false, antesB = false, ultimoControl = 'toque';
const ALT = { izq: 'KeyA', der: 'KeyD', arr: 'KeyW', aba: 'KeyS', a: 'Enter', b: 'ShiftLeft' };
let sinMando = false; // dentro de otra página el navegador puede prohibir el mando: se intenta una vez y se sigue sin él
function mandos() { if (sinMando || !navigator.getGamepads) return []; try { return [...navigator.getGamepads()]; } catch (e) { sinMando = true; return []; } }
function leeControles() {
  const k = S.aj.teclas, p = n => Tecla[k[n]] || Tecla[ALT[n]];
  let x = (p('der') ? 1 : 0) - (p('izq') ? 1 : 0) + Toque.x, y = (p('aba') ? 1 : 0) - (p('arr') ? 1 : 0) + Toque.y, a = p('a') || Toque.a, b = p('b') || Toque.b;
  const gs = mandos().filter(g => g && g.connected), par = S.aj.dos && gs.length > 1;
  gs.forEach((g, j) => {
    const z = v => Math.abs(v) > .18 ? v : 0, bt = i => g.buttons[i] && g.buttons[i].pressed;
    if (!par || j % 2 === turnoD) { x += z(g.axes[0] || 0) + (bt(15) ? 1 : 0) - (bt(14) ? 1 : 0); y += z(g.axes[1] || 0) + (bt(13) ? 1 : 0) - (bt(12) ? 1 : 0); }
    if (!par || j % 2 !== turnoD) { a = a || bt(0) || bt(7); b = b || bt(1) || bt(2) || bt(6); }
  });
  E.x = lim(x, -1, 1); E.y = lim(y, -1, 1); E.a = !!a; E.b = !!b; E.aP = E.a && !antesA; E.bP = E.b && !antesB; antesA = E.a; antesB = E.b;
}
/** De a dos: en cada fase cambian los papeles. Con dos mandos, uno solo mueve y el otro solo acciona. */
let turnoD = 1; const solo = () => S.aj.disparo && !S.aj.dos;
const vibra = p => { if (S.aj.vibra && navigator.vibrate) try { navigator.vibrate(p); } catch (e) { } };

/* ---------- sonido: todo sintetizado, ningún archivo ---------- */
const Son = {
  ctx: null, m: null, fx: null, mus: null, sig: 0, paso: 0, tono: null, motor: null,
  abre() {
    if (this.ctx) { if (this.ctx.state === 'suspended') this.ctx.resume(); return; }
    const C = window.AudioContext || window.webkitAudioContext; if (!C) return;
    try { this.ctx = new C(); } catch (e) { return; }
    const c = this.ctx; this.m = c.createDynamicsCompressor(); this.m.connect(c.destination);
    this.fx = c.createGain(); this.mus = c.createGain(); this.fx.connect(this.m); this.mus.connect(this.m);
    const d = c.createDelay(1); d.delayTime.value = .38; const f = c.createGain(); f.gain.value = .32; this.eco = c.createGain(); this.eco.gain.value = .4; this.eco.connect(d); d.connect(f); f.connect(d); d.connect(this.mus);
    const n = c.createBuffer(1, c.sampleRate, c.sampleRate), q = n.getChannelData(0); for (let i = 0; i < q.length; i++) q[i] = Math.random() * 2 - 1; this.ruido = n;
    this.vol(); this.sig = c.currentTime + .1;
  },
  vol() { if (!this.ctx) return; this.fx.gain.value = S.aj.efectos * .7; this.mus.gain.value = S.aj.musica * .5; },
  nota(f, t, d, tipo, v, dest, hasta) {
    const c = this.ctx, o = c.createOscillator(), g = c.createGain(); o.type = tipo || 'triangle'; o.frequency.setValueAtTime(f, t); if (hasta) o.frequency.exponentialRampToValueAtTime(hasta, t + d);
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(v, t + Math.min(.03, d * .2)); g.gain.exponentialRampToValueAtTime(.0008, t + d); o.connect(g); g.connect(dest || this.fx); o.start(t); o.stop(t + d + .02); return g;
  },
  golpe(t, d, v, frec, dest, q) { const c = this.ctx, s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(); s.buffer = this.ruido; s.loop = true; f.type = 'bandpass'; f.frequency.value = frec; f.Q.value = q || .8; g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.0008, t + d); s.connect(f); f.connect(g); g.connect(dest || this.fx); s.start(t, Math.random() * .5); s.stop(t + d + .02); },
  toca(n) {
    if (!this.ctx || !S.aj.efectos) return; const t = this.ctx.currentTime;
    switch (n) {
      case 'clic': this.nota(420, t, .07, 'square', .08, 0, 620); break;
      case 'pagina': this.golpe(t, .18, .25, 2600); break;
      case 'bien': [523, 659, 784].forEach((f, i) => this.nota(f, t + i * .07, .22, 'triangle', .22)); break;
      case 'perfecta': [659, 880, 1175, 1568].forEach((f, i) => this.nota(f, t + i * .05, .3, 'triangle', .22)); this.golpe(t, .5, .4, 300); break;
      case 'mal': this.nota(220, t, .35, 'sawtooth', .16, 0, 90); break;
      case 'choque': this.golpe(t, .5, .9, 160, 0, .5); this.nota(110, t, .3, 'square', .16, 0, 40); break;
      case 'gema': this.nota(990, t, .1, 'triangle', .16); this.nota(1480, t + .05, .14, 'triangle', .13); break;
      case 'laser': this.nota(1300, t, .09, 'square', .035, 0, 320); break;
      case 'pulso': this.nota(90, t, .7, 'sine', .5, 0, 700); this.golpe(t, .5, .4, 900); break;
      case 'separa': this.golpe(t, .35, .7, 420); this.nota(160, t, .25, 'square', .12, 0, 60); break;
      case 'eco': this.nota(700, t, .5, 'sine', .2, 0, 1100); this.nota(700, t + .2, .5, 'sine', .08, 0, 1100); break;
      case 'nudo': this.nota(196, t, .7, 'sine', .25); this.nota(294, t + .08, .7, 'sine', .16); break;
      case 'logro': [392, 523, 659, 784, 1047].forEach((f, i) => this.nota(f, t + i * .09, .5, 'triangle', .2)); break;
      case 'dinero': this.nota(880, t, .06, 'square', .07); this.nota(1320, t + .06, .12, 'square', .07); break;
    }
  },
  empuje(v) { // rugido continuo del motor
    if (!this.ctx) return;
    if (!this.motor) { const c = this.ctx, s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(); s.buffer = this.ruido; s.loop = true; f.type = 'lowpass'; f.frequency.value = 220; g.gain.value = 0; s.connect(f); f.connect(g); g.connect(this.fx); s.start(); this.motor = { f, g }; }
    this.motor.g.gain.setTargetAtTime(v * .5, this.ctx.currentTime, .06); this.motor.f.frequency.setTargetAtTime(120 + v * 380, this.ctx.currentTime, .08);
  },
  /* La música se compone sola: cada temporada tiene su escala, su pulso y su timbre. */
  tema(i) { this.tono = Son.TEMAS[i % Son.TEMAS.length]; },
  TEMAS: [
    { r: 55, e: [0, 2, 4, 7, 9], b: 96, w: 'triangle', p: 1 }, { r: 49, e: [0, 3, 5, 7, 10], b: 66, w: 'sine', p: 0 }, { r: 52, e: [0, 2, 3, 7, 8], b: 88, w: 'triangle', p: 1 },
    { r: 46, e: [0, 3, 5, 6, 10], b: 104, w: 'square', p: 1 }, { r: 58.3, e: [0, 2, 6, 7, 11], b: 60, w: 'sine', p: 0 }, { r: 43.6, e: [0, 2, 5, 7, 9], b: 72, w: 'triangle', p: 0 },
    { r: 61.7, e: [0, 1, 5, 7, 8], b: 54, w: 'sine', p: 0 }, { r: 49, e: [0, 3, 7, 8, 10], b: 112, w: 'square', p: 1 }, { r: 55, e: [0, 2, 4, 6, 9], b: 84, w: 'triangle', p: 1 }, { r: 51.9, e: [0, 2, 4, 7, 11], b: 76, w: 'sine', p: 1 }
  ],
  late() {
    if (!this.ctx || !this.tono || !S.aj.musica || document.hidden) { if (this.ctx) this.sig = Math.max(this.sig, this.ctx.currentTime + .05); return; }
    const T = this.tono, d = 60 / T.b / 2;
    while (this.sig < this.ctx.currentTime + .25) {
      const t = this.sig, n = this.paso++, c = Math.floor(n / 16), r = azar(c * 7 + T.b), gr = [0, 3, 1, 4][c % 4], f = g => T.r * Math.pow(2, (T.e[((g % 5) + 5) % 5] + 12 * Math.floor(g / 5)) / 12), k = n % 16;
      if (k === 0) [0, 2, 4].forEach(j => this.nota(f(gr + j + 10), t, d * 15, 'sine', .05, this.mus));
      if (k % 8 === 0 || (T.p && k === 6)) this.nota(f(gr), t, d * 3, 'triangle', .2, this.mus);
      for (let i = 0; i <= k; i++) r(); if (r() < (T.p ? .5 : .28)) { const g = this.nota(f(gr + 10 + Math.floor(r() * 7)), t, d * 2.4, T.w, T.w === 'square' ? .025 : .06, this.mus); g.connect(this.eco); }
      if (T.p) { if (k % 8 === 0) this.nota(110, t, .16, 'sine', .3, this.mus, 42); if (k % 4 === 2) this.golpe(t, .05, .06, 7000, this.mus); if (k === 12) this.golpe(t, .14, .12, 1500, this.mus); }
      this.sig += d;
    }
  }
};
