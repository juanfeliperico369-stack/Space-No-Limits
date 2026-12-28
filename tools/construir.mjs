// Arma el juego en un solo HTML. Uso: node tools/construir.mjs   → dist/
import fs from 'node:fs'; import path from 'node:path'; import crypto from 'node:crypto'; import { fileURLToPath } from 'node:url';
const R = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'), lee = f => fs.readFileSync(path.join(R, f), 'utf8'), V = JSON.parse(lee('package.json')).version;
const L = (n, fam, w) => `@font-face{font-family:${fam};font-weight:${w};font-display:swap;src:url(data:font/woff2;base64,${fs.readFileSync(path.join(R, 'src/letras', n)).toString('base64')}) format("woff2")}`;
const fuentes = [L('londrina-solid-latin-400-normal.woff2', 'Londrina', 400), L('londrina-solid-latin-900-normal.woff2', 'Londrina', 900), L('atkinson-hyperlegible-latin-400-normal.woff2', 'Atkinson', 400), L('atkinson-hyperlegible-latin-700-normal.woff2', 'Atkinson', 700)].join('');
const js = fs.readdirSync(path.join(R, 'src')).filter(f => f.endsWith('.js')).sort().map(f => lee('src/' + f)).join('\n'), css = lee('src/estilo.css').replace('/*FUENTES*/', () => fuentes);
export function arma(edicion, cabeza = '') {
  const cod = "(()=>{'use strict';\n" + js.replace('__VERSION__', V).replace('__EDICION__', edicion) + '\n})();'; if (/<\/script/i.test(cod)) throw new Error('El código contiene una etiqueta de cierre de script');
  const h = crypto.createHash('sha256').update(cod).digest('base64'), csp = `<meta http-equiv="Content-Security-Policy" content="default-src 'none';script-src 'sha256-${h}'${edicion === 'web' && cabeza ? " 'self'" : ''};style-src 'unsafe-inline';img-src data: blob: 'self';font-src data:;manifest-src 'self';worker-src 'self';connect-src 'self';base-uri 'none';form-action 'none'">`;
  return lee('src/index.html').replace('<!--CABEZA-->', () => csp + cabeza).replace('/*CSS*/', () => css).replace('/*JS*/', () => cod);
}
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const D = path.join(R, 'dist'), pon = (f, t) => { const p = path.join(D, f); fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, t); console.log(f, (Buffer.byteLength(t) / 1024).toFixed(0) + ' KB'); };
  fs.rmSync(D, { recursive: true, force: true });
  pon('Space-No-Limits.html', arma('web')); pon('ediciones/libre.html', arma('libre')); pon('ediciones/completa.html', arma('completa'));
  if (fs.existsSync(path.join(R, 'web/index.html'))) { fs.cpSync(path.join(R, 'web'), path.join(D, 'sitio'), { recursive: true }); fs.cpSync(path.join(R, 'src/letras'), path.join(D, 'sitio/letras'), { recursive: true }); fs.mkdirSync(path.join(D, 'sitio/descargas')); fs.copyFileSync(path.join(D, 'Space-No-Limits.html'), path.join(D, 'sitio/descargas/Space-No-Limits.html')); const apk = path.join(R, 'entregas', `Space-No-Limits-${V}.apk`); if (fs.existsSync(apk)) fs.copyFileSync(apk, path.join(D, 'sitio/descargas/Space-No-Limits.apk')); pon('sitio/jugar/index.html', arma('web', '<link rel="manifest" href="manifest.webmanifest"><link rel="icon" href="icono.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="icono-192.png"><script src="sw-registro.js" defer></script>')); }
}
