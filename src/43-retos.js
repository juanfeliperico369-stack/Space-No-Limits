/* Puntos, vuelo fantasma y retos. Sin servidor: el mismo código arma el mismo reto en cualquier equipo. */
const PASO_F = 4; // muestras por segundo
const puntosF = f => Math.max(100, f.fin.est * 1000 + Math.max(0, Math.round(600 - f.t * 4)) + f.fin.minerales * 10 - f.golpes * 120);
const Fan = {
  g: null, l: null, ox: 0,
  clave: v => v.reto ? 'r:' + v.reto : v.isla != null ? 'i' + v.isla : v.nivel != null && !v.exp ? 'n' + v.nivel : '',
  lee(k) { try { const o = JSON.parse(localStorage.getItem('sinlimites.f.' + k)); return o && Array.isArray(o.f) ? o : null; } catch (e) { return null; } },
  /** Prepara la fase: abre el cuaderno y trae la línea guardada, si hay. */
  pon(v, op) {
    const k = this.clave(v); v.fan = v.fan || []; this.g = v.fan[v.i] = []; if (v.fanM === undefined) v.fanM = k && S.aj.fantasma ? this.lee(k) : null; const l = v.fanM && v.fanM.f[v.i]; this.l = Array.isArray(l) && l.length > 3 ? l : null; op.fan = (g, t, sy, e) => this.pinta(g, t, sy, e);
  },
  graba(f) { const g = this.g; if (!g || f.x == null) return; const n = Math.floor(f.t * PASO_F) + 1; while (g.length < n * 2 && g.length < 4000) g.push(Math.round(f.x), Math.round(f.y)); },
  pinta(g, t, sy, e) {
    const l = this.l; if (!l) return; const n = l.length / 2 - 1, s = Math.min(t * PASO_F, n), i = Math.min(n - 1, Math.floor(s)), q = s - i, X = j => l[j * 2], Y = j => l[j * 2 + 1] * sy, x = mez(X(i), X(i + 1), q), y = mez(Y(i), Y(i + 1), q), a = lim(1.6 - (t * PASO_F - n) / PASO_F, 0, 1); if (a <= 0) return; e = e || 1;
    g.save(); g.globalAlpha = .75 * a; g.lineCap = 'round'; g.lineJoin = 'round'; for (const [an, c] of [[6, P.tinta], [2.6, P.papel]]) { g.lineWidth = an * e; g.strokeStyle = c; g.setLineDash([9 * e, 8 * e]); g.beginPath(); for (let j = Math.max(0, i - 9); j <= i; j++) g.lineTo(X(j), Y(j)); g.lineTo(x, y); g.stroke(); } g.setLineDash([]);
    const dx = X(i + 1) - X(i), dy = Y(i + 1) - Y(i); g.translate(x, y); g.rotate(Math.hypot(dx, dy) > .5 ? Math.atan2(dy, dx) + Math.PI / 2 : 0); g.scale(e, e); forma(g, [0, -17, 10, 11, 0, 5, -10, 11], P.papel, 3); g.restore();
  },
  guarda(v) {
    const k = this.clave(v); if (!k) return; try { localStorage.setItem('sinlimites.f.' + k, JSON.stringify({ f: v.fan })); } catch (e) { }
    if (v.reto) { S.fanR = (S.fanR || []).filter(x => x !== k).concat(k); while (S.fanR.length > 12) try { localStorage.removeItem('sinlimites.f.' + S.fanR.shift()); } catch (e) { break; } }
  },
  olvida() { try { Object.keys(localStorage).filter(k => k.startsWith('sinlimites.f.')).forEach(k => localStorage.removeItem(k)); } catch (e) { } }
};
/** Suma los puntos del vuelo y guarda la marca si es la mejor. Con el piloto completo no hay marca. */
function marca(v) {
  if (!v.pts || !v.pts.length) return null; const t = Math.max(0, v.pts.reduce((a, b) => a + b, 0) - (v.intento || 0) * 250), k = v.reto || (v.isla != null ? 'i' + v.isla : 'n' + v.nivel), L = v.reto ? S.retos : S.marcas, antes = L[k] || 0, m = { t, antes, piloto: !!v.piloto, nueva: !v.piloto && t > antes };
  if (m.nueva) { L[k] = t; Fan.guarda(v); const q = Object.keys(L); if (v.reto && q.length > 300) delete L[q[0]]; } return m;
}
const hoyR = d => { const f = new Date(Date.now() - (d || 0) * 864e5), z = n => String(n).padStart(2, '0'); return f.getFullYear() + '-' + z(f.getMonth() + 1) + '-' + z(f.getDate()); };
/** Un código corto y sin tildes: «Año nuevo» y «ANO NUEVO» son el mismo reto. */
function codigoR(t) { t = String(t || '').trim().slice(0, 40); const c = t.normalize('NFD').toUpperCase().replace(/[^A-Z0-9-]/g, '').slice(0, 16); return c || (t ? 'X' + Math.floor(azar(t)() * 1e8).toString(36).toUpperCase() : ''); }
/** Los domingos (desde 2027) el reto del día sale al mar de Cayo Ceiba. Los retos ya jugados no cambian. */
const domingoR = c => /^\d{4}-\d\d-\d\d$/.test(c) && c >= '2027' && new Date(c + 'T12:00:00Z').getUTCDay() === 0;
function reto(cod) {
  if (domingoR(cod)) { const r = azar('reto:' + cod), n = 4; return { reto: cod, w: 0, mundo: MUNDOS.tierra, d: r.e(.3, .7), sem: r.i(1, 400000), mej: { motor: n, tanque: n, casco: n, timon: n, traje: n, laser: n }, fases: [{ tipo: 'mar', mod: r.de(['', 'faro']), cosa: r.de(['caja', 'tramo', 'farol']) }, { tipo: 'mar', mod: r.de(['olas', 'remolque']), cosa: 'bote' }, { tipo: 'asc', mod: '' }], g: null }; }
  const r = azar('reto:' + cod), w = r.i(0, 9), vistas = {}, l = r.mezcla(NIVELES[w].flat().filter(f => f.tipo !== 'con' && f.tipo !== 'col')).filter(f => vistas[f.tipo] ? false : vistas[f.tipo] = true).slice(0, 3), n = 4;
  return { reto: cod, w, mundo: MUNDOS[ORDEN[w]], d: r.e(.3, .7), sem: r.i(1, 400000), mej: { motor: n, tanque: n, casco: n, timon: n, traje: n, laser: n }, fases: l, g: null };
}
