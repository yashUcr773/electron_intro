import { BrowserWindow, Menu, shell } from 'electron';
export default function menu(appWin) {
  let template = [
    { role: 'appMenu' },
    {
      label: 'Items',
      submenu: [
        {
          label: 'Add New',
          accelerator: 'CmdOrCtrl+o',
          click: () => {
            appWin.send('menu-show-modal');
          },
        },
      ],
    },
    { role: 'editMenu' },
    { role: 'windowMenu' },
    {
      role: 'help',
      submenu: [
        {
          label: 'Learn More',
          click: () => {
            shell.openExternal('https://github.com/yashUcr773/electron_intro.git');
          },
        },
      ],
    },
  ];

  Menu.setApplicationMenu(Menu.buildFromTemplate(template));
}
