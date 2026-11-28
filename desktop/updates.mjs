// Keeps the installed Windows app up to date from the project's GitHub Releases.
// It downloads a new version quietly and installs it when the app closes, or straight away from the tray.
// The portable .exe and the Mac app can't replace themselves, so they only say a new version is out.
import { app, net } from 'electron';
import { appendFileSync } from 'node:fs';
import { join } from 'node:path';
import updater from 'electron-updater';
import { RELEASES_API, newestMacRelease } from './release-check.mjs';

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

// A Mac app has to be signed by Apple to update itself, so the Mac only looks for a newer version.
function startMacChecks(onChange) {
  let told = '';
  const check = async () => {
    try {
      const response = await net.fetch(RELEASES_API, {
        headers: { accept: 'application/vnd.github+json', 'user-agent': 'Screen-Select-Desktop' },
      });
      if (!response.ok) throw new Error(`GitHub returned ${response.status}`);
      const found = newestMacRelease(await response.json(), app.getVersion());
      if (!found) return log(`up to date at ${app.getVersion()}`);
      log(`found ${found.version}`);
      if (found.version === told) return;
      told = found.version;
      onChange({ version: found.version, download: true, url: found.url });
    } catch (error) {
      log(`could not check: ${error?.message ?? error}`);
    }
  };
  check();
  setInterval(check, CHECK_EVERY_MS);
  return { installNow() {} };
}

// `onChange` gets { version, ready } for a downloaded update, or { version, download, url } when people
// have to download it themselves: the portable .exe and the Mac app.
export function startUpdates(onChange) {
  if (!app.isPackaged) return null;
  if (process.platform === 'darwin') return startMacChecks(onChange);
  if (process.platform !== 'win32') return null;

  const portable = Boolean(process.env.PORTABLE_EXECUTABLE_FILE);
  autoUpdater.autoDownload = !portable;
  autoUpdater.autoInstallOnAppQuit = true;
  autoUpdater.logger = null;

  autoUpdater.on('update-available', ({ version }) => {
    log(`found ${version}`);
    if (portable) onChange({ version, download: true });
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
