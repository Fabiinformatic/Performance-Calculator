// main.js
const { app, BrowserWindow, ipcMain, dialog } = require('electron');
const path = require('path');
const { autoUpdater } = require('electron-updater');

// node-fetch v2 (instálalo con npm install node-fetch@2)
const fetch = require('node-fetch');

function createWindow() {
  const win = new BrowserWindow({
    width: 1200,
    height: 820,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false
    },
    show: false
  });

  win.removeMenu(); // Hide menu bar
  win.once('ready-to-show', () => {
    win.show();
    // Check for updates after window is shown
    if (!app.isPackaged) {
      console.log('Running in development mode, skipping update check');
      return;
    }
    autoUpdater.checkForUpdatesAndNotify();
  });
  win.loadFile(path.join(__dirname, 'app', 'index.html'));
  // Descomenta la siguiente línea si quieres abrir DevTools mientras desarrollas:
  // win.webContents.openDevTools();
}

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});

// Auto-updater configuration
autoUpdater.autoDownload = false; // We'll handle download manually
autoUpdater.autoInstallOnAppQuit = false; // We'll restart manually

autoUpdater.on('update-available', (info) => {
  // Send update info to renderer
  BrowserWindow.getAllWindows().forEach(win => {
    win.webContents.send('update-available', info);
  });
});

autoUpdater.on('update-not-available', () => {
  BrowserWindow.getAllWindows().forEach(win => {
    win.webContents.send('update-not-available');
  });
});

autoUpdater.on('download-progress', (progress) => {
  BrowserWindow.getAllWindows().forEach(win => {
    win.webContents.send('download-progress', progress);
  });
});

autoUpdater.on('update-downloaded', () => {
  BrowserWindow.getAllWindows().forEach(win => {
    win.webContents.send('update-downloaded');
  });
});

autoUpdater.on('error', (err) => {
  BrowserWindow.getAllWindows().forEach(win => {
    win.webContents.send('update-error', err.message);
  });
});

// IPC handlers for update actions
ipcMain.handle('check-for-updates', async () => {
  if (!app.isPackaged) return { error: 'Development mode' };
  try {
    const result = await autoUpdater.checkForUpdates();
    return { available: !!result.updateInfo, info: result.updateInfo };
  } catch (err) {
    return { error: err.message };
  }
});

ipcMain.handle('download-update', async () => {
  if (!app.isPackaged) return { error: 'Development mode' };
  try {
    await autoUpdater.downloadUpdate();
    return { success: true };
  } catch (err) {
    return { error: err.message };
  }
});

ipcMain.handle('install-update', () => {
  if (!app.isPackaged) return { error: 'Development mode' };
  autoUpdater.quitAndInstall();
});

// IPC handler: fetch METAR from AVWX or fallback to ADDS (NOAA)
ipcMain.handle('fetch-metar', async (event, icao, config = {}) => {
  try {
    icao = (icao || '').trim().toUpperCase();
    if (!icao) return { ok: false, error: 'ICAO vacío' };

    // If config.provider === 'avwx' and token present -> call AVWX
    if (config && config.provider === 'avwx' && config.token) {
      const token = config.token.trim();
      const url = `https://avwx.rest/api/metar/${icao}?options=info,translate`;

      const res = await fetch(url, {
        method: 'GET',
        headers: {
          Authorization: 'BEARER ' + token,
          Accept: 'application/json'
        },
        timeout: 10000
      });

      if (!res.ok) {
        // Return status text for debugging (401 = token bad)
        const txt = await res.text();
        return { ok: false, error: `AVWX error ${res.status}: ${res.statusText}`, raw: txt };
      }
      const json = await res.json();
      console.log('AVWX Response:', JSON.stringify(json, null, 2));
      return { ok: true, source: 'avwx', data: json };
    }

    // Fallback: ADDS (NOAA) - returns XML raw_text (less structured)
    const addsUrl = `https://aviationweather.gov/adds/dataserver_current/httpparam?dataSource=metars&requestType=retrieve&format=xml&stationString=${icao}&hoursBeforeNow=2`;
    const r = await fetch(addsUrl, { method: 'GET', timeout: 10000 });
    if (r.ok) {
      const txt = await r.text();
      const rawMatch = txt.match(/<raw_text>([\s\S]*?)<\/raw_text>/);
      const raw = rawMatch ? rawMatch[1].trim() : null;
      if (raw) return { ok: true, source: 'adds', data: { raw } };
      // if no raw found, fallthrough to NOAA
    } else {
      // If ADDS returned 403/forbidden or other non-ok, attempt NOAA tgftp as fallback
      console.warn('ADDS returned non-ok:', r.status, r.statusText);
    }

    // Try NOAA tgftp as alternative fallback
    try {
      const noaUrl = `https://tgftp.nws.noaa.gov/data/observations/metar/stations/${icao}.TXT`;
      const rn = await fetch(noaUrl, { method: 'GET', timeout: 10000 });
      if (rn.ok) {
        const t = await rn.text();
        const lines = t.split('\n').map(s=>s.trim()).filter(Boolean);
        const metarLine = lines.length ? lines[lines.length-1] : (t.trim() || null);
        if (metarLine) return { ok: true, source: 'noaa', data: { raw: metarLine } };
      }
    } catch (e) {
      console.warn('NOAA fallback failed', e);
    }

    // If we reach here, ADDS/NOAA failed
    return { ok: false, error: `ADDS error ${r.status}: ${r.statusText}` };

  } catch (err) {
    return { ok: false, error: err.message || String(err) };
  }
});

// IPC handler: load CSV files
ipcMain.handle('load-csv', async (event, file) => {
  const fs = require('fs');
  const path = require('path');
  const filePath = path.join(__dirname, 'app', file);
  try {
    return fs.readFileSync(filePath, 'utf8');
  } catch (err) {
    console.error('Error loading CSV:', file, err);
    return '';
  }
});

// IPC handler: load JSON file
ipcMain.handle('load-json', async (event, path) => {
  const fs = require('fs');
  const fullPath = require('path').join(__dirname, 'app', path);
  try {
    const data = fs.readFileSync(fullPath, 'utf8');
    return JSON.parse(data);
  } catch (err) {
    console.warn('Failed to load JSON:', fullPath, err);
    return null;
  }
});

// IPC handler: navigate to page
ipcMain.handle('navigate', async (event, page) => {
  try {
    const sender = event.sender;
    const bw = BrowserWindow.fromWebContents
      ? BrowserWindow.fromWebContents(sender)
      : sender.getOwnerBrowserWindow && sender.getOwnerBrowserWindow();
    if (bw) {
      await bw.loadFile(path.join(__dirname, 'app', page));
    } else {
      // Fallback: open a new window
      const tmp = new BrowserWindow({
        width: 1200,
        height: 820,
        webPreferences: {
          preload: path.join(__dirname, 'preload.js'),
          contextIsolation: true,
          nodeIntegration: false
        }
      });
      tmp.removeMenu();
      tmp.loadFile(path.join(__dirname, 'app', page));
    }
  } catch (e) {
    console.error('navigate handler error', e);
  }
});