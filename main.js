const { app, BrowserWindow } = require("electron");
 
function createWindow() {
    const win = new BrowserWindow({
        width: 480,
        height: 200,
        resizable: false,
        maximizable: false,
        fullscreenable: false,
        frame: false,
        transparent: false,
        icon: '/Chapter1.ico',
        webPreferences: {
            contextIsolation: true
        }
    });

    win.loadFile("index.html");
}

app.whenReady().then(createWindow);