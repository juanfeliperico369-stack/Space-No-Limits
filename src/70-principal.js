/* Acciones, controles y el bucle principal. */
const ACC = {
  portada: () => ir('portada'), nombre: () => ir('nombre'), hub: () => { Juego.quita(); cierraD(); if (window.speechSynthesis) try { speechSynthesis.cancel(); } catch (e) { } ir('hub'); }, ajustes: () => ir('ajustes'), mapa: () => ir('mapa'), taller: () => ir('taller'), ceiba: () => ir('ceiba'), exped: () => ir('exped'), archivo: () => ir('archivo'), coleccion: () => ir('coleccion'), tienda: () => ir('tienda'),
  colonias: () => ir('colonia', S.colU || 'tierra'), colonia: m => ir('colonia', m),
  empieza() { S.director = ($('#nom').value || '').trim().slice(0, 18) || X('Comandante', 'Commander', 'Comandante', 'Commandant', 'Comandante'); guarda(); ir('nivel', 0); },
  isla: () => ir('isla'), noche: k => ir('noche', +k), decI(k) { const o = VUELO.g.dec.op[+k]; if (!o || S.isla.dec) return; S.isla.dec = +k + 1; S.afin[o.a]++; S.xp += 10; guarda(); responde(o.r); revisaLogros(); },
  retos: c => ir('retos', c), conCod() { const c = codigoR($('#cod').value); if (c) ir('retos', c); }, vuelaR() { VUELO = reto(RETO.reto); empiezaVuelo(); },
  comparte() { const k = RETO.reto, t = 'Space No Limits · ' + tituloR(k) + ' ' + k + ' · ' + num2(S.retos[k] || 0) + ' ' + T('puntos') + (ENLACES.jugar ? '\n' + ENLACES.jugar : ''); dialogo('<h2>' + T('comparte') + '</h2><textarea readonly id="part" aria-label="' + T('comparte') + '">' + esc(t) + '</textarea>' + B('copia', T('copiar'), 'gr', 'data-foco') + B('cierra', T('cerrar'), 'cl')); },
  nivel: n => ir('nivel', +n), linea: () => pasaLinea(), volar: () => empiezaVuelo(),
  pausa() { if (!Juego.f || Juego.f.fin) return; Juego.pausa = true; Son.empuje(0); dialogo('<h2>' + T('pausa') + '</h2><p class="gr2">' + T(Juego.f.guia) + '</p><div class="col">' + B('sigue', T('sigue'), 'gr', 'data-foco') + B('otraD', T('otra'), 'cl') + B('ayuD', T('ayuda') + ': ' + T('ay_' + S.aj.ayuda), 'cl') + B('hub', T('salir'), 'cl') + '</div>'); },
  sigue() { cierraD(); Juego.pausa = false; }, cierra: () => cierraD(),
  ayuD() { S.aj.ayuda = { no: 'timon', timon: 'total', total: 'no' }[S.aj.ayuda]; guarda(); ACC.pausa(); },
  otraD() { cierraD(); Juego.quita(); VUELO.intento = (VUELO.intento || 0) + 1; faseSiguiente(); }, otra() { VUELO.intento = (VUELO.intento || 0) + 1; faseSiguiente(); }, ayudame() { S.aj.ayuda = 'timon'; guarda(); ACC.otra(); },
  repite() { const v = VUELO; if (v.isla != null) { VUELO = { isla: v.isla, d: v.d, sem: v.sem, mundo: v.mundo, fases: v.fases, g: v.g }; return empiezaVuelo(); } if (v.nivel != null) { VUELO = { nivel: v.nivel, fases: v.fases, g: v.g }; empiezaVuelo(); } },
  siguiente() { const v = VUELO, i = v.nivel, sig = () => i === 99 ? (S.final ? ir('hub') : ir('final')) : ir('nivel', i + 1); v.pr && v.pr.nuevo ? (v.pr.nuevo = false, anuncio(sig)) : sig(); },
  trasAnuncio() { cierraD(); const f = SIGUE; SIGUE = null; f && f(); },
  dec(k) { const i = VUELO.nivel, o = VUELO.g.dec.op[+k]; if (!o || S.dec[i]) return; S.dec[i] = +k + 1; S.afin[o.a]++; S.xp += 10; guarda(); responde(o.r); revisaLogros(); },
  dil(k) { const s = EXP; if (!s || s.ya) return; s.ya = 1; k = +k; S.afin[s.dil.af[k]]++; S.siempre.sis.push({ s: s.nombre, k: s.dil.id, o: k, v: s.v }); if (S.siempre.sis.length > 200) S.siempre.sis.shift(); S.siempre.n++; guarda(); const t = Y(s.dil); responde(rellena(t[k ? 5 : 3], s.v) + '\n' + rellena(t[6], s.v)); aviso(T('colonizado')); revisaLogros(); },
  fin(k) { S.final = k; guarda(true); ir('epilogo', k); revisaLogros(); },
  signo(i) { const c = CON, q = c.q; if (c.no) return; const b = $$('.signo')[+i]; if (+i === q.buena) { c.no = 1; b.classList.add('si'); Son.toca('bien'); aviso(T('bien_c')); setTimeout(() => { c.no = 0; if (CON === c && pantalla === 'contacto') { c.n++; ronda(); } }, 750); } else { b.disabled = true; c.vidas--; Son.toca('mal'); vibra(40); if (c.vidas <= 0) { S.cuenta.caidas++; return ir('fallo', { motivo: 'm_contacto', minerales: 0 }); } aviso(T('mal_c')); const s = $('#ronda .sello'); s.textContent = (c.n + 1) + '/' + c.tot + ' · ' + '●'.repeat(c.vidas) + '○'.repeat(3 - c.vidas); } },
  sel(m) { selM = m; temporada(ORDEN.indexOf(m)); $$('.chips .chip').forEach(b => b.classList.toggle('on', b.dataset.a === 'sel:' + m)); ficha(); },
  busca(m) { const i = ORDEN.indexOf(m), k = [0, 1, 2, 3].find(j => !S.rec[i * 4 + j]); temporada(i); VUELO = { rec: k != null ? i * 4 + k : -1, d: lim(i / 10 + .05, 0, 1), sem: i * 9 + (k || 0) + S.cuenta.vuelos, mundo: MUNDOS[m], fases: [{ tipo: 'sup', mod: '' }], g: null }; empiezaVuelo(); },
  rutaN(o) { const c = costoRuta(selM, o); if (S.cred < c || S.rutas.some(r => r.includes(selM) && r.includes(o))) return; S.cred -= c; S.rutas.push([selM, o]); Son.toca('nudo'); guarda(); caja2(); ficha(); revisaLogros(); },
  lote(i) { selC = selC === +i ? null : +i; Son.toca('clic'); refCol(); const p = $('#pan'); if (selC != null && innerWidth < 900) p.scrollIntoView({ block: 'nearest', behavior: S.aj.quieto ? 'auto' : 'smooth' }); },
  pon(k) { const o = MODULOS[k], c = colonia(mCol); if (selC == null || c.r[selC] || S.cred < o.c || S.mat < o.k) return; S.cred -= o.c; S.mat -= o.k; c.r[selC] = k; selC = null; Son.toca('separa'); vibra(20); guarda(); caja2(); refCol(); },
  quita() { const c = colonia(mCol), k = c.r[selC]; if (!k) return; S.mat += Math.floor(MODULOS[k].k * .7); S.cred += Math.floor(MODULOS[k].c * .5); c.r[selC] = ''; selC = null; guarda(); caja2(); refCol(); },
  metaLista() { const id = S.meta; if (!id || !metaLista(id)) return; if (!VUELO || VUELO.meta !== id) { let n = 0; NIVELES.forEach((t, a) => t.forEach((l, b) => l.forEach(f => { if (f.mod === id) n = a * 10 + b; }))); VUELO = { nivel: n, fases: NIVELES[n / 10 | 0][n % 10], g: guion(n), i: 0, est: [], minerales: 0, perfectas: 0 }; } const c = colonia(METAS[id].m); VUELO.est.push(c.moral >= 65 ? 3 : c.moral >= 45 ? 2 : 1); VUELO.i++; faseSiguiente(); },
  suc(k) { const q = S.suceso; if (!q) return cierraD(); const o = SUCESOS[q.k][k], c = colonia(q.m); for (const r in o) r === 'moral' ? (c.moral = lim(c.moral + o[r], 0, 100), c.ev = lim((c.ev || 0) + o[r] / 2, -20, 20)) : S[r] = Math.max(0, S[r] + o[r]); S.suceso = null; cierraD(); guarda(); caja2(); refCol(); },
  mejora(k) { const c = costoMejora(k); if (S.mejoras[k] >= 8 || S.cred < c.cred || S.mat < c.mat) return; S.cred -= c.cred; S.mat -= c.mat; S.mejoras[k]++; Son.toca('bien'); guarda(); repinta('mejora:' + k); revisaLogros(); },
  pieza(id) { const p = PIEZAS.find(q => q.id === id); if (!p || tienePieza(p) || S.cred < p.c || S.mat < p.k || S.cien < p.n) return; S.cred -= p.c; S.mat -= p.k; S.cien -= p.n; S.sup[id] = 1; Son.toca('logro'); guarda(); repinta(); revisaLogros(); },
  pest(k) { pest = k; repinta('pest:' + k); }, pesA(k) { pesA = k; repinta('pesA:' + k); },
  usa(t, id) { S.puesto[t] = id; Son.toca('clic'); guarda(); aplicaAjustes(); temporada(tempActual()); repinta(); },
  compra(t, id) { const sku = t === 'todo' ? 'todo' : t + ':' + id; if (PUENTE && PUENTE.comprar) { try { PUENTE.comprar(sku.replace(':', '_')); return; } catch (e) { } } aviso(T('sin_tienda')); },
  zarpa() { const s = EXP; VUELO = { exp: s, d: s.d, sem: s.n, mundo: s.meta, fases: s.fases, g: null }; empiezaVuelo(); },
  sw(k) { S.aj[k] = !S.aj[k]; guarda(); aplicaAjustes(); const b = $('[data-a="sw:' + k + '"]'); b && b.setAttribute('aria-checked', S.aj[k]); if (k === 'voz' && S.aj.voz) dice(T('voz')); },
  completa() { try { document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen(); } catch (e) { } },
  tecla(k) { ESPERA = k; aviso(T('pulsa')); },
  exporta() { const t = JSON.stringify(S); dialogo('<h2>' + T('exporta') + '</h2><textarea readonly id="part" aria-label="' + T('exporta') + '">' + esc(t) + '</textarea>' + B('copia', T('exporta'), 'gr', 'data-foco') + B('cierra', T('cerrar'), 'cl')); },
  copia() { const a = $('#part'); a.focus(); a.select(); const ok = () => aviso(T('copiado')); if (navigator.clipboard) navigator.clipboard.writeText(a.value).then(ok, () => { try { document.execCommand('copy') && ok(); } catch (e) { } }); else try { document.execCommand('copy') && ok(); } catch (e) { } },
  importa() { dialogo('<h2>' + T('importa') + '</h2><textarea id="part" data-foco aria-label="' + T('importa') + '"></textarea>' + B('trae', T('listo'), 'gr') + B('cierra', T('cerrar'), 'cl')); },
  trae() { try { const o = JSON.parse($('#part').value); if (!o || o.v !== 1 || typeof o.nivel !== 'number') throw 0; const n = une(NUEVA(), limpia(o)); n.nivel = lim(n.nivel | 0, 0, 100); const cp = S.compra; S = n; S.compra = cp; S.todo = EDICION !== 'libre'; guarda(true); cierraD(); arranca(); } catch (e) { Son.toca('mal'); $('#part').classList.add('malo'); } },
  borra() { dialogo('<h2>' + T('borrar_s') + '</h2>' + B('borraS', T('borrar'), 'gr') + B('cierra', T('no'), 'cl', 'data-foco')); },
  borraS() { const aj = S.aj, cp = S.compra; S = NUEVA(); S.aj = aj; S.compra = cp; Fan.olvida(); guarda(true); cierraD(); arranca(); }
};
let ESPERA = null;
/** Una partida traída de afuera no puede meter etiquetas ni textos enormes. */
function limpia(o, n) { n = n || 0; if (typeof o === 'string') return o.replace(/[<>&"'`]/g, '').slice(0, 200); if (typeof o === 'number') return isFinite(o) ? o : 0; if (!o || typeof o !== 'object') return o; if (n > 6) return null; if (Array.isArray(o)) return o.slice(0, 400).map(x => limpia(x, n + 1)); const r = {}; Object.keys(o).slice(0, 400).forEach(k => { if (/^[\w:-]{1,40}$/.test(k) && k !== '__proto__') r[k] = limpia(o[k], n + 1); }); return r; }
function responde(t) { const d = $('#deci'); d.innerHTML = t.split('\n').map((x, i) => '<p class="gr2' + (i ? ' mor' : '') + '">' + esc(x) + '</p>').join(''); dice(t); anuncia(t); const s = $('#seg'); s.hidden = false; const b = s.querySelector('.gr'); if (b) b.focus({ preventScroll: true }); }
function caja2() { for (const k of ['cred', 'cien', 'mat']) { const e = $('#v-' + k); if (e) e.textContent = num(S[k]); } }
function repinta(f) { const y = ui().scrollTop, p = pantalla, a = arg, t = Son.toca; Son.toca = () => { }; ir(p, a); Son.toca = t; ui().scrollTop = y; if (f) { const b = $('[data-a="' + f + '"]'); if (b) b.focus({ preventScroll: true }); } }
function accion(a) { const [n, ...r] = a.split(':'); if (ACC[n]) ACC[n](...r); }
/* La tienda de la plataforma confirma aquí la compra. Solo ella puede llamar esta función con un recibo válido. */
window.SNL_compraLista = sku => { S.compra[String(sku).replace('_', ':')] = 1; guarda(true); aviso('★'); if (pantalla === 'tienda' || pantalla === 'coleccion') repinta(); };

/* ---------- entradas ---------- */
document.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (!b || b.disabled) return; Son.abre(); if (!b.classList.contains('signo')) Son.toca('clic'); accion(b.dataset.a); });
document.addEventListener('input', e => { const r = e.target.dataset.r; if (!r) return; S.aj[r] = +e.target.value; aplicaAjustes(); guarda(); });
document.addEventListener('change', e => { const s = e.target.dataset.s; if (!s) return; S.aj[s] = e.target.value; if (s === 'luz') { S.aj.luzT = ''; calidad = 1; } if (s === 'idioma') { LEN = e.target.value; aplicaAjustes(); ir('ajustes'); } guarda(); });
document.addEventListener('keydown', e => {
  if (ESPERA) { e.preventDefault(); if (e.code !== 'Escape') { S.aj.teclas[ESPERA] = e.code; guarda(); } ESPERA = null; return ir('ajustes'); }
  const esc_ = /TEXTAREA|INPUT|SELECT/.test(e.target.tagName); if (esc_) { if (e.key === 'Enter' && (e.target.id === 'nom' || e.target.id === 'cod')) { e.preventDefault(); e.target.id === 'nom' ? ACC.empieza() : ACC.conCod(); } return; }
  Son.abre(); const vu = pantalla === 'vuelo' && !$('#dlg').open; if (vu) { if (/^(Arrow|Space|Key|Shift|Enter)/.test(e.code)) { if (e.code !== 'KeyP') e.preventDefault(); } if (!e.repeat) Tecla[e.code] = true; if (e.code === 'Escape' || e.code === 'KeyP') { e.preventDefault(); ACC.pausa(); } return; }
  const f = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.code]; if (f) { if (mueveFoco(...f)) e.preventDefault(); } else if (e.code === 'Escape') { if ($('#dlg').open) { e.preventDefault(); if (Juego.f) ACC.sigue(); else if (SIGUE) ACC.trasAnuncio(); else cierraD(); } else if (pantalla !== 'portada' && pantalla !== 'hub' && pantalla !== 'nombre' && !$('#deci .b')) ACC.hub(); }
});
document.addEventListener('keyup', e => { Tecla[e.code] = false; });
function mueveFoco(dx, dy) { const r = $('#dlg').open ? $('#dlg') : ui(), l = $$('button:not(:disabled),a[href],input,select,summary', r).filter(b => b.offsetParent), a = document.activeElement; if (!l.length) return false; if (!l.includes(a)) { l[0].focus(); return true; } const q = a.getBoundingClientRect(), cx = q.left + q.width / 2, cy = q.top + q.height / 2; let m = null, d = 1e9; for (const b of l) { if (b === a) continue; const k = b.getBoundingClientRect(), x = k.left + k.width / 2 - cx, y = k.top + k.height / 2 - cy, v = x * dx + y * dy, u = Math.abs(x * dy) + Math.abs(y * dx); if (v < 6) continue; const s = v + u * 2.2; if (s < d) { d = s; m = b; } } if (m) { m.focus(); m.scrollIntoView({ block: 'nearest' }); return true; } return false; }
/* Palanca flotante: nace donde se apoya el dedo. */
const RP = 52;
ui().addEventListener('pointerdown', e => { if (pantalla !== 'vuelo' || e.target.closest('button') || Toque.id != null) return; Son.abre(); Toque.id = e.pointerId; Toque.ox = e.clientX; Toque.oy = e.clientY; const p = $('#palanca'); p.style.cssText = 'display:block;left:' + e.clientX + 'px;top:' + e.clientY + 'px'; try { ui().setPointerCapture(e.pointerId); } catch (x) { } });
ui().addEventListener('pointermove', e => { if (e.pointerId !== Toque.id) return; let x = e.clientX - Toque.ox, y = e.clientY - Toque.oy; const d = Math.hypot(x, y); if (d > RP) { x *= RP / d; y *= RP / d; } const p = $('#palanca i'); if (p) p.style.transform = 'translate(' + x + 'px,' + y + 'px)'; const z = v => Math.abs(v) < .12 ? 0 : v; Toque.x = z(x / RP); Toque.y = z(y / RP); });
const sueltaT = e => { if (e.pointerId !== Toque.id) return; Toque.id = null; Toque.x = Toque.y = 0; const p = $('#palanca'); if (p) p.style.display = 'none'; }; ui().addEventListener('pointerup', sueltaT); ui().addEventListener('pointercancel', sueltaT);
document.addEventListener('visibilitychange', () => { if (document.hidden) { guarda(true); Son.empuje(0); for (const k in Tecla) Tecla[k] = false; if (pantalla === 'vuelo' && !Juego.pausa) ACC.pausa(); if (Son.ctx) Son.ctx.suspend(); } else if (Son.ctx) Son.ctx.resume(); });
window.addEventListener('blur', () => { for (const k in Tecla) Tecla[k] = false; });
$('#dlg').addEventListener('cancel', e => { e.preventDefault(); if (Juego.f) ACC.sigue(); else if (SIGUE) ACC.trasAnuncio(); else cierraD(); });
/** Botón Atrás del celular. Devuelve false cuando ya no hay a dónde volver. */
window.SNL_atras = () => { if ($('#dlg').open) { if (Juego.f) ACC.sigue(); else if (SIGUE) ACC.trasAnuncio(); else cierraD(); return true; } if (pantalla === 'vuelo') { ACC.pausa(); return true; } if (pantalla === 'portada' || pantalla === 'hub') return false; ACC.hub(); return true; };

/* ---------- bucle ---------- */
const cv = $('#juego'), gx = cv.getContext('2d'); let calidad = 1, medio = 16, antesT = 0, sucia = 0, mandoA = 0, mandoEje = 0;
function talla() { const d = Math.min(2, devicePixelRatio || 1) * calidad * (S.puesto.filtro === 'pixel' ? .28 : 1), w = Math.max(1, Math.round(innerWidth * d)), h = Math.max(1, Math.round(innerHeight * d)); if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; } }
function mandoMenu(t) { const g = mandos().find(q => q && q.connected); if (!g) return; const p = i => g.buttons[i] && g.buttons[i].pressed, x = Math.abs(g.axes[0]) > .5 ? Math.sign(g.axes[0]) : (p(15) ? 1 : 0) - (p(14) ? 1 : 0), y = Math.abs(g.axes[1]) > .5 ? Math.sign(g.axes[1]) : (p(13) ? 1 : 0) - (p(12) ? 1 : 0); if ((x || y) && t > mandoEje) { mueveFoco(x, x ? 0 : y); mandoEje = t + 210; } if (!x && !y) mandoEje = 0; const a = p(0), b = p(1); if ((a || b) && !mandoA) { if (a) { const f = document.activeElement; f && f.click && f.click(); } else window.SNL_atras(); } mandoA = a || b; }
let lento = 0;
function cuadro(t) {
  requestAnimationFrame(cuadro); const ms = Math.min(100, t - antesT || 16); antesT = t; Son.late(); S.cuenta.tiempo += ms / 1000;
  if (pantalla === 'vuelo') {
    medio += (ms - medio) * .05; if ((lento += ms) > 1500) { lento = 0; /* un equipo muy justo baja de una vez */ if (medio > 23 && (calidad < .75 || medio > 42) && Luz.baja()) { calidad = .85; medio = 18; } else if (medio > 23 && calidad > .55) calidad -= .15; else if (medio < 17.5 && calidad < 1) calidad = Math.min(1, calidad + .05); }
    if ($('#dlg').open && Juego.pausa) mandoMenu(t); else { const g = mandos().find(q => q && q.connected); if (g && g.buttons[9] && g.buttons[9].pressed) ACC.pausa(); }
    talla(); Juego.paso(ms); if (Juego.f) { gx.setTransform(1, 0, 0, 1, 0, 0); Juego.pinta(gx, cv.width, cv.height); }
  } else { mandoMenu(t); if (pantalla === 'mapa') pintaMapa(t); else if (pantalla === 'ceiba') { if (t - sucia > (S.aj.quieto ? 1000 : 33)) { sucia = t; pintaCeiba(t); } } else if (pantalla === 'hub') { if (t - sucia > (S.aj.quieto ? 1000 : 33)) { sucia = t; const c = $('#orbe'); if (c) { const g = c.getContext('2d'); g.clearRect(0, 0, 520, 520); g.drawImage(Globo.pinta(MUNDOS[ORDEN[tempActual()]], S.aj.quieto ? 1 : t * .00008, 520), 0, 0); } } } else if (pantalla === 'colonia' && t - cicloT > 3200) { cicloT = t; if (!document.hidden && !$('#dlg').open) { ciclo(.12); if (!S.suceso && Math.random() < .035) { const m = Object.keys(S.col).filter(k => S.col[k].pob > 2); if (m.length) { S.suceso = { m: m[Math.floor(Math.random() * m.length)], k: Math.floor(Math.random() * SUCESOS.length) }; sucesoD(); } } guarda(); caja2(); const foc = document.activeElement && document.activeElement.dataset.a, sc = $('.obras'), sy = sc ? sc.scrollTop : 0; refCol(); const s2 = $('.obras'); if (s2) s2.scrollTop = sy; if (foc && !document.activeElement.dataset.a) { const b = $('[data-a="' + foc + '"]'); b && b.focus({ preventScroll: true }); } } } }
}
let cicloT = 0;
function arranca() { LEN = IDIOMAS[S.aj.idioma] ? S.aj.idioma : (l => IDIOMAS[l] ? l : 'es')((navigator.language || 'es').slice(0, 2)); aplicaAjustes(); temporada(tempActual()); ir('portada'); }
carga(); if (!S.aj.visto) { S.aj.visto = 1; if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) S.aj.quieto = true; }
{ const h = lim((Date.now() - S.visto) / 36e5, 0, 8); if (h > .5 && Object.keys(S.col).length) ciclo(h * .8); }
arranca(); if (document.fonts && document.fonts.load) Promise.all([document.fonts.load('900 20px Londrina'), document.fonts.load('400 20px Londrina')]).then(() => { if (pantalla === 'portada') ir('portada'); }, () => { }); requestAnimationFrame(cuadro);
let redT = 0; window.addEventListener('resize', () => { Juego.pr = null; clearTimeout(redT); redT = setTimeout(() => { if (['portada', 'nivel'].includes(pantalla) && !(pantalla === 'nivel')) repinta(); }, 200); });
