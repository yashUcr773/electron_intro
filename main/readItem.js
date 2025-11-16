import { BrowserWindow } from 'electron';

let offScreenRenderer;

export default async (url, callback) => {
  offScreenRenderer = new BrowserWindow({
    width: 600,
    height: 600,
    show: false,
    webPreferences: {
      offscreen: true,
    },
  });

  offScreenRenderer.loadURL(url);

  offScreenRenderer.webContents.on('did-finish-load', async () => {
    let title = offScreenRenderer.getTitle();
    let ss = (await offScreenRenderer.webContents.capturePage()).toDataURL();
    callback({ title, ss, url });

    offScreenRenderer.close();
    offScreenRenderer = null;
  });
};
