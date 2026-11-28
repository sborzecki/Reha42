import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';

// Read-only diagnosis: do not install packages or change npm/network settings.
const require = createRequire(import.meta.url);
const pkg = JSON.parse(await readFile('package.json', 'utf8'));
const lock = JSON.parse(await readFile('package-lock.json', 'utf8'));
let failed = false;
function report(label, error) {
  failed = true;
  console.error(`FAIL ${label}: ${error.message ?? error}`);
}

const wanted = pkg.devDependencies?.['vite-plugin-pwa'];
if (!wanted) {
  report('declaration', new Error('vite-plugin-pwa is not declared in devDependencies. An extraneous package is insufficient.'));
} else if (lock.packages?.['']?.devDependencies?.['vite-plugin-pwa'] !== wanted) {
  report('lockfile', new Error('package.json and package-lock.json disagree about vite-plugin-pwa.'));
} else {
  console.log(`OK declaration and root lockfile: vite-plugin-pwa ${wanted}`);
}

let workboxRequire;
try {
  const installed = require('vite-plugin-pwa/package.json');
  const locked = lock.packages?.['node_modules/vite-plugin-pwa'];
  if (locked?.version !== installed.version || !locked?.integrity) {
    report('installed package', new Error(`Installed vite-plugin-pwa ${installed.version} lacks a matching integrity-pinned lockfile entry.`));
  } else {
    console.log(`OK installed package: vite-plugin-pwa ${installed.version}`);
  }
  workboxRequire = createRequire(require.resolve('vite-plugin-pwa/package.json'));
  const { VitePWA } = await import('vite-plugin-pwa');
  if (typeof VitePWA !== 'function') throw new Error('VitePWA export is missing.');
  console.log('OK plugin entry point loads.');
} catch (error) {
  report('plugin', error);
}

if (workboxRequire) {
  try {
    const workbox = workboxRequire('workbox-build');
    if (typeof workbox.generateSW !== 'function') throw new Error('Workbox generateSW export is missing.');
    console.log('OK Workbox generateSW and its imported dependencies load.');
  } catch (error) {
    report('Workbox dependencies', error);
  }
}

if (failed) {
  console.error('Repair in a normal network-enabled terminal: npm.cmd install --save-dev --save-exact vite-plugin-pwa@2.0.0 --offline=false');
  process.exitCode = 1;
} else {
  console.log('Dependency loading passed. Build generation and browser/Android acceptance remain separate checks.');
}
