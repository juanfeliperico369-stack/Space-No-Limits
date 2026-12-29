/* Datos: mundos reales (g en m/s², atm en atmósferas, sol = luz recibida frente a la Tierra), niveles, mejoras, módulos y colección. */
const ORDEN = ['tierra', 'luna', 'marte', 'ceres', 'europa', 'titan', 'triton', 'proxima', 'trappist', 'umbral'];
const MUNDOS = {
  tierra: { id: 'tierra', t: 0, sem: 3, c: ['#2bb3a3', '#4f9d69', '#f7edd3', '#8a6a3c'], g: 9.81, atm: 1, sol: 1, dia: 23.9, temp: 15, dist: '0', cielo: '#8fd8d2', vec: 'luna' },
  luna: { id: 'luna', t: 1, sem: 5, c: ['#d9d7cf', '#a9a7a2', '#6f6e70', '#f7f6f0'], g: 1.62, atm: 0, sol: 1, dia: 708.7, temp: -20, dist: '384 400 km', vec: 'tierra' },
  marte: { id: 'marte', t: 2, sem: 2, c: ['#d9623a', '#b8452b', '#7d2a24', '#ffe9dc'], g: 3.72, atm: .4, sol: .43, dia: 24.6, temp: -63, dist: '225 M km', cielo: '#f0a878', vec: 'tierra' },
  ceres: { id: 'ceres', t: 1, sem: 9, c: ['#8f8c82', '#6d6a64', '#46443f', '#eef7d0'], g: .28, atm: 0, sol: .13, dia: 9.1, temp: -105, dist: '414 M km', vec: 'marte' },
  europa: { id: 'europa', t: 3, sem: 4, c: ['#eef6f8', '#d3e4ea', '#b0683f', '#ffffff'], g: 1.31, atm: 0, sol: .037, dia: 85.2, temp: -160, dist: '778 M km', vec: 'jupiter' },
  titan: { id: 'titan', t: 4, sem: 7, c: ['#f0a52e', '#e08a1e', '#f7c65a', '#b8691a'], g: 1.35, atm: 1.45, sol: .011, dia: 382.7, temp: -179, dist: '1 430 M km', cielo: '#f0ae45', vec: 'saturno' },
  triton: { id: 'triton', t: 3, sem: 11, c: ['#f3cfe0', '#d6a5c4', '#8d6fa8', '#ffffff'], g: .78, atm: 0, sol: .0011, dia: 141, temp: -235, dist: '4 500 M km', vec: 'neptuno' },
  proxima: { id: 'proxima', t: 2, sem: 13, c: ['#8d2f45', '#5c1a34', '#2d0a1c', '#ffd267'], g: 10.6, atm: .8, sol: .65, dia: 268, temp: -39, dist: '4,24 al', cielo: '#c8433f', vec: 'roja' },
  trappist: { id: 'trappist', t: 0, sem: 21, c: ['#0f7d74', '#c08a3e', '#ffe0b0', '#7a4a24'], g: 8.02, atm: 1, sol: .65, dia: 146, temp: -22, dist: '40,7 al', cielo: '#ff9a5a', vec: 'luna' },
  umbral: { id: 'umbral', t: 5, sem: 17, c: ['#f4f4f4', '#d6d6d6', '#ff2f8a', '#ffe500'], g: 6.2, atm: .7, sol: .4, dia: 31, temp: 8, dist: '?', cielo: '#8fe4ff', vec: 'siete' },
  jupiter: { id: 'jupiter', t: 4, sem: 6, c: ['#e8c9a0', '#c98a5a', '#fff0d8', '#a8542f'] }, saturno: { id: 'saturno', t: 4, sem: 8, c: ['#f2dfa8', '#d9b36a', '#fff3cf', '#b98d4a'], ani: 1 },
  neptuno: { id: 'neptuno', t: 4, sem: 10, c: ['#3f6fe0', '#2a4fb8', '#7fb2ff', '#1c3486'] }, roja: { id: 'roja', t: 5, sem: 3, c: ['#ff5a3c', '#ff8a4a', '#ffd267', '#ffe9b0'] }, siete: { id: 'siete', t: 4, sem: 19, c: ['#00c4ff', '#ff2f8a', '#ffe500', '#ffffff'], ani: 1 }
};
/* Diez temporadas, cien niveles. Cada nivel es una cadena de fases.
   asc ascenso · orb órbita · ate aterrizaje · sup superficie · aco acople · cam campo · con contacto · col colonia */
const NIVELES = [
  'asc;asc;aco;orb:subir;asc|aco;col:tierra1;cam:chatarra;con:cuenta;asc|orb:subir;asc|orb:luna',
  'ate;sup;orb:luna|ate;col:luna1;sup:sombra;cam;aco|ate;sup:sombra|con:giro;col:luna2;asc|cam:jefe1',
  'orb:cruce;ate:viento;sup:polvo;col:marte1;ate:viento|sup:polvo;cam;con:lexico;sup:ruina|asc;col:marte2;orb:honda|sup:ruina',
  'cam;orb:cruce;ate;sup:dron;col:ceres1;cam|aco;sup:dron|asc;con:giro;col:ceres2;cam:jefe1|aco',
  'orb:honda;ate:geiser;sup:geiser;con:cuenta;col:europa1;aco|sup:geiser;ate:geiser|con:lexico;col:europa2;sup:geiser|asc;orb:luna|cam:jefe2',
  'orb:honda|ate:viento;sup:polvo;asc|aco;col:titan1;cam;ate:viento|sup:sombra;con:mezcla;col:titan2;orb:cruce|sup:polvo;asc|cam:jefe1',
  'orb:honda;ate:geiser|sup:geiser;con:giro;col:triton1;sup:sombra;cam|aco;ate:geiser|sup:ruina;con:mezcla;col:triton2;aco|cam:jefe2',
  'asc|aco;cam;orb:honda;ate:viento|sup:polvo;col:proxima1;sup:ruina|con:lexico;cam|ate:viento;sup:sombra;col:proxima2;asc|orb:siete',
  'orb:siete;ate|sup:ruina;con:mezcla;orb:siete|cam;col:trappist1;sup:dron|asc;aco|con:lexico;orb:siete|sup:ruina;col:trappist2;cam:jefe2|con:mezcla',
  'cam|orb:siete;ate:geiser|sup:ruina;con:mezcla;col:umbral1;sup:sombra|con:mezcla;aco|cam:jefe1;orb:honda|ate:viento;sup:ruina|con:mezcla;asc|cam:jefe2;aco|con:final'
].map(t => t.split(';').map(n => n.split('|').map(f => { const [tipo, mod] = f.split(':'); return { tipo, mod: mod || '' }; })));
const METAS = { tierra1: { m: 'tierra', mod: { solar: 1, lab: 1 } }, luna1: { m: 'luna', pob: 4 }, luna2: { m: 'luna', pob: 8, mod: { huerto: 1 } }, marte1: { m: 'marte', pob: 6 }, marte2: { m: 'marte', pob: 12, moral: 60 }, ceres1: { m: 'ceres', mod: { mina: 2 } }, ceres2: { m: 'ceres', pob: 8, ruta: 1 }, europa1: { m: 'europa', mod: { lab: 1 }, pob: 4 }, europa2: { m: 'europa', pob: 8, moral: 65 }, titan1: { m: 'titan', pob: 8 }, titan2: { m: 'titan', pob: 12, mod: { taller: 1 } }, triton1: { m: 'triton', mod: { antena: 1 }, pob: 4 }, triton2: { m: 'triton', pob: 8, ruta: 1 }, proxima1: { m: 'proxima', pob: 10 }, proxima2: { m: 'proxima', pob: 16, moral: 65 }, trappist1: { m: 'trappist', pob: 12 }, trappist2: { m: 'trappist', pob: 20, moral: 70 }, umbral1: { m: 'umbral', pob: 12, mod: { parque: 1 } } };

const MEJORAS = { motor: { max: 8, base: 220 }, tanque: { max: 8, base: 200 }, casco: { max: 8, base: 240 }, timon: { max: 8, base: 180 }, traje: { max: 8, base: 210 }, laser: { max: 8, base: 230 } };
const costoMejora = k => { const n = S.mejoras[k]; return { cred: Math.round(MEJORAS[k].base * Math.pow(1.55, n) / 10) * 10, mat: Math.round(12 * Math.pow(1.5, n)) }; };

/* Módulos: e energía, a aire y comida, v vivienda, m moral, y lo que producen por ciclo */
const MODULOS = {
  domo: { c: 120, k: 20, e: -2, a: 0, v: 4, m: 0, col: 'papel' }, solar: { c: 80, k: 10, e: 6, a: 0, v: 0, m: 0, col: 'c' }, reactor: { c: 320, k: 60, e: 14, a: 0, v: 0, m: -4, col: 'a' }, agua: { c: 110, k: 15, e: -2, a: 4, v: 0, m: 0, col: 'b' },
  huerto: { c: 130, k: 15, e: -2, a: 6, v: 0, m: 4, col: 'suelo' }, mina: { c: 150, k: 10, e: -3, a: 0, v: 0, m: -3, mat: 5, col: 'tinta' }, lab: { c: 180, k: 25, e: -3, a: 0, v: 0, m: 0, cien: 4, col: 'b' }, taller: { c: 200, k: 30, e: -3, a: 0, v: 0, m: 0, cred: 14, col: 'a' },
  parque: { c: 160, k: 15, e: -1, a: 1, v: 0, m: 12, col: 'suelo' }, antena: { c: 170, k: 30, e: -2, a: 0, v: 0, m: 3, cien: 2, cred: 4, col: 'c' }, puerto: { c: 260, k: 50, e: -3, a: 0, v: 0, m: 0, cred: 10, mat: 2, col: 'papel' }
};
const LADO = 6;
const colonia = m => S.col[m] || (S.col[m] = { r: Array(LADO * LADO).fill(''), pob: 0, moral: 60, ev: 0 });
/** Cuentas de una colonia. Pura: no cambia nada. */
function balance(m) {
  const c = colonia(m), W = MUNDOS[m] || { sol: .5 }, b = { eM: 0, eG: 0, aM: 0, aG: 0, v: 0, moral: 50, cred: 0, cien: 0, mat: 0, n: {} };
  c.r.forEach((k, i) => {
    if (!k) return; const q = MODULOS[k]; b.n[k] = (b.n[k] || 0) + 1; const x = i % LADO, y = i / LADO | 0, vec = [[x - 1, y], [x + 1, y], [x, y - 1], [x, y + 1]].filter(([p, r]) => p >= 0 && r >= 0 && p < LADO && r < LADO).map(([p, r]) => c.r[r * LADO + p]), junto = z => vec.filter(v => v === z).length;
    const e = k === 'solar' ? q.e * Math.max(.02, Math.pow(W.sol, .75)) : q.e; e > 0 ? b.eM += e : b.eG -= e; b.aM += q.a + (k === 'huerto' && junto('agua') ? 2 : 0); b.v += q.v; b.moral += q.m;
    if (k === 'domo') b.moral += Math.min(2, junto('parque')) * 5 + Math.min(1, junto('huerto')) * 2 - junto('mina') * 4 - junto('reactor') * 5;
    const f = 1 + (k === 'lab' && junto('antena') ? .4 : 0) + (k === 'taller' && junto('mina') ? .4 : 0) + (k === 'mina' && junto('puerto') ? .4 : 0); b.cred += (q.cred || 0) * f; b.cien += (q.cien || 0) * f; b.mat += (q.mat || 0) * f;
  });
  const rt = S.rutas.filter(r => r.includes(m)); b.rutas = rt.length; b.aG = c.pob * 1; b.aM += rt.length * 2; b.eM += rt.length * 2; b.moral += rt.length * 3;
  b.ef = b.eG ? Math.min(1, b.eM / b.eG) : 1; b.aire = b.aG ? Math.min(1, b.aM * Math.max(.3, b.ef) / b.aG) : 1; b.moral = lim(b.moral - (1 - b.ef) * 30 - (1 - b.aire) * 40 + (c.ev || 0), 0, 100); const p = b.ef * (.6 + b.moral / 125) * (1 + rt.length * .08) * (c.pob ? 1 + c.pob * .03 : .35);
  b.cred = b.cred * p + c.pob * .8; b.cien *= p; b.mat *= p; return b;
}
function metaLista(id) { const q = METAS[id]; if (!q) return true; const b = balance(q.m), c = colonia(q.m); return (!q.pob || c.pob >= q.pob) && (!q.moral || c.moral >= q.moral) && (!q.ruta || b.rutas >= q.ruta) && Object.entries(q.mod || {}).every(([k, n]) => (b.n[k] || 0) >= n); }
/** Un ciclo de todas las colonias. */
function ciclo(f) {
  S.cred += S.siempre.n * (f || 1); // lo que mandan los puestos lejanos
  for (const m of Object.keys(S.col)) { const c = S.col[m], b = balance(m); f = f || 1; S.cred += b.cred * f; S.cien += b.cien * f; S.mat += b.mat * f; c.moral += (b.moral - c.moral) * .35; c.ev *= .9; if (c.pob < b.v && b.aire >= 1 && c.moral > 40) c.pob = Math.min(b.v, c.pob + 1 + (b.n.puerto ? 1 : 0)); else if (c.pob > b.v) c.pob--; else if (b.aire < .75 && c.pob > 0 && Math.random() < .5) c.pob--; }
}

/* Supernave: siete módulos se ganan con la historia; los demás se construyen */
const PIEZAS = [
  { id: 'quilla', t: 1 }, { id: 'escudo', t: 2 }, { id: 'bodega', t: 3 }, { id: 'velo', t: 4 }, { id: 'jardin', t: 5 }, { id: 'faro', t: 6 }, { id: 'corazon', t: 7 },
  { id: 'escuela', c: 1800, k: 240, n: 120 }, { id: 'biblioteca', c: 2600, k: 300, n: 260 }, { id: 'cocina', c: 1400, k: 180, n: 60 }, { id: 'taller', c: 3200, k: 520, n: 180 }, { id: 'mirador', c: 4200, k: 480, n: 420 }
];

/* Colección: todo se gana jugando. `g` dice cómo; `usd` es el precio de quien prefiera saltárselo. */
const COSMETICOS = [];
const ganaT = t => ({ k: 't', v: t }), ganaL = l => ({ k: 'l', v: l }), ganaR = r => ({ k: 'r', v: r }), ganaN = n => ({ k: 'n', v: n });
[['ceiba', 0], ['luna', ganaT(2)], ['oxido', ganaT(3)], ['minera', ganaT(4)], ['medusa', ganaT(5)], ['neblina', ganaT(6)], ['carnaval', ganaL('perfectas50')], ['brasa', ganaT(8)], ['siete', ganaT(9)], ['nudo', ganaT(10)], ['chiva', ganaR(12)], ['papel', ganaL('siempre10')]].forEach(([id, g]) => COSMETICOS.push({ tipo: 'nave', id, g, usd: .99 }));
[['coral', 0], ['cinta', ganaN(12)], ['barro', ganaN(26)], ['minero', ganaN(36)], ['buzo', ganaN(46)], ['ruana', ganaR(20)], ['noche', ganaN(66)], ['tejido', ganaT(10)]].forEach(([id, g]) => COSMETICOS.push({ tipo: 'traje', id, g, usd: .69 }));
[['fuego', 0], ['hielo', ganaN(18)], ['lima', ganaN(38)], ['rosa', ganaN(52)], ['tinta', ganaR(8)], ['sol', ganaN(72)], ['violeta', ganaL('contacto8')], ['arco', ganaL('estrellas200')]].forEach(([id, g]) => COSMETICOS.push({ tipo: 'estela', id, g, usd: .49 }));
[['tinta', 0], ['noir', ganaT(2)], ['pixel', ganaR(5)], ['plano', ganaL('mejora8')], ['risografia', ganaT(6)], ['invertido', ganaT(9)]].forEach(([id, g]) => COSMETICOS.push({ tipo: 'filtro', id, g, usd: .69 }));
const estrellasTot = () => Object.values(S.est).reduce((a, b) => a + b, 0), nRec = () => Object.keys(S.rec).length;
const ganado = c => !c.g || (c.g.k === 't' ? S.nivel >= c.g.v * 10 : c.g.k === 'n' ? S.nivel >= c.g.v : c.g.k === 'r' ? nRec() >= c.g.v : !!S.logros[c.g.v]);
const tiene = c => ganado(c) || S.todo || !!S.compra[c.tipo + ':' + c.id] || !!S.compra.todo;

const LOGROS = {
  primero: () => S.nivel >= 1, orbita: () => S.nivel >= 4, luna: () => S.nivel >= 11, mitad: () => S.nivel >= 50, cien: () => S.nivel >= 100,
  perfectas10: () => S.cuenta.perfectas >= 10, perfectas50: () => S.cuenta.perfectas >= 50, estrellas50: () => estrellasTot() >= 50, estrellas200: () => estrellasTot() >= 200, estrellas300: () => estrellasTot() >= 300,
  minerales500: () => S.cuenta.minerales >= 500, caida10: () => S.cuenta.caidas >= 10, vuelos100: () => S.cuenta.vuelos >= 100, mejora8: () => Object.values(S.mejoras).some(n => n >= 8), mejoraT: () => Object.values(S.mejoras).every(n => n >= 8),
  vecinos20: () => Object.values(S.col).reduce((a, c) => a + c.pob, 0) >= 20, vecinos100: () => Object.values(S.col).reduce((a, c) => a + c.pob, 0) >= 100, red3: () => S.rutas.length >= 3, red9: () => S.rutas.length >= 9, feliz: () => Object.values(S.col).some(c => c.pob >= 12 && c.moral >= 90),
  recuerdos10: () => nRec() >= 10, recuerdos40: () => nRec() >= 40, contacto8: () => (S.cuenta.contactos || 0) >= 8, supernave: () => PIEZAS.every(p => tienePieza(p)), siempre10: () => S.siempre.n >= 10, siempre50: () => S.siempre.n >= 50,
  vida: () => S.afin.vida >= 10, ciencia: () => S.afin.ciencia >= 10, gente: () => S.afin.gente >= 10, retos7: () => (S.cuenta.retos || 0) >= 7, eco3: () => Object.keys(ECOS).filter(i => S.nivel > +i && S.dec[ECOS[i].de]).length >= 3, libreta: () => hojasT().size >= HOJAS.length, isla: () => Object.keys(S.isla.est).length >= 10, final: () => !!S.final
};
const tienePieza = p => p.t ? S.nivel >= p.t * 10 : !!S.sup[p.id];
const rango = () => Math.min(9, Math.floor(Math.sqrt(S.xp / 140)));
