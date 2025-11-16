import appUpdator from 'electron-updater';

export default async () => {
  const update = await appUpdator.autoUpdater.checkForUpdates();
  console.log('🚀 ~ update:', update);
};
