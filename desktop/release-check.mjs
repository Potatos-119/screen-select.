// Finds a newer Mac version on the project's GitHub Releases. An unsigned Mac app can't replace itself,
// so the app only tells people a new version is out and opens its page.
export const RELEASES_API = 'https://api.github.com/repos/Potatos-119/screen-select./releases?per_page=20';
const MAC_FILE = /-mac\.(dmg|zip)$/;

export function versionOf(tag) {
  return String(tag ?? '').replace(/^desktop-v|^v/, '');
}

export function isNewer(latest, current) {
  const a = latest.split('.').map(Number);
  const b = current.split('.').map(Number);
  for (let i = 0; i < Math.max(a.length, b.length); i += 1) {
    const difference = (a[i] || 0) - (b[i] || 0);
    if (Number.isNaN(difference)) return false;
    if (difference !== 0) return difference > 0;
  }
  return false;
}

// GitHub lists the newest release first. Releases without a Mac file, like a Windows-only fix, are skipped.
export function newestMacRelease(releases, current) {
  if (!Array.isArray(releases)) return null;
  const release = releases.find(
    (item) => !item.draft && !item.prerelease && item.assets?.some((asset) => MAC_FILE.test(asset.name)),
  );
  if (!release) return null;
  const version = versionOf(release.tag_name);
  return isNewer(version, current) ? { version, url: release.html_url } : null;
}
