import test from 'node:test';
import assert from 'node:assert/strict';
import { isNewer, newestMacRelease, versionOf } from '../desktop/release-check.mjs';

const release = (tag, files, extra = {}) => ({
  tag_name: tag,
  html_url: `https://github.com/x/y/releases/tag/${tag}`,
  assets: files.map((name) => ({ name })),
  ...extra,
});

test('versions compare part by part', () => {
  assert.equal(isNewer('0.3.10', '0.3.9'), true);
  assert.equal(isNewer('0.4.0', '0.3.1'), true);
  assert.equal(isNewer('0.3.1', '0.3.1'), false);
  assert.equal(isNewer('0.3.0', '0.3.1'), false);
  assert.equal(isNewer('nonsense', '0.3.1'), false);
  assert.equal(versionOf('desktop-v0.3.1'), '0.3.1');
  assert.equal(versionOf('v1.2.0'), '1.2.0');
});

test('a newer release with a Mac file is offered', () => {
  const found = newestMacRelease([release('desktop-v0.4.0', ['Screen-Select-0.4.0-mac.dmg'])], '0.3.1');
  assert.deepEqual(found, { version: '0.4.0', url: 'https://github.com/x/y/releases/tag/desktop-v0.4.0' });
});

test('a Windows-only release is skipped for the last one with a Mac file', () => {
  const releases = [
    release('desktop-v0.5.0', ['Screen-Select-Setup-0.5.0.exe']),
    release('desktop-v0.4.0', ['Screen-Select-0.4.0-mac.zip']),
  ];
  assert.equal(newestMacRelease(releases, '0.3.1').version, '0.4.0');
});

test('nothing is offered when up to date, or for drafts and test releases', () => {
  assert.equal(newestMacRelease([release('desktop-v0.3.1', ['Screen-Select-0.3.1-mac.dmg'])], '0.3.1'), null);
  const hidden = [
    release('desktop-v0.9.0', ['Screen-Select-0.9.0-mac.dmg'], { draft: true }),
    release('desktop-v0.8.0', ['Screen-Select-0.8.0-mac.dmg'], { prerelease: true }),
  ];
  assert.equal(newestMacRelease(hidden, '0.3.1'), null);
  assert.equal(newestMacRelease({ message: 'rate limited' }, '0.3.1'), null);
});
