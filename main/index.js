import { app, BrowserWindow, ipcMain } from 'electron';
import readItem from './readItem.js';
import appMenu from './menu.js';
import updator from './app-updator.js';

// Keep a global reference of mainwindow so it is not garbage collected.
let mainWindow;

// Create window on app ready
function createWindow() {
  // create and set reference
  mainWindow = new BrowserWindow({
    width: 1200,
    height: 900,
    minHeight: 400,
    minWidth: 300,
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false,
    },
  });

  mainWindow.loadFile('renderer/index.html');

  mainWindow.webContents.openDevTools();

  // unset the reference on close
  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

// Listen the app ready event
app.on('ready', () => {
  console.log('App is ready');
  createWindow();
  appMenu(mainWindow);
  updator();
});

ipcMain.on('new-item', (e, url) => {
  readItem(url, item => e.sender.send('new-item-success', item));
});
