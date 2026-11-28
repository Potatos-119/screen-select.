// Keeps the installed Windows app up to date from the project's GitHub Releases.
// It downloads a new version quietly and installs it when the app closes, or straight away from the tray.
// The portable .exe can't replace itself, so it only says a new version is out.
import { app } from 'electron';
import { appendFileSync } from 'node:fs';
import { join } from 'node:path';
import updater from 'electron-updater';

const { autoUpdater } = updater;
export const RELEASES_URL = 'https://github.com/Potatos-119/screen-select./releases/latest';
const CHECK_EVERY_MS = 6 * 60 * 60 * 1000;

// A short record of what the updater did, for when someone asks why it didn't update.
function log(message) {
  try {
    appendFileSync(join(app.getPath('userData'), 'updates.log'), `${new Date().toISOString()} ${message}\n`);
  } catch {
    // Not being able to write the record must never stop the app.
  }
}

// `onChange` gets { version, ready } for a downloaded update, or { version, portable } for the portable .exe.
export function startUpdates(onChange) {
  // A Mac app has to be signed by Apple to update itself, so the Mac skips this for now.
  if (!app.isPackaged || process.platform !== 'win32') return null;

  const portable = Boolean(process.env.PORTABLE_EXECUTABLE_FILE);
  autoUpdater.autoDownload = !portable;
  autoUpdater.autoInstallOnAppQuit = true;
  autoUpdater.logger = null;

  autoUpdater.on('update-available', ({ version }) => {
    log(`found ${version}`);
    if (portable) onChange({ version, portable: true });
  });
  autoUpdater.on('update-not-available', ({ version }) => log(`up to date, latest is ${version}`));
  autoUpdater.on('update-downloaded', ({ version }) => {
    log(`downloaded ${version}`);
    onChange({ version, ready: true });
  });
  autoUpdater.on('error', (error) => log(`could not update: ${error?.message ?? error}`));

  const check = () => autoUpdater.checkForUpdates().catch(() => {});
  check();
  setInterval(check, CHECK_EVERY_MS);

  return {
    installNow() {
      log('installing now');
      autoUpdater.quitAndInstall(true, true);
    },
  };
}
