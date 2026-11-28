import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const manifest = JSON.parse(readFileSync('public/manifest.webmanifest', 'utf8')) as {
  id: string; scope: string; start_url: string; lang: string; display: string;
  name: string; short_name: string;
  icons: { src: string; sizes: string; purpose: string; type: string }[];
};

describe('install metadata and icon assets', () => {
  it('declares Polish standalone branding without personal parameters', () => {
    expect(manifest.lang).toBe('pl');
    expect(manifest.display).toBe('standalone');
    expect(manifest.name).toContain('Reha42');
    expect(manifest.short_name).toBe('Reha42');
    expect(manifest.start_url).not.toMatch(/[?#]/);
  });
  it.each(['/', '/reha42-test/', '/nested/reha42-test/'])(
    'keeps identity, launch URL, scope and icons inside deployment %s', (base) => {
      const location = new URL(`https://example.invalid${base}manifest.webmanifest`);
      for (const key of ['id', 'scope', 'start_url'] as const) {
        expect(new URL(manifest[key], location).href).toBe(`https://example.invalid${base}`);
      }
      for (const icon of manifest.icons) {
        const url = new URL(icon.src, location);
        expect(url.origin).toBe(location.origin);
        expect(url.pathname.startsWith(base)).toBe(true);
      }
    },
  );
  it('provides actual PNGs at the declared launcher sizes and with a maskable variant', () => {
    expect(manifest.icons).toEqual(expect.arrayContaining([
      expect.objectContaining({ sizes: '192x192', purpose: 'any' }),
      expect.objectContaining({ sizes: '512x512', purpose: 'any' }),
      expect.objectContaining({ sizes: '512x512', purpose: 'maskable' }),
    ]));
    for (const icon of manifest.icons) {
      expect(icon.type).toBe('image/png');
      const buffer = readFileSync(`public/${icon.src}`);
      expect(buffer.subarray(0, 8).toString('hex')).toBe('89504e470d0a1a0a');
      expect(`${buffer.readUInt32BE(16)}x${buffer.readUInt32BE(20)}`).toBe(icon.sizes);
    }
  });
  it('provides a real 180px touch icon and a self-contained editable vector source', () => {
    const touch = readFileSync('public/icons/apple-touch-icon.png');
    expect([touch.readUInt32BE(16), touch.readUInt32BE(20)]).toEqual([180, 180]);
    const svg = readFileSync('public/icons/icon.svg', 'utf8');
    expect(svg).toContain('viewBox="0 0 512 512"');
    expect(svg).not.toMatch(/<script|<image|href=/i);
    expect(readFileSync('public/icons/ASSET_NOTES.txt', 'utf8')).toContain('No third-party');
  });
});
