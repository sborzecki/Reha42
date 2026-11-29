import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import { join } from 'node:path';
import { runInNewContext } from 'node:vm';
import { preview } from 'vite';

// Verify real production files and HTTP responses; this is not a browser test.
const args = process.argv.slice(2);
const requirePwa = args.includes('--pwa');
const positional = args.filter((arg) => arg !== '--pwa');
assert.ok(positional.length <= 1, 'Use [deployment-path] [--pwa].');
const base = positional[0] ?? './';
assert.ok(base === './' || (/^\/(?:[A-Za-z0-9._-]+\/)*$/.test(base)
  && !base.split('/').some((part) => part === '.' || part === '..')), 'Use ./, /, or /repository-name/.');
const pathBase = base === './' ? '/' : base;
const origin = 'https://reha42.invalid';
const pageUrl = new URL(pathBase, origin);
const html = await readFile('dist/index.html', 'utf8');
assert.ok(!html.includes('%BASE_URL%'), 'The HTML base placeholder must be resolved.');
const refs = [...html.matchAll(/\b(?:src|href)="([^"]+)"/g)].map((match) => match[1]);
const manifestLinks = [...html.matchAll(/<link\s+rel="manifest"\s+href="([^"]+)"/g)];
assert.equal(manifestLinks.length, 1, 'Exactly one authoritative manifest must be linked.');
const manifestRef = manifestLinks[0]?.[1];
assert.ok(manifestRef, 'Missing manifest link.');
const manifestUrl = new URL(manifestRef, pageUrl);

function fileFor(url) {
  assert.equal(url.origin, origin, 'Assets must stay on the application origin.');
  assert.ok(url.pathname.startsWith(pathBase), 'Asset escaped the configured deployment path.');
  assert.equal(url.search, '');
  assert.equal(url.hash, '');
  return join('dist', decodeURIComponent(url.pathname.slice(pathBase.length)));
}

const manifest = JSON.parse(await readFile(fileFor(manifestUrl), 'utf8'));
assert.equal(manifest.lang, 'pl');
assert.equal(manifest.display, 'standalone');
for (const key of ['id', 'scope', 'start_url']) assert.equal(new URL(manifest[key], manifestUrl).href, pageUrl.href);
assert.ok(manifest.icons.some((icon) => icon.sizes === '192x192' && icon.purpose === 'any'));
assert.ok(manifest.icons.some((icon) => icon.sizes === '512x512' && icon.purpose === 'any'));
assert.ok(manifest.icons.some((icon) => icon.sizes === '512x512' && icon.purpose === 'maskable'));
for (const icon of manifest.icons) {
  const image = await readFile(fileFor(new URL(icon.src, manifestUrl)));
  assert.equal(image.subarray(0, 8).toString('hex'), '89504e470d0a1a0a');
  assert.equal(`${image.readUInt32BE(16)}x${image.readUInt32BE(20)}`, icon.sizes);
}

const urls = new Map();
urls.set(pageUrl.href, pageUrl);
for (const ref of refs) {
  const url = new URL(ref, pageUrl);
  urls.set(url.href, url);
}
for (const icon of manifest.icons) {
  const url = new URL(icon.src, manifestUrl);
  urls.set(url.href, url);
}
const exerciseImages = (await readdir('public/exercises')).filter((name) => name.endsWith('.jpg'));
assert.ok(exerciseImages.length > 0, 'Missing current exercise illustrations.');
for (const file of exerciseImages) {
  const url = new URL(`exercises/${file}`, pageUrl);
  urls.set(url.href, url);
}

if (requirePwa) {
  const registrationScripts = [...html.matchAll(/<script\b[^>]*\bsrc="([^"]*registerSW\.js)"[^>]*>/g)];
  assert.equal(registrationScripts.length, 1, 'PWA integration missing: build must link one generated registerSW.js.');
  assert.match(registrationScripts[0][0], /\sdefer(?:\s|>)/, 'Worker registration must not block page parsing.');
  const registrationUrl = new URL(registrationScripts[0][1], pageUrl);
  const registration = await readFile(fileFor(registrationUrl), 'utf8');
  const calls = [];
  let onLoad;
  // Execute only our generated registration glue with browser APIs stubbed.
  // This checks its URL/scope arguments, not real service-worker activation.
  runInNewContext(registration, {
    navigator: { serviceWorker: { register: (url, options) => { calls.push({ url, options }); return Promise.resolve(); } } },
    window: { addEventListener: (event, handler) => { assert.equal(event, 'load'); onLoad = handler; } },
  }, { timeout: 1_000 });
  assert.equal(typeof onLoad, 'function', 'Worker registration must wait for window load.');
  onLoad();
  assert.equal(calls.length, 1, 'Register the worker exactly once.');
  const workerUrl = new URL(calls[0].url, pageUrl);
  const workerScope = new URL(calls[0].options.scope, pageUrl);
  assert.equal(workerUrl.href, new URL('sw.js', pageUrl).href, 'Worker must stay inside the app deployment path.');
  assert.equal(workerScope.href, pageUrl.href, 'Worker scope must match the app deployment path.');
  const worker = await readFile(fileFor(workerUrl), 'utf8');
  assert.ok(worker.length > 100, 'Generated worker is empty or truncated.');
  for (const file of exerciseImages) {
    assert.ok(worker.includes(`exercises/${file}`), `Exercise illustration missing from precache: ${file}`);
  }
  urls.set(workerUrl.href, workerUrl);
  // Workbox may be bundled into sw.js or emitted as a separate runtime.
  // Workbox's AMD loader appends .js to extensionless dependency IDs.
  const runtimeRefs = [...worker.matchAll(/["']([^"']*\bworkbox-[A-Za-z0-9_-]+(?:\.js)?)["']/g)];
  for (const [, ref] of runtimeRefs) {
    const url = new URL(ref.endsWith('.js') ? ref : `${ref}.js`, workerUrl);
    fileFor(url);
    urls.set(url.href, url);
  }
}

const server = await preview({ base: pathBase, preview: { host: '127.0.0.1', port: 0, strictPort: true, open: false } });
try {
  const address = server.httpServer.address();
  assert.ok(address && typeof address !== 'string');
  const localOrigin = `http://127.0.0.1:${address.port}`;
  await Promise.all([...urls.values()].map(async (url) => {
    const expected = await readFile(url.href === pageUrl.href ? 'dist/index.html' : fileFor(url));
    const response = await fetch(new URL(url.pathname, localOrigin), { signal: AbortSignal.timeout(10_000) });
    assert.equal(response.status, 200, url.pathname);
    assert.ok(Buffer.from(await response.arrayBuffer()).equals(expected), `Wrong HTTP content for ${url.pathname}`);
    if (url.href === manifestUrl.href) assert.match(response.headers.get('content-type') ?? '', /application\/manifest\+json/);
    if (url.pathname.endsWith('.png')) assert.match(response.headers.get('content-type') ?? '', /image\/png/);
    if (url.pathname.endsWith('.jpg')) assert.match(response.headers.get('content-type') ?? '', /image\/jpeg/);
    if (url.pathname.endsWith('.js')) assert.match(response.headers.get('content-type') ?? '', /(?:text|application)\/javascript/);
  }));
  console.log(`Verified build at ${pathBase}: manifest scope/start/icons${requirePwa ? ', worker registration/scope' : ''} and ${urls.size} HTTP resources. Browser and Android checks remain separate.`);
} finally {
  server.httpServer.closeAllConnections();
  await new Promise((resolve, reject) => server.httpServer.close((error) => error ? reject(error) : resolve()));
}
