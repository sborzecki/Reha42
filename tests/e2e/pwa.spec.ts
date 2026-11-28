import { expect, test } from '@playwright/test';

test('HTML links a Polish standalone manifest with real launcher icons', async ({ page, request }) => {
  await page.goto('/');
  const href = await page.locator('link[rel="manifest"]').getAttribute('href');
  expect(href).toBeTruthy();
  const url = new URL(href!, page.url());
  const response = await request.get(url.href);
  expect(response.ok()).toBe(true);
  expect(response.headers()['content-type']).toContain('application/manifest+json');
  const manifest = await response.json();
  expect(manifest.lang).toBe('pl');
  expect(manifest.display).toBe('standalone');
  expect(new URL(manifest.start_url, url).href).toBe(new URL('./', page.url()).href);
  expect(new URL(manifest.scope, url).href).toBe(new URL('./', page.url()).href);
  for (const icon of manifest.icons) {
    const asset = await request.get(new URL(icon.src, url).href);
    expect(asset.ok()).toBe(true);
    expect(asset.headers()['content-type']).toContain('image/png');
    const png = await asset.body();
    expect(`${png.readUInt32BE(16)}x${png.readUInt32BE(20)}`).toBe(icon.sizes);
  }
});

test('favicon and touch icon are local, usable image resources', async ({ page, request }) => {
  await page.goto('/');
  for (const selector of ['link[rel="icon"]', 'link[rel="apple-touch-icon"]']) {
    const href = await page.locator(selector).getAttribute('href');
    const url = new URL(href!, page.url());
    expect(url.origin).toBe(new URL(page.url()).origin);
    expect((await request.get(url.href)).ok()).toBe(true);
  }
});

test('production service worker activates within app scope and controls the next launch', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('script[src$="registerSW.js"]')).toHaveCount(1);
  await expect.poll(() => page.evaluate(async () =>
    (await navigator.serviceWorker.getRegistration())?.active?.state), { timeout: 15_000 }).toBe('activated');
  const scope = await page.evaluate(async () => (await navigator.serviceWorker.getRegistration())?.scope);
  expect(scope).toBe(new URL('./', page.url()).href);
  await page.reload();
  await expect.poll(() => page.evaluate(() => navigator.serviceWorker.controller?.scriptURL))
    .toBe(new URL('sw.js', page.url()).href);
});
