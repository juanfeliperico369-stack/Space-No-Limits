// Ventana de escritorio: abre el juego, sin internet y sin acceso de la página al equipo.
const { app, BrowserWindow, Menu, session, shell } = require('electron'), path = require('path');
if (!app.requestSingleInstanceLock()) app.quit();
app.whenReady().then(() => {
  Menu.setApplicationMenu(null); session.defaultSession.setPermissionRequestHandler((w, p, ok) => ok(p === 'fullscreen' || p === 'clipboard-sanitized-write')); session.defaultSession.webRequest.onBeforeRequest((d, ok) => ok({ cancel: !/^(file|data|blob|devtools):/.test(d.url) }));
  const w = new BrowserWindow({ width: 1280, height: 800, minWidth: 400, minHeight: 400, backgroundColor: '#11414f', title: 'Space No Limits', icon: path.join(__dirname, 'icono.png'), webPreferences: { contextIsolation: true, sandbox: true, nodeIntegration: false } });
  w.webContents.setWindowOpenHandler(({ url }) => { if (url.startsWith('https://')) shell.openExternal(url); return { action: 'deny' }; }); w.webContents.on('will-navigate', e => e.preventDefault());
  w.webContents.on('before-input-event', (e, i) => { if (i.type === 'keyDown' && (i.key === 'F11' || (i.alt && i.key === 'Enter'))) { w.setFullScreen(!w.isFullScreen()); e.preventDefault(); } });
  w.loadFile('juego.html'); if (process.argv.includes('--prueba')) w.webContents.on('did-finish-load', () => setTimeout(() => w.webContents.executeJavaScript('document.body.dataset.p').then(p => { console.log('PANTALLA', p); app.exit(p === 'portada' ? 0 : 1); }), 800));
});
app.on('window-all-closed', () => app.quit());
