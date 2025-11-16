import { Configuration } from 'electron-builder';
const config: Configuration = {
  appImage: {
    artifactName: 'appimagename',
  },
  dmg: {
    artifactName: 'dmgname',
  },
  productName: 'Bookmarker',
  appId: 'com.yashaggarwal.bookmarker',
  copyright: '@yashaggarwal 2023',
  directories: {
    output: 'dist/',
  },
  win: {
    target: ['nsis'],
    artifactName: 'win-installer.${ext}',
    executableName: 'executable-name',
  },
  publish: {
    provider: 'github',
    vPrefixedTagName: true,
  },
  nsis: {
    allowElevation: true,
    allowToChangeInstallationDirectory: true,
    artifactName: 'art-name.${ext}',
    createDesktopShortcut: 'always',
    createStartMenuShortcut: true,
    deleteAppDataOnUninstall: false,
    menuCategory: true,
    oneClick: false,
    perMachine: false,
    runAfterFinish: true,
  },
  mac: {
    target: 'dmg',
  },
  linux: {
    target: ['AppImage'],
  },
};
export default config;
