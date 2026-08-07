const { app, BrowserWindow } = require('electron')

let mainWindow = null

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1280,
    height: 860,
    minWidth: 900,
    minHeight: 600,
    title: "DeepSeek",
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      sandbox: true,
      webviewTag: true
    }
  })
  const userAgent = mainWindow.webContents.getUserAgent().replace(/Electron\/[0-9.]+ /, '')
  mainWindow.webContents.setUserAgent(userAgent);
  mainWindow.loadURL("https://chat.deepseek.com");
  mainWindow.removeMenu();

  mainWindow.on('closed', () => {
    mainWindow = null;
  })
}

app.whenReady().then(createWindow)

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
})