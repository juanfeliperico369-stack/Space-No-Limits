// Paquetes de escritorio (edición completa) para Windows, Mac y Linux, sin instalador.
// Uso: node tools/pc/armar.mjs linux-x64 win32-x64 darwin-arm64 darwin-x64   → dist/pc/*.zip
import fs from 'node:fs'; import path from 'node:path'; import crypto from 'node:crypto'; import { fileURLToPath } from 'node:url'; import { execFileSync as ex } from 'node:child_process';
const R = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..'), EV = '45.8.2', V = JSON.parse(fs.readFileSync(R + '/package.json')).version, D = R + '/dist/pc', C = process.env.ELECTRON_CACHE || R + '/node_modules/.electron';
fs.mkdirSync(D, { recursive: true }); fs.mkdirSync(C, { recursive: true }); if (!fs.existsSync(R + '/dist/ediciones/completa.html')) ex('node', [R + '/tools/construir.mjs']);
const base = `https://github.com/electron/electron/releases/download/v${EV}/`, baja = (n, f) => { if (!fs.existsSync(f)) ex('curl', ['-fsSL', '--retry', '3', '-o', f, base + n]); }; baja('SHASUMS256.txt', C + '/sumas-' + EV); const sumas = fs.readFileSync(C + '/sumas-' + EV, 'utf8');
for (const k of process.argv.slice(2)) {
  const n = `electron-v${EV}-${k}.zip`, z = path.join(C, n); baja(n, z); const h = crypto.createHash('sha256').update(fs.readFileSync(z)).digest('hex'); if (!sumas.includes(h + ' *' + n)) throw new Error('La suma de ' + n + ' no coincide');
  const O = path.join(D, 'Space-No-Limits-' + k); fs.rmSync(O, { recursive: true, force: true }); fs.mkdirSync(O); ex('unzip', ['-q', z, '-d', O]); const mac = k.startsWith('darwin'), A = path.join(O, mac ? 'Electron.app/Contents/Resources/app' : 'resources/app'); fs.mkdirSync(A, { recursive: true });
  fs.writeFileSync(A + '/package.json', JSON.stringify({ name: 'space-no-limits', productName: 'Space No Limits', version: V, main: 'main.js' })); fs.copyFileSync(R + '/tools/pc/main.js', A + '/main.js'); fs.copyFileSync(R + '/dist/ediciones/completa.html', A + '/juego.html'); fs.copyFileSync(R + '/web/jugar/icono-512.png', A + '/icono.png');
  if (mac) fs.renameSync(O + '/Electron.app', O + '/Space No Limits.app'); else fs.renameSync(O + '/electron' + (k.startsWith('win') ? '.exe' : ''), O + '/Space-No-Limits' + (k.startsWith('win') ? '.exe' : ''));
  const s = path.join(D, `Space-No-Limits-${V}-${k}.zip`); fs.rmSync(s, { force: true }); ex('zip', ['-q', '-r', '-y', s, path.basename(O)], { cwd: D }); console.log(path.basename(s), (fs.statSync(s).size / 1048576).toFixed(0) + ' MB'); if (!process.env.CONSERVA) fs.rmSync(O, { recursive: true });
}
