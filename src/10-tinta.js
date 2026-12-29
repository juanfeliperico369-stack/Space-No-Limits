/* Tinta: paletas por temporada, trazo de cómic, naves, trajes y escenas. Todo se dibuja con código; ninguna imagen. */
const PAL = [
  { noche: '#11414f', papel: '#f7edd3', tinta: '#12161c', a: '#ff6338', b: '#2bb3a3', c: '#ffd13d', suelo: '#4f9d69' },
  { noche: '#1d1d26', papel: '#efede6', tinta: '#101014', a: '#ffcf00', b: '#8a90a6', c: '#ffffff', suelo: '#b9b7b0' },
  { noche: '#471527', papel: '#ffe2cf', tinta: '#1f0a10', a: '#e8502a', b: '#55c1bb', c: '#ffb458', suelo: '#c9552f' },
  { noche: '#262b36', papel: '#e9ecdf', tinta: '#12141a', a: '#c5e23c', b: '#7f73f2', c: '#b7a98f', suelo: '#7d7a72' },
  { noche: '#0e3160', papel: '#e5f4f9', tinta: '#081428', a: '#ff4d78', b: '#6ed8ff', c: '#cf9060', suelo: '#d9eef5' },
  { noche: '#4a2d0a', papel: '#ffebbd', tinta: '#1c1206', a: '#f28500', b: '#2d8385', c: '#f9ca4c', suelo: '#a8651b' },
  { noche: '#25164f', papel: '#f3e9ff', tinta: '#120a26', a: '#ff78c5', b: '#7af0cf', c: '#ab8dff', suelo: '#e8b9d4' },
  { noche: '#4d0a1c', papel: '#ffe3dd', tinta: '#1d040a', a: '#ff4032', b: '#ffd267', c: '#8d3b78', suelo: '#7a2036' },
  { noche: '#083b3a', papel: '#e4f7eb', tinta: '#041a1a', a: '#ff8d42', b: '#1ec9a6', c: '#e03a4a', suelo: '#2a8f78' },
  { noche: '#161616', papel: '#ffffff', tinta: '#0a0a0a', a: '#ff2f8a', b: '#00c4ff', c: '#ffe500', suelo: '#d9d9d9' }
];
let P = PAL[0];
const lienzo = (w, h) => { const c = document.createElement('canvas'); c.width = Math.max(1, w | 0); c.height = Math.max(1, h | 0); return c; };
const tramas = {};
function trama(g, color, r, paso) { // puntos de imprenta
  const k = color + r + '_' + paso; if (tramas[k]) return tramas[k];
  const c = lienzo(paso * 2, paso * 2), q = c.getContext('2d'); q.fillStyle = color;
  for (const [x, y] of [[0, 0], [2, 0], [0, 2], [2, 2], [1, 1]]) { q.beginPath(); q.arc(x * paso, y * paso, r, 0, TAU); q.fill(); }
  return tramas[k] = g.createPattern(c, 'repeat');
}
function rayado(g, color, ancho, paso) {
  const k = 'r' + color + ancho + paso; if (tramas[k]) return tramas[k];
  const c = lienzo(paso * 2, paso * 2), q = c.getContext('2d'); q.strokeStyle = color; q.lineWidth = ancho;
  for (let i = -1; i < 4; i++) { q.beginPath(); q.moveTo(i * paso - paso, paso * 3); q.lineTo(i * paso + paso * 3, -paso); q.stroke(); }
  return tramas[k] = g.createPattern(c, 'repeat');
}
function camino(g, pts, cierra) { g.beginPath(); for (let i = 0; i < pts.length; i += 2) i ? g.lineTo(pts[i], pts[i + 1]) : g.moveTo(pts[0], pts[1]); if (cierra !== false) g.closePath(); }
function forma(g, pts, relleno, gros, tinta) { camino(g, pts); if (relleno) { g.fillStyle = relleno; g.fill(); } if (gros) { g.lineWidth = gros; g.strokeStyle = tinta || P.tinta; g.stroke(); } }
function circ(g, x, y, r, relleno, gros, tinta) { g.beginPath(); g.arc(x, y, Math.max(0, r), 0, TAU); if (relleno) { g.fillStyle = relleno; g.fill(); } if (gros) { g.lineWidth = gros; g.strokeStyle = tinta || P.tinta; g.stroke(); } }
const roca = (sem, r, n) => { const z = azar(sem), p = []; n = n || 9; for (let i = 0; i < n; i++) { const a = i / n * TAU, q = r * z.e(.74, 1.08); p.push(Math.cos(a) * q, Math.sin(a) * q); } return p; };
function pintaRoca(g, pts, r, base, sombra) {
  camino(g, pts); g.fillStyle = base; g.fill(); g.save(); g.clip(); g.fillStyle = sombra; g.beginPath(); g.arc(r * .35, r * .4, r * .95, 0, TAU); g.fill(); g.fillStyle = base; g.beginPath(); g.arc(-r * .28, -r * .3, r * .92, 0, TAU); g.fill();
  g.fillStyle = trama(g, P.tinta, 1, 4); g.globalAlpha = .55; g.beginPath(); g.rect(r * .1, -r * 1.2, r * 1.4, r * 2.4); g.fill(); g.restore(); camino(g, pts); g.lineWidth = Math.max(2, r * .09); g.strokeStyle = P.tinta; g.lineJoin = 'round'; g.stroke();
}

/* ---------- naves: 12 diseños ---------- */
const NAVES = {
  ceiba: { c1: '#f7edd3', c2: '#ff6338', c3: '#2bb3a3', f: 0, p: 'franja' }, luna: { c1: '#eeeeea', c2: '#17171c', c3: '#ffcf00', f: 0, p: 'ajedrez' }, oxido: { c1: '#e8502a', c2: '#5a1b1f', c3: '#ffd9a0', f: 1, p: 'placas' },
  minera: { c1: '#c5e23c', c2: '#23262e', c3: '#7f73f2', f: 1, p: 'peligro' }, medusa: { c1: '#d8f3ff', c2: '#ff4d78', c3: '#0e3160', f: 2, p: 'ondas' }, neblina: { c1: '#f9ca4c', c2: '#2d8385', c3: '#4a2d0a', f: 2, p: 'franja' },
  carnaval: { c1: '#ff78c5', c2: '#25164f', c3: '#7af0cf', f: 3, p: 'puntos' }, brasa: { c1: '#2a0610', c2: '#ff4032', c3: '#ffd267', f: 3, p: 'rayo' }, siete: { c1: '#e4f7eb', c2: '#1ec9a6', c3: '#ff8d42', f: 1, p: 'aros' },
  nudo: { c1: '#ffffff', c2: '#0a0a0a', c3: '#ff2f8a', f: 2, p: 'nudos' }, chiva: { c1: '#ffd13d', c2: '#d4202a', c3: '#1b4fa8', f: 0, p: 'chiva' }, papel: { c1: '#fffdf4', c2: '#4a76c9', c3: '#4a76c9', f: 3, p: 'cuaderno' }
};
function patron(g, sk, x, y, w, h) {
  g.fillStyle = sk.c2; const p = sk.p;
  if (p === 'franja') { g.fillRect(x, y + h * .55, w, h * .16); g.fillStyle = sk.c3; g.fillRect(x, y + h * .74, w, h * .06); }
  else if (p === 'ajedrez') { const q = w / 4; for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) if ((i + j) % 2) g.fillRect(x + i * q, y + h * .2 + j * q, q, q); }
  else if (p === 'placas') { g.globalAlpha = .5; g.fillRect(x + w * .55, y, w * .45, h); g.globalAlpha = 1; g.fillStyle = sk.c3; for (let j = 0; j < 3; j++) g.fillRect(x + w * .2, y + h * (.2 + j * .28), w * .18, 2.5); }
  else if (p === 'peligro') { g.save(); g.beginPath(); g.rect(x, y + h * .5, w, h * .24); g.clip(); for (let i = -2; i < 7; i++) { g.beginPath(); g.moveTo(x + i * 9, y + h * .5); g.lineTo(x + i * 9 + 5, y + h * .5); g.lineTo(x + i * 9 - 5, y + h * .74); g.lineTo(x + i * 9 - 10, y + h * .74); g.fill(); } g.restore(); }
  else if (p === 'ondas') { g.lineWidth = 3; g.strokeStyle = sk.c2; for (let j = 0; j < 3; j++) { g.beginPath(); for (let i = 0; i <= 8; i++) g.lineTo(x + w * i / 8, y + h * (.25 + j * .25) + Math.sin(i * 1.6 + j) * 3); g.stroke(); } }
  else if (p === 'puntos') { for (let i = 0; i < 3; i++) for (let j = 0; j < 4; j++) { g.fillStyle = (i + j) % 2 ? sk.c2 : sk.c3; g.beginPath(); g.arc(x + w * (.2 + i * .3), y + h * (.15 + j * .24), w * .09, 0, TAU); g.fill(); } }
  else if (p === 'rayo') { g.beginPath(); g.moveTo(x + w * .6, y); g.lineTo(x + w * .2, y + h * .55); g.lineTo(x + w * .5, y + h * .55); g.lineTo(x + w * .3, y + h); g.lineTo(x + w * .85, y + h * .4); g.lineTo(x + w * .55, y + h * .4); g.lineTo(x + w * .85, y); g.fill(); }
  else if (p === 'aros') { for (let j = 0; j < 7; j++) { g.fillStyle = j % 2 ? sk.c3 : sk.c2; g.fillRect(x, y + h * (.08 + j * .13), w, h * .05); } }
  else if (p === 'nudos') { g.fillRect(x + w * .3, y, 2, h); g.fillRect(x + w * .66, y, 2, h); g.fillStyle = sk.c3; for (let j = 0; j < 3; j++) { g.beginPath(); g.arc(x + w * .3 + 1, y + h * (.2 + j * .3), 3.4, 0, TAU); g.arc(x + w * .66 + 1, y + h * (.35 + j * .22), 3.4, 0, TAU); g.fill(); } }
  else if (p === 'chiva') { ['#d4202a', '#1b4fa8', '#1f8a4c', '#d4202a'].forEach((c, j) => { g.fillStyle = c; g.beginPath(); const yy = y + h * (.06 + j * .24); g.moveTo(x, yy + h * .1); g.lineTo(x + w / 2, yy); g.lineTo(x + w, yy + h * .1); g.lineTo(x + w / 2, yy + h * .2); g.fill(); }); }
  else if (p === 'cuaderno') { g.globalAlpha = .55; for (let j = 0; j < 8; j++) g.fillRect(x, y + h * j / 8, w, 1.2); g.globalAlpha = 1; g.fillStyle = '#d4202a'; g.fillRect(x + w * .24, y, 1.4, h); }
}
function cuerpo(g, sk, w, h) { // un tramo: rectángulo con sombra de imprenta, centrado, de 0 a h
  g.fillStyle = sk.c1; g.fillRect(-w / 2, 0, w, h); g.save(); g.beginPath(); g.rect(-w / 2, 0, w, h); g.clip(); patron(g, sk, -w / 2, 0, w, h);
  g.globalAlpha = .28; g.fillStyle = '#000'; g.fillRect(w * .2, 0, w * .3, h); g.restore(); g.lineWidth = 3; g.strokeStyle = P.tinta; g.lineJoin = 'round'; g.strokeRect(-w / 2, 0, w, h);
}
function llama(g, w, l, t, col) {
  const e = COSM_ESTELA[col] || COSM_ESTELA.fuego, k = l * (.86 + .14 * Math.sin(t * 47) + .08 * Math.sin(t * 91));
  Luz.foco(g, 0, k * .45, l * 2.6 + w, e[0], .9); forma(g, [-w / 2, 0, -w * .62, k * .4, 0, k, w * .62, k * .4, w / 2, 0], e[0], 2.6); forma(g, [-w * .26, 0, -w * .3, k * .3, 0, k * .66, w * .3, k * .3, w * .26, 0], e[1]);
}
const COSM_ESTELA = { fuego: ['#ff6338', '#ffe27a'], hielo: ['#4cc4f0', '#f2fdff'], lima: ['#a5d42a', '#f7ffd0'], rosa: ['#ff4fa3', '#ffe0ef'], tinta: ['#15151a', '#f4f4f4'], sol: ['#ffb000', '#ffffff'], violeta: ['#7f5cf0', '#e6dcff'], arco: ['#e03a4a', '#ffd13d'] };
function punta(g, sk, w) { // la cápsula: su base queda en y=0 y crece hacia arriba
  const h = [34, 28, 40, 46][sk.f], q = w / 2; g.beginPath(); g.moveTo(-q, 0);
  if (sk.f === 0) { g.quadraticCurveTo(-q, -h * .75, 0, -h); g.quadraticCurveTo(q, -h * .75, q, 0); } else if (sk.f === 1) { g.lineTo(-q * .55, -h); g.lineTo(q * .55, -h); g.lineTo(q, 0); } else if (sk.f === 2) { g.bezierCurveTo(-q * 1.5, -h * .6, -q * .6, -h, 0, -h); g.bezierCurveTo(q * .6, -h, q * 1.5, -h * .6, q, 0); } else { g.lineTo(0, -h); g.lineTo(q, 0); }
  g.closePath(); g.fillStyle = sk.c2; g.fill(); g.save(); g.clip(); g.globalAlpha = .28; g.fillStyle = '#000'; g.fillRect(w * .16, -60, 30, 62); g.restore(); g.lineWidth = 3; g.strokeStyle = P.tinta; g.stroke();
  circ(g, 0, -h * .38, w * .18, sk.c3, 2.6); circ(g, -w * .05, -h * .42, w * .05, '#fff');
}
/** Cohete entero: tramos de abajo hacia arriba. El origen es la base de la cápsula. */
function cohete(g, id, tramos, fuego, t, estela) {
  const sk = NAVES[id] || NAVES.ceiba; let y = 0;
  for (let i = tramos - 1; i >= 0; i--) { const w = 22 + (tramos - 1 - i) * 5, h = 30 + (tramos - 1 - i) * 7; g.save(); g.translate(0, y); if (i === 0) { const f = w / 2; forma(g, [-f, h * .45, -f - 13, h + 7, -f, h], sk.c2, 3); forma(g, [f, h * .45, f + 13, h + 7, f, h], sk.c2, 3); } cuerpo(g, sk, w, h); g.restore(); y += h; if (i === 0 && fuego) { g.save(); g.translate(0, y + 5); llama(g, w * .7, 30 + fuego * 30, t, estela); g.restore(); } if (i === 0) forma(g, [-w * .3, y, -w * .4, y + 6, w * .4, y + 6, w * .3, y], P.tinta); }
  punta(g, sk, tramos ? 22 : 24);
}
/** Nave de crucero (órbita, campo, acople): compacta, mirando hacia arriba. */
function crucero(g, id, fuego, t, estela) {
  const sk = NAVES[id] || NAVES.ceiba; if (fuego) { g.save(); g.translate(0, 21); llama(g, 13, 16 + fuego * 18, t, estela); g.restore(); }
  forma(g, [-9, 0, -25, 17, -23, 23, -9, 15], sk.c2, 3); forma(g, [9, 0, 25, 17, 23, 23, 9, 15], sk.c2, 3); g.save(); g.translate(0, -8); cuerpo(g, sk, 20, 27); punta(g, sk, 20); g.restore(); forma(g, [-6, 19, -8, 24, 8, 24, 6, 19], P.tinta);
}
/** Módulo de aterrizaje con patas. El origen es el centro; las patas tocan en y=26. */
function modulo(g, id, fuego, t, estela, paracaidas) {
  const sk = NAVES[id] || NAVES.ceiba;
  if (paracaidas) { g.strokeStyle = P.tinta; g.lineWidth = 1.6; for (const x of [-34, -12, 12, 34]) { g.beginPath(); g.moveTo(0, -26); g.lineTo(x, -92); g.stroke(); } g.beginPath(); g.moveTo(-40, -90); g.bezierCurveTo(-36, -140, 36, -140, 40, -90); g.quadraticCurveTo(20, -98, 0, -90); g.quadraticCurveTo(-20, -98, -40, -90); g.fillStyle = sk.c2; g.fill(); g.save(); g.clip(); g.fillStyle = sk.c1; g.fillRect(-14, -145, 28, 60); g.restore(); g.lineWidth = 3; g.stroke(); }
  if (fuego) { g.save(); g.translate(0, 14); llama(g, 13, 14 + fuego * 24, t, estela); g.restore(); }
  g.lineWidth = 4; g.strokeStyle = P.tinta; for (const s of [-1, 1]) { g.beginPath(); g.moveTo(s * 9, 6); g.lineTo(s * 21, 25); g.moveTo(s * 14, 26); g.lineTo(s * 28, 26); g.stroke(); }
  g.save(); g.translate(0, -8); cuerpo(g, sk, 30, 20); g.restore(); forma(g, [-6, 12, -9, 17, 9, 17, 6, 12], P.tinta); g.save(); g.translate(0, -8); punta(g, { ...sk, f: 1 }, 26); g.restore();
}
/* ---------- trajes ---------- */
const TRAJES = { coral: ['#f7edd3', '#ff6338', '#1d3b47'], cinta: ['#ffffff', '#ffcf00', '#17171c'], barro: ['#d98a5a', '#5a1b1f', '#55c1bb'], minero: ['#c5e23c', '#23262e', '#7f73f2'], buzo: ['#0e3160', '#ff4d78', '#6ed8ff'], ruana: ['#7a4a2b', '#f9ca4c', '#1c1206'], noche: ['#25164f', '#7af0cf', '#ff78c5'], tejido: ['#0a0a0a', '#ff2f8a', '#ffe500'] };
function astro(g, id, ang, t, mov) { // vista cenital
  const c = TRAJES[id] || TRAJES.coral, s = mov ? Math.sin(t * 11) * 5 : 0; g.save(); g.rotate(ang); g.lineJoin = 'round';
  forma(g, [-6 + s, -8, 4 + s, -8, 4 + s, -3, -6 + s, -3], c[1], 2.4); forma(g, [-6 - s, 3, 4 - s, 3, 4 - s, 8, -6 - s, 8], c[1], 2.4);
  if (id === 'ruana') forma(g, [-11, -12, 9, -13, 9, 13, -11, 12], c[0], 2.8); forma(g, [-13, -7, -3, -7, -3, 7, -13, 7], c[1], 2.6); circ(g, 0, 0, 9, c[0], 2.8); g.beginPath(); g.ellipse(3.5, 0, 4.2, 6, 0, 0, TAU); g.fillStyle = c[2]; g.fill(); g.lineWidth = 2; g.stroke(); circ(g, 4.6, -2.4, 1.3, '#fff'); g.restore();
}

/* ---------- planetas en 3D: un sombreador con medias tintas de imprenta ---------- */
const Globo = (() => {
  let gl = null, cv = null, pr = null, u = {}, falla = false; const cache = {};
  const VS = 'attribute vec2 p;varying vec2 v;void main(){v=p;gl_Position=vec4(p,0.,1.);}';
  const FS = `precision highp float;varying vec2 v;uniform vec3 c1,c2,c3,c4,tn;uniform float t,sem,tipo,luz,ani,px,atm,emi;
float h(vec3 p){p=fract(p*.3183+.1+sem*.013);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fb(vec3 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*n(p);p=p*2.03+7.;a*=.5;}return s;}
float f3(vec3 p){return n(p)*.55+n(p*2.03+7.)*.28+n(p*4.1+3.)*.17;}
float cr(vec3 p){float m=1.;vec3 b=floor(p);for(int i=-1;i<2;i++)for(int j=-1;j<2;j++)for(int k=-1;k<2;k++){vec3 c=b+vec3(i,j,k);float r=h(c);vec3 q=c+vec3(r,h(c+3.),h(c+9.));m=min(m,length(p-q)/(.25+.5*r));}return m;}
vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
vec3 gi(vec3 N){float s=sin(t),c=cos(t);return vec3(N.x*c+N.z*s,N.y,-N.x*s+N.z*c);}
void main(){vec2 q=v*1.62;float r=length(q);vec3 col=vec3(0.);float al=0.;vec3 L=normalize(vec3(cos(luz)*.8,.45,sin(luz)*.7+.35));vec2 fr=gl_FragCoord.xy/px;fr=mat2(.707,-.707,.707,.707)*fr;float pt=length(fract(fr)-.5);
if(ani>.5){float y=(q.y+q.x*.28)*3.1;float x=q.x-q.y*.28;float ra=length(vec2(x,y));if(ra>1.18&&ra<1.6&&(q.y+q.x*.28<0.||r>1.)){float b=step(.45,fract(ra*9.));col=mix(c2,c3,b);/* sombra del planeta sobre el anillo */float so=dot(q,normalize(L.xy))<0.&&abs(dot(q,vec2(-L.y,L.x)/length(L.xy)))<1.?1.:0.;if(so>.5&&pt<.36)col=mix(tn,col,.15);al=1.;if(ra<1.21||ra>1.57||abs(ra-1.4)<.012)col=tn;}}
if(r<1.&&al<.5){float z=sqrt(1.-r*r);vec3 N=vec3(q,z);vec3 p=gi(N);float f;vec3 b;float ro=.8,re=.5,fq=5.,oc=1.,hie=0.,noc=0.;
if(tipo<.5){f=fb(p*2.1+sem);b=f>.53?(f>.63?c4:c2):(f>.49?c3:c1);if(f<=.49){ro=.28;re=0.;}else{b*=.86+.3*n(p*9.);noc=smoothstep(.62,.7,n(p*21.))*step(.5,n(p*5.+3.));}
float nb=fb(p*3.+vec3(t*.4,0.,9.)),ns=f3(gi(normalize(N+L*.07))*3.+vec3(t*.4,0.,9.));if(ns>.63)b*=.72;if(nb>.6){b=vec3(1.);ro=.9;re=.35;noc=0.;}}
else if(tipo<1.5){f=fb(p*2.4);float k=cr(p*3.2);b=f>.52?c1:c2;if(k<.8){b=c3;oc=.6+.4*k;}if(k>.8&&k<.98)b=c4;re=.75;fq=8.;}
else if(tipo<2.5){f=fb(p*1.8+vec3(0.,sem,0.));b=f>.55?c1:f>.45?c2:c3;if(abs(p.y)>.87+.08*f){b=c4;ro=.5;}float k=abs(fb(p*4.)-.5);if(k<.018){b=c3;oc=.7;}re=.8;fq=7.;}
else if(tipo<3.5){float k=1.;for(int i=0;i<4;i++){float w=abs(n(p*(2.2+float(i)*1.7)+float(i)*4.)-.5);k=min(k,w*(1.+float(i)*.4));}f=fb(p*3.);b=f>.55?c2:c1;if(k<.02)b=c3;ro=.32;re=.45;hie=1.;}
else if(tipo<4.5){f=p.y*6.+fb(p*vec3(1.5,5.,1.5))*3.;float m=fract(f*.5);b=m<.35?c1:m<.6?c2:m<.85?c3:c4;re=.12;}
else{float g1=abs(fract(p.x*3.+fb(p*2.))-.5),g2=abs(fract(p.y*4.+fb(p*2.+5.))-.5);f=min(g1,g2);b=f<.05?c3:(fb(p*2.)>.5?c1:c2);if(cr(p*2.6)<.3)b=c4;re=.3;ro=.45;}
/* mapa de normales: el relieve inclina la superficie */
vec3 T1=normalize(vec3(N.z,0.,-N.x)+vec3(1e-4,0.,0.)),T2=cross(N,T1);float e=.035,h0=f3(p*fq);vec3 M=normalize(N-re*(T1*(f3(gi(normalize(N+T1*e))*fq)-h0)+T2*(f3(gi(normalize(N+T2*e))*fq)-h0))*5.);
float d0=dot(N,L),d=mix(dot(M,L),d0,.35);if(hie>.5)d=(d+.3)/1.3;if(emi>.5){d=.6+.4*z;b=mix(b,c3,.35*f3(p*9.));}
vec3 lu=mix(vec3(1.06,1.03,.97),vec3(1.1,.62,.42),atm*smoothstep(.4,.0,d0)*(1.-emi));col=b*lu*(.72+.42*smoothstep(-.1,.9,d))*oc;
/* rugosidad: el mar y el hielo brillan, la roca no */vec3 H=normalize(L+vec3(0.,0.,1.));float a2=ro*ro*ro*ro,nh=max(dot(M,H),0.),dd=nh*nh*(a2-1.)+1.;float sp=a2/(3.14*dd*dd+.001)*max(d0,0.)*.16;if(emi<.5)col+=vec3(1.,.96,.86)*min(sp,.8);
col+=c1*hie*.22*smoothstep(-.35,.3,d0)*(1.-smoothstep(.1,.7,d0));/* luz que atraviesa el hielo */
float so=smoothstep(.42,-.12,d)*(1.-emi);if(pt<so*.78)col=mix(tn,b,.12+.1*atm*z);if(d0<-.06&&noc>0.)col=mix(col,vec3(1.,.82,.4),noc);
col=mix(col,mix(c1,vec3(.75,.92,1.),.5),atm*pow(1.-z,2.6)*smoothstep(-.25,.5,d0)*.75*(1.-emi));/* borde de aire */
vec3 g=aces(pow(col,vec3(2.2))*.95);col=mix(col,pow(g,vec3(.4545)),.65);if(z<.2)col=tn;al=1.;}
else if(al<.5&&(atm>.05||emi>.5)){float h=(r-1.)/.2;float k=exp(-h*3.4)*smoothstep(1.3,.5,h);float la=emi>.5?1.:smoothstep(-.5,.7,dot(q/r,L.xy));al=k*la*(emi>.5?.8:.6*atm);col=emi>.5?c3:mix(c1,vec3(.8,.95,1.),.45);}
gl_FragColor=vec4(col*al,al);}`;
  function ini() {
    try { cv = lienzo(512, 512); gl = cv.getContext('webgl', { premultipliedAlpha: true, preserveDrawingBuffer: true, antialias: false }); if (!gl) throw 0;
      const s = (t, x) => { const o = gl.createShader(t); gl.shaderSource(o, x); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(o)); return o; };
      pr = gl.createProgram(); gl.attachShader(pr, s(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, s(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr); gl.useProgram(pr);
      const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.bindAttribLocation(pr, 0, 'p'); gl.vertexAttribPointer(gl.getAttribLocation(pr, 'p'), 2, gl.FLOAT, false, 0, 0);
      for (const k of ['c1', 'c2', 'c3', 'c4', 'tn', 't', 'sem', 'tipo', 'luz', 'ani', 'px', 'atm', 'emi']) u[k] = gl.getUniformLocation(pr, k);
      cv.addEventListener('webglcontextlost', e => { e.preventDefault(); falla = true; });
    } catch (e) { falla = true; if (window.__ver) console.warn('Globo', e); }
  }
  const rgb = h => [1, 3, 5].map(i => parseInt(h.substr(i, 2), 16) / 255);
  function pinta(m, giro, lado, luz) { // devuelve un lienzo con el planeta; el radio es lado/3.24
    if (!gl && !falla) ini();
    if (falla) { const c = lienzo(lado, lado), g = c.getContext('2d'), r = lado / 3.24; circ(g, lado / 2, lado / 2, r, m.c[0], r * .06); g.save(); g.clip(); g.fillStyle = m.c[1]; for (let i = 0; i < 6; i++) { g.beginPath(); g.ellipse(lado / 2 + Math.sin(i * 9 + giro) * r, lado / 2 + Math.cos(i * 5) * r * .7, r * .35, r * .16, 0, 0, TAU); g.fill(); } g.fillStyle = trama(g, P.tinta, 1.6, 4); g.fillRect(lado / 2 + r * .2, 0, r, lado); g.restore(); return c; }
    if (cv.width !== lado) { cv.width = cv.height = lado; } gl.viewport(0, 0, lado, lado); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
    m.c.forEach((c, i) => gl.uniform3fv(u['c' + (i + 1)], rgb(c))); gl.uniform3fv(u.tn, rgb(P.tinta)); gl.uniform1f(u.t, giro); gl.uniform1f(u.sem, m.sem || 1); gl.uniform1f(u.tipo, m.t); gl.uniform1f(u.luz, luz == null ? .4 : luz); gl.uniform1f(u.ani, m.ani ? 1 : 0); gl.uniform1f(u.atm, Math.min(1, m.atm || (m.t === 4 ? .7 : 0))); gl.uniform1f(u.emi, m.id === 'sol' || m.id === 'roja' ? 1 : 0); gl.uniform1f(u.px, Math.max(3, lado / 95)); gl.drawArrays(gl.TRIANGLES, 0, 3); return cv;
  }
  /** Copia guardada, para usar en los vuelos sin volver a calcular. */
  function foto(m, lado) { const k = m.id + '_' + lado + P.tinta; if (cache[k]) return cache[k]; const c = lienzo(lado, lado); c.getContext('2d').drawImage(pinta(m, 1.2 + (m.sem || 0), lado), 0, 0); const ks = Object.keys(cache); if (ks.length > 24) delete cache[ks[0]]; return cache[k] = c; }
  return { pinta, foto };
})();
const planeta = (g, m, x, y, r, lado) => { const q = r * 1.62; g.drawImage(Globo.foto(m, r > 130 ? 768 : lado || 256), x - q, y - q, q * 2, q * 2); };

/* ---------- cielo ---------- */
const cielos = {};
function cielo(g, w, h, dx, dy, prof) { // estrellas de papel recortado sobre una nebulosa impresa, en un mosaico que se repite
  if (Luz.vuelo && g === Luz.g) return Luz.fondo({ dx: dx * (prof || .3), dy: dy * (prof || .3), t: Luz.t });
  const k = P.noche + P.a; let c = cielos[k];
  if (!c) { c = cielos[k] = lienzo(1024, 1024); const q = c.getContext('2d'), z = azar(k); q.fillStyle = P.noche; q.fillRect(0, 0, 1024, 1024); Luz.nebulosa(q); for (let i = 0; i < 340; i++) { const x = z() * 1010 + 7, y = z() * 1010 + 7, r = z.e(.7, 2); q.fillStyle = z() < .15 ? P.a : z() < .3 ? P.b : P.papel; q.globalAlpha = z.e(.35, .95); if (r > 1.7) { q.fillRect(x - 4, y - .7, 8, 1.4); q.fillRect(x - .7, y - 4, 1.4, 8); } else { q.beginPath(); q.arc(x, y, r, 0, TAU); q.fill(); } } }
  g.fillStyle = P.noche; g.fillRect(0, 0, w, h); const M = 1024, ox = -(((dx * (prof || .3)) % M) + M) % M, oy = -(((dy * (prof || .3)) % M) + M) % M; for (let x = ox; x < w; x += M) for (let y = oy; y < h; y += M) g.drawImage(c, x, y);
}

/* ---------- escenas de las viñetas ---------- */
function escena(cv, tipo, tp, sem, hora) {
  const w = cv.width, h = cv.height, m = MUNDOS[ORDEN[tp]] || MUNDOS.tierra, d = { sem: sem || 1, hora }; if (tipo === 'nave' || tipo === 'sala' || tipo === 'red') Object.assign(d, { fijo: 1 }); else Object.assign(d, { m, hz: h * (tipo === 'cayo' || tipo === 'muelle' ? .6 : .74), pai: tipo === 'cayo' || tipo === 'muelle' ? .3 : 1.1, dx: (sem || 0) * 190 });
  if (!Luz.lamina(cv, d, g => pintaEscena(g, w, h, tipo, tp, sem, true))) pintaEscena(cv.getContext('2d'), w, h, tipo, tp, sem, false);
}
function pintaEscena(g, w, h, tipo, tp, sem, luz) {
  const u = Math.min(w, h) / 100, z = azar(sem || 1), m = MUNDOS[ORDEN[tp]] || MUNDOS.tierra; g.setTransform(1, 0, 0, 1, 0, 0); g.lineJoin = 'round'; g.lineCap = 'round';
  const suelo = (y, col, amp, sm) => { const f = ruido1(sm), p = [0, h]; for (let i = 0; i <= 24; i++) p.push(w * i / 24, y - f(i * .55) * amp); p.push(w, h); forma(g, p, col, 2.2 * u); };
  const persona = (x, y, s, c, casco) => { g.save(); g.translate(x, y); g.scale(s, s); forma(g, [-4, 0, -3, -9, 3, -9, 4, 0, 1, 0, 0, -5, -1, 0], P.tinta); forma(g, [-4.5, -8, -4, -18, 4, -18, 4.5, -8], c, 1.4); circ(g, 0, -22, 4.4, casco ? P.papel : '#9a5a3a', 1.4); if (casco) { g.fillStyle = P.tinta; g.beginPath(); g.ellipse(1.2, -22, 2.6, 2.4, 0, 0, TAU); g.fill(); } g.restore(); };
  if (tipo === 'muelle') { // el faro, el muelle y La Terca
    if (!luz) { [P.c, P.a, P.noche].forEach((c, i) => { g.fillStyle = c; g.fillRect(0, h * (.62 - (i + 1) * .21), w, h * .22); }); circ(g, w * .5, h * .55, 13 * u, P.papel); g.fillStyle = P.b; g.fillRect(0, h * .6, w, h * .4); g.fillStyle = P.tinta; g.fillRect(0, h * .6, w, 1.2 * u); g.fillStyle = P.papel; for (let i = 0; i < 16; i++) g.fillRect(z() * w, h * (.63 + z() * .3), 8 * u * z(), .9 * u); }
    const fx = w * .8, fy = h * .74; g.fillStyle = P.c; g.globalAlpha = .3; g.beginPath(); g.moveTo(fx, fy - 54 * u); g.lineTo(-w * .1, fy - 74 * u); g.lineTo(-w * .1, fy - 40 * u); g.fill(); g.globalAlpha = 1; if (luz) Luz.foco(g, fx, fy - 54 * u, 40 * u, '#ffe08a', 1);
    forma(g, [w * .56, h, w * .6, fy + 8 * u, fx - 12 * u, fy - 2 * u, fx + 14 * u, fy - 3 * u, w + 9, fy + 5 * u, w + 9, h], P.suelo, 2.2 * u); g.save(); g.translate(fx, fy); g.scale(u, u); forma(g, [-9, 2, -6, -46, 6, -46, 9, 2], P.papel, 2); forma(g, [-8.1, -13, -7.2, -25, 7.2, -25, 8.1, -13], P.a, 2); forma(g, [-8, -46, 8, -46, 8, -49, -8, -49], P.tinta, 1); forma(g, [-5, -49, -5, -58, 5, -58, 5, -49], P.c, 2); forma(g, [-7, -58, 7, -58, 0, -65], P.a, 2); forma(g, [-2.6, 2, -2.6, -6, 2.6, -6, 2.6, 2], P.tinta, 1); g.restore();
    for (let x = w * .2; x < w * .64; x += 13 * u) forma(g, [x, h * .83, x + 2.6 * u, h * .83, x + 2.6 * u, h * .98, x, h * .98], '#6f4a28', 1.4 * u); forma(g, [w * .15, h * .8, w * .68, h * .8, w * .7, h * .85, w * .15, h * .85], '#a9743f', 2 * u); persona(w * .52, h * .8, u * .72, P.c); persona(w * .58, h * .8, u * .56, P.a);
    g.save(); g.translate(w * .2, h * .79); g.scale(u * .9, u * .9); g.lineWidth = 1.2; g.strokeStyle = P.tinta; g.beginPath(); g.moveTo(16, 1); g.quadraticCurveTo(26, 8, 32, 4); g.stroke(); forma(g, [-20, 0, 19, -2, 13, 12, -14, 12], P.a, 2.2); forma(g, [-20, 0, 19, -2, 17.6, 2, -18.6, 4], P.papel, 1.8); forma(g, [-10, -1, -10, -14, 2, -14, 5, -1], P.b, 2.2); forma(g, [-7, -4, -7, -10, -1, -10, 1, -4], P.papel, 1.6); g.restore();
  } else if (tipo === 'cayo') { // la costa y la plataforma, con la ceiba
    if (!luz) { const gr = [P.c, P.a, P.noche]; gr.forEach((c, i) => { g.fillStyle = c; g.fillRect(0, h * (.62 - (i + 1) * .21), w, h * .22); }); g.fillStyle = gr[2]; g.fillRect(0, 0, w, h * .1); g.fillStyle = trama(g, P.a, 1.4 * u, 2.6 * u | 0 || 3); g.fillRect(0, h * .1, w, h * .12); circ(g, w * .72, h * .55, 15 * u, P.papel);
    g.fillStyle = P.b; g.fillRect(0, h * .6, w, h * .4); g.fillStyle = P.tinta; g.fillRect(0, h * .6, w, 1.4 * u); g.fillStyle = P.papel; for (let i = 0; i < 16; i++) g.fillRect(z() * w, h * (.63 + z() * .3), 8 * u * z(), .9 * u); }
    suelo(h * .9, P.suelo, 12 * u, 5); g.save(); g.translate(w * (w > h * 1.3 ? .54 : .3), h * .82); g.scale(u * .62, u * .62); g.lineWidth = 2.4; g.strokeStyle = P.tinta; for (let y = 0; y > -78; y -= 13) { g.strokeRect(20, y - 13, 12, 13); g.beginPath(); g.moveTo(20, y); g.lineTo(32, y - 13); g.stroke(); } g.translate(0, -68); cohete(g, 'ceiba', 2, 0, 0); g.restore();
    g.save(); g.translate(w * .8, h * .86); g.scale(u, u); forma(g, [-5, 2, -2, -20, -3, -30, 3, -30, 2, -20, 6, 2], P.papel, 1.8); for (const [x, y, r] of [[-15, -33, 9], [0, -40, 12], [15, -33, 9], [-7, -31, 7], [9, -30, 7]]) circ(g, x, y, r, '#1f6f55', 1.8); g.restore();
  } else if (tipo === 'nave' || tipo === 'sala') { // adentro: ventana grande y consola
    g.fillStyle = P.noche; g.fillRect(0, 0, w, h); g.save(); g.beginPath(); if (tipo === 'nave') g.ellipse(w * .5, h * .42, w * .4, h * .34, 0, 0, TAU); else g.rect(w * .08, h * .1, w * .84, h * .5); g.save(); g.clip(); cielo(g, w, h, sem * 40, 0, 1); planeta(g, m, w * (.35 + z() * .35), h * .52, h * .26, 256); g.restore(); g.lineWidth = 5 * u; g.strokeStyle = P.papel; g.stroke(); g.lineWidth = 2 * u; g.strokeStyle = P.tinta; g.stroke(); g.restore();
    g.fillStyle = trama(g, P.b, 1.1 * u, 3 * u | 0 || 3); g.globalAlpha = .35; g.fillRect(0, h * .72, w, h * .3); g.globalAlpha = 1; forma(g, [0, h, 0, h * .84, w * .16, h * .74, w * .84, h * .74, w, h * .84, w, h], P.b, 2 * u); for (let i = 0; i < 12; i++) { const x = w * (.18 + i * .058), y = h * (.8 + (i % 3) * .05); i % 4 ? circ(g, x, y, 1.9 * u, i % 3 ? P.c : P.a, u) : forma(g, [x - 5 * u, y - 2.5 * u, x + 5 * u, y - 2.5 * u, x + 5 * u, y + 2.5 * u, x - 5 * u, y + 2.5 * u], P.papel, u); }
  } else if (tipo === 'red') { // el nodo de las Hilanderas
    cielo(g, w, h, 0, sem * 90, 1); g.save(); g.translate(w / 2, h / 2); for (let i = 0; i < 13; i++) { const a = i / 13 * TAU, x = Math.cos(a) * w, y = Math.sin(a) * h; g.lineWidth = (i % 3 + 1) * u; g.strokeStyle = [P.a, P.b, P.papel][i % 3]; g.beginPath(); g.moveTo(Math.cos(a) * 18 * u, Math.sin(a) * 18 * u); g.quadraticCurveTo(Math.cos(a + .6) * w * .3, Math.sin(a + .6) * h * .3, x, y); g.stroke(); for (let k = 1; k < 4; k++) circ(g, Math.cos(a + .42 - k * .1) * (18 * u + k * 13 * u), Math.sin(a + .42 - k * .1) * (18 * u + k * 13 * u), 2.2 * u, P.c, u); } circ(g, 0, 0, 20 * u, P.papel, 2.4 * u); circ(g, 0, 0, 13 * u, P.a, 2 * u); circ(g, 0, 0, 5 * u, P.tinta); g.restore();
  } else { // superficie del mundo
    if (luz) { } else if (m.atm > .2) { g.fillStyle = m.cielo || P.c; g.fillRect(0, 0, w, h); g.fillStyle = trama(g, P.papel, 1.2 * u, 3 * u | 0 || 3); g.globalAlpha = .5; g.fillRect(0, h * .32, w, h * .4); g.globalAlpha = 1; } else cielo(g, w, h, sem * 70, 0, 1);
    const v = MUNDOS[m.vec]; if (v) planeta(g, v, w * (.25 + z() * .5), h * .3, h * .17, 256); if (!luz) suelo(h * .74, P.noche, 24 * u, sem + 3); suelo(h * .84, m.c[1], 14 * u, sem + 9); suelo(h * .95, m.c[0], 10 * u, sem + 20);
    if (tipo === 'colonia') { for (let i = 0; i < 4; i++) { const x = w * (.16 + i * .22), r = (9 + z() * 7) * u; g.beginPath(); g.arc(x, h * .86, r, Math.PI, 0); g.closePath(); g.fillStyle = i % 2 ? P.papel : P.b; g.fill(); g.lineWidth = 1.8 * u; g.strokeStyle = P.tinta; g.stroke(); for (let k = 0; k < 3; k++) { g.fillStyle = P.c; g.fillRect(x - r * .5 + k * r * .4, h * .86 - r * .45, r * .2, r * .22); } } }
    else { g.save(); g.translate(w * .7, h * .8); g.scale(u * .55, u * .55); modulo(g, S.puesto.nave, 0, 0); g.restore(); } persona(w * .3, h * .93, u * 1.05, P.a, m.atm < 1); if (z() > .4) persona(w * .42, h * .91, u * .9, P.b, m.atm < 1);
  }
}

/* ---------- retratos: tinta gruesa y manchas negras ---------- */
function retrato(id, gesto, edad) {
  const T = P.tinta, f = { ines: P.b, teo: P.c, noor: P.a, kenji: P.papel, lia: P.c, tilde: P.noche, brandt: P.noche, hil: P.noche, lento: P.b, tu: P.a, cira: P.b, nilo: P.c, cirita: P.a }[id] || P.b;
  const tr = '<pattern id="pt' + id + '" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx="3" cy="3" r="1.5" fill="' + T + '"/></pattern>';
  const O = (d, c, w) => '<path d="' + d + '" fill="' + (c || 'none') + '" stroke="' + T + '" stroke-width="' + (w == null ? 3 : w) + '" stroke-linejoin="round" stroke-linecap="round"/>', M = d => O(d, T, 0), Som = d => '<path d="' + d + '" fill="url(#pt' + id + ')" opacity=".6"/>';
  const ojos = (y, sep, c) => { const a = 50 - sep, b = 50 + sep, e = (x, s) => gesto === 'alegre' ? O('M' + (x - 5) + ' ' + (y + 1) + 'q5 -7 10 0', 0, 3) : O('M' + (x - 6) + ' ' + y + 'q6 ' + (gesto === 'sorpresa' ? -9 : -5) + ' 12 0q-6 ' + (gesto === 'sorpresa' ? 9 : 4) + ' -12 0z', '#fff', 2) + '<circle cx="' + (x + s) + '" cy="' + y + '" r="' + (gesto === 'sorpresa' ? 2.2 : 2.7) + '" fill="' + (c || T) + '"/>'; return e(a, 1) + e(b, 1); };
  const cejas = (y, sep, w) => { const k = gesto === 'serio' ? 3 : gesto === 'triste' ? -4 : 0, s = gesto === 'sorpresa' ? -4 : 0; return O('M' + (50 - sep - 7) + ' ' + (y + s) + 'L' + (50 - sep + 6) + ' ' + (y + s + k), 0, w) + O('M' + (50 + sep - 6) + ' ' + (y + s + k) + 'L' + (50 + sep + 7) + ' ' + (y + s), 0, w); };
  const boca = y => gesto === 'alegre' ? O('M41 ' + y + 'q9 10 18 0q-9 3 -18 0z', '#fff', 2.4) : gesto === 'sorpresa' ? O('M47 ' + (y + 1) + 'a3.4 4 0 1 0 7 0a3.4 4 0 1 0 -7 0z', T, 1) : gesto === 'triste' ? O('M43 ' + (y + 4) + 'q7 -6 14 0', 0, 3) : O('M43 ' + y + 'l13 ' + (gesto === 'serio' ? 0 : -1) , 0, 3);
  const nariz = O('M51 50l-4 9h6', 0, 2.2), cuello = (p, r) => O('M40 68v14h20v-14z', p, 3) + Som('M40 72h20v8h-20z') + r;
  const cara = (p, d) => O(d || 'M29 40q0 -22 21 -22t21 22q0 18 -8 27q-7 7 -13 7t-13 -7q-8 -9 -8 -27z', p), somb = Som('M58 22q13 6 13 20q0 17 -8 25q-5 5 -10 6q8 -14 5 -51z');
  let q = '';
  if (id === 'ines') q = O('M24 60q-8 -46 26 -46t26 46l-6 12h-40z', T) + cuello('#8a4f31', O('M12 100q2 -22 28 -22l10 8l10 -8q26 0 28 22z', P.a)) + cara('#8a4f31') + somb + O('M27 42q2 -26 23 -26q22 0 24 27q-9 -3 -14 -14q-12 11 -33 13z', T) + ojos(45, 10) + cejas(37, 10, 4) + nariz + boca(65) + O('M66 52l5 8', 0, 2) + '<circle cx="28" cy="56" r="3" fill="' + P.c + '" stroke="' + T + '" stroke-width="2"/>';
  else if (id === 'teo') q = cuello('#e0a878', O('M8 100q4 -24 32 -22l10 6l10 -6q28 -2 32 22z', P.b) + O('M34 80l4 20M66 80l-4 20', 0, 4)) + cara('#e0a878', 'M27 38q0 -20 23 -20t23 20q0 20 -7 29q-6 8 -16 8t-16 -8q-7 -9 -7 -29z') + somb + O('M27 50q3 10 9 12q14 -5 28 0q7 -3 9 -12q1 20 -8 24q-15 9 -30 0q-9 -5 -8 -24z', '#5a2d1a') + O('M23 34q3 -20 27 -20t27 20q-27 -8 -54 0z', P.a) + O('M20 35q30 -9 60 0l-2 5q-28 -8 -56 0z', T) + ojos(46, 10) + cejas(39, 10, 5) + nariz + (gesto === 'alegre' ? O('M42 65q8 7 16 0z', '#fff', 2) : O('M43 66h14', 0, 3));
  else if (id === 'noor') q = O('M20 100q-4 -34 8 -58q4 -30 22 -30t23 30q12 24 8 58z', P.b) + Som('M58 14q14 8 15 28q12 24 8 58h-14z') + cara('#c98d63', 'M33 42q0 -18 17 -18t17 18q0 16 -6 24q-5 7 -11 7t-11 -7q-6 -8 -6 -24z') + O('M33 44q2 -20 17 -20t17 20q-6 -13 -17 -13t-17 13z', P.papel) + ojos(47, 8) + cejas(40, 8, 3) + nariz + boca(65) + O('M34 47a8 7 0 1 0 15 0a8 7 0 1 0 -15 0zM52 47a8 7 0 1 0 15 0a8 7 0 1 0 -15 0z', 0, 2) + O('M31 72q19 20 38 0l8 28h-54z', P.b);
  else if (id === 'kenji') q = cuello('#efc79f', O('M10 100q4 -20 30 -22l10 10l10 -10q26 2 30 22z', P.noche) + O('M40 78l10 22l10 -22', P.papel)) + cara('#efc79f') + somb + O('M26 46q-6 -34 24 -34q31 0 24 35l-6 -14q-8 2 -12 -5q-6 9 -24 6z', '#d9d9de') + O('M24 45q-3 -9 -1 -16M76 45q3 -9 1 -16', 0, 2) + ojos(46, 10) + cejas(38, 10, 3) + nariz + boca(65) + O('M70 48q8 -2 6 8q-2 6 -6 4', P.a, 2.4) + O('M62 24l8 -4M40 22l-7 -5', 0, 2);
  else if (id === 'lia') { const e = edad || 0; q = (e < 1 ? O('M16 52q-9 -9 1 -17q8 4 12 12zM84 52q9 -9 -1 -17q-8 4 -12 12z', T) : O('M22 ' + (e > 1 ? 58 : 80) + 'q-6 -46 28 -46t28 46l-7 8h-42z', T)) + cuello('#b5764a', O('M12 100q4 -20 30 -22l8 6l8 -6q26 2 30 22z', e ? P.a : P.c) + (e > 1 ? O('M28 82l8 18M72 82l-8 18', 0, 4) : '')) + cara('#b5764a', e < 1 ? 'M27 42q0 -22 23 -22t23 22q0 18 -10 26q-6 6 -13 6t-13 -6q-10 -8 -10 -26z' : 0) + somb + O('M26 42q0 -27 24 -27t24 27q-8 -10 -14 -12q-14 8 -34 12z', T) + (e > 1 ? O('M58 18q8 6 10 14', 0, 4).replace('stroke="' + T, 'stroke="#e8e8ee') : '') + ojos(47, 11) + cejas(38, 11, 3.4) + nariz + boca(65) + (e < 1 ? O('M35 57l1 0M39 59l1 0M61 59l1 0M65 57l1 0', 0, 2.4) : '') + O('M22 44q0 -30 28 -30t28 30', 0, 4) + O('M18 42h8v14h-8zM74 42h8v14h-8z', P.b, 3); }
  else if (id === 'brandt') q = cuello('#e9c2ad', O('M8 100q4 -22 32 -24l10 14l10 -14q28 2 32 24z', T) + O('M44 82l6 7l6 -7l-3 18h-6z', P.a, 2)) + cara('#e9c2ad', 'M30 38q0 -20 20 -20t20 20q0 20 -5 30q-6 9 -15 9t-15 -9q-5 -10 -5 -30z') + somb + O('M28 42q-4 -28 22 -28q27 0 22 28q-3 -13 -8 -17q-17 5 -28 -1q-6 6 -8 18z', '#f2f2ee') + ojos(45, 9, '#4a6a8a') + cejas(38, 9, 3) + nariz + boca(66) + O('M36 56q-2 6 1 10M64 56q2 6 -1 10', 0, 1.8);
  else if (id === 'cira') q = cuello('#8a4f31', O('M10 100q3 -23 30 -23l10 8l10 -8q27 0 30 23z', P.c)) + cara('#8a4f31') + somb + ojos(47, 10) + cejas(40, 10, 3) + nariz + boca(66) + O('M36 55q-3 3 -2 7M64 55q3 3 2 7M40 72q10 4 20 0', 0, 1.8) + O('M26 42q0 -14 12 -18q12 5 24 0q12 4 12 18q-5 -8 -12 -10q-12 4 -24 0q-7 2 -12 10z', '#ececec') + O('M12 33q8 -8 18 -9q4 -14 20 -14t20 14q10 1 18 9q-18 -6 -38 -6t-38 6z', P.papel) + O('M30 24q20 -5 40 0', 0, 4);
  else if (id === 'nilo') { const e = edad == null ? 1 : edad; q = cuello('#6e3d24', O('M' + (e ? 8 : 18) + ' 100q4 -22 32 -22l' + (e ? 10 : 4) + ' 7l' + (e ? 10 : 4) + ' -7q28 0 32 22z', P.b) + O('M50 84v16', 0, 3)) + cara('#6e3d24', e ? 'M28 39q0 -21 22 -21t22 21q0 19 -7 28q-6 8 -15 8t-15 -8q-7 -9 -7 -28z' : 'M29 42q0 -22 21 -22t21 22q0 16 -7 23q-6 7 -14 7t-14 -7q-7 -7 -7 -23z') + somb + O('M27 40q-3 -26 23 -26t23 26q-4 -10 -11 -12q-12 3 -24 0q-7 2 -11 12z', T) + ojos(47, 10) + cejas(39, 10, e ? 4 : 3) + nariz + boca(65) + (e > 1 ? O('M31 58q3 16 19 17q16 -1 19 -17q-3 6 -8 7h-22q-5 -1 -8 -7z', '#d9d9d9', 2.4) + boca(68) : '') + (e ? '' : O('M46 71l3 -1', 0, 2)); }
  else if (id === 'cirita') q = cuello('#7d4629', O('M20 100q3 -20 26 -21l4 6l4 -6q23 1 26 21z', P.papel)) + '<circle cx="22" cy="34" r="12" fill="' + T + '"/><circle cx="78" cy="34" r="12" fill="' + T + '"/>' + cara('#7d4629', 'M29 42q0 -22 21 -22t21 22q0 16 -7 23q-6 7 -14 7t-14 -7q-7 -7 -7 -23z') + somb + O('M28 42q-2 -24 22 -24t22 24q-6 -12 -22 -12t-22 12z', T) + ojos(48, 10) + cejas(40, 10, 3) + nariz + boca(65) + O('M23 46q-2 -34 27 -34t27 34', 0, 4) + O('M18 42h9v14h-9zM73 42h9v14h-9z', P.c, 3);
  else if (id === 'tilde') { const k = gesto === 'alegre' ? 14 : gesto === 'serio' ? 2 : gesto === 'triste' ? -10 : gesto === 'sorpresa' ? 20 : 8; q = '<circle cx="50" cy="50" r="34" fill="' + P.papel + '" stroke="' + T + '" stroke-width="4"/>' + '<path d="M26 ' + (54) + 'C34 ' + (50 - k * 1.8) + ' 44 ' + (50 - k * 1.6) + ' 50 50S66 ' + (50 + k * 1.8) + ' 74 ' + (46) + '" fill="none" stroke="' + P.a + '" stroke-width="11" stroke-linecap="round"/>' + '<path d="M26 54C34 ' + (50 - k * 1.8) + ' 44 ' + (50 - k * 1.6) + ' 50 50S66 ' + (50 + k * 1.8) + ' 74 46" fill="none" stroke="' + T + '" stroke-width="2.4" stroke-dasharray="2 5" stroke-linecap="round"/>'; }
  else if (id === 'hil') { for (let i = 0; i < 7; i++) { const x = 14 + i * 12; q += '<path d="M50 14Q' + x + ' 30 ' + x + ' 100" fill="none" stroke="' + [P.a, P.b, P.c][i % 3] + '" stroke-width="4"/>'; for (let k = 0; k < 3; k++) q += '<circle cx="' + (x + (k === 0 ? (50 - x) * .16 : 0)) + '" cy="' + (44 + k * 18 + (i % 2) * 7) + '" r="' + (3.4 + (i * k) % 3) + '" fill="' + P.papel + '" stroke="' + T + '" stroke-width="2.4"/>'; } q += '<circle cx="50" cy="16" r="9" fill="' + P.papel + '" stroke="' + T + '" stroke-width="3"/>'; }
  else if (id === 'lento') q = O('M10 70q0 -48 40 -48t40 48q-10 -8 -16 4q-8 -12 -16 0q-8 -12 -16 0q-8 -12 -16 0q-6 -12 -16 -4z', P.papel) + Som('M56 24q34 6 34 46q-10 -8 -16 4q-8 -12 -14 -2z') + O('M26 76q-4 12 2 22M42 78q4 10 -2 22M58 78q-4 12 2 22M74 76q4 12 -2 22', 0, 4) + '<circle cx="50" cy="48" r="10" fill="' + P.a + '" stroke="' + T + '" stroke-width="3"/><circle cx="34" cy="54" r="4" fill="' + P.a + '"/><circle cx="67" cy="54" r="4" fill="' + P.a + '"/>';
  else q = O('M10 100q4 -28 40 -28t40 28z', P.papel) + O('M20 46a30 31 0 1 0 60 0a30 31 0 1 0 -60 0z', P.papel) + O('M28 46a22 20 0 1 0 44 0a22 20 0 1 0 -44 0z', T) + O('M36 38q6 -7 14 -7', 0, 4).replace('stroke="' + T, 'stroke="#fff');
  return '<svg viewBox="0 0 100 100" aria-hidden="true"><defs>' + tr + '</defs><rect width="100" height="100" fill="' + f + '"/><rect width="100" height="100" fill="url(#pt' + id + ')" opacity=".16"/>' + q + '</svg>';
}
