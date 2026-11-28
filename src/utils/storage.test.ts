import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { ProfileInput, ProgramState } from '../types';
import { correctedProgram, createProgram, isProgramState, readProgram, resetProgram, saveProgram, storageKey } from './storage';
import { validateProfile } from './profile';

const profile: ProfileInput = { surgeryDate: '2026-11-01', surgeryType: 'open', defectWidthCm: 4, mesh: 'yes' };
const original: ProgramState = {
  ...createProgram(profile, 'synthetic-program'),
  completions: [{ programId: 'synthetic-program', day: 1, exerciseId: 'breathing', completed: true }],
  shownWeeks: [1],
};
let data: Map<string, string>;
const storage = {
  getItem: vi.fn((key: string) => data.get(key) ?? null),
  setItem: vi.fn((key: string, value: string) => { data.set(key, value); }),
  removeItem: vi.fn((key: string) => { data.delete(key); }),
};
const provider = () => storage;

beforeEach(() => { data = new Map(); vi.clearAllMocks(); });

describe('versioned program storage', () => {
  it('roundtrips one program including history and markers', () => {
    expect(readProgram(provider)).toEqual({ kind: 'empty' });
    expect(saveProgram(original, provider)).toBe(true);
    expect(readProgram(provider)).toEqual({ kind: 'ready', state: original });
    expect(storage.setItem).toHaveBeenCalledTimes(1);
  });
  it.each(['{', 'null', '{}', JSON.stringify({ ...original, schemaVersion: 2 }),
    JSON.stringify({ ...original, profile: { ...profile, surgeryType: 'other' } })])(
    'preserves invalid stored data: %s', (raw) => {
      data.set(storageKey, raw);
      expect(readProgram(provider)).toEqual({ kind: 'corrupt' });
      expect(data.get(storageKey)).toBe(raw);
      expect(storage.removeItem).not.toHaveBeenCalled();
      expect(storage.setItem).not.toHaveBeenCalled();
    },
  );
  it('handles storage access failures', () => {
    const unavailable = () => { throw new Error('Blocked'); };
    expect(readProgram(unavailable)).toEqual({ kind: 'unavailable' });
    expect(saveProgram(original, unavailable)).toBe(false);
    expect(resetProgram(unavailable)).toBe(false);
  });
  it('keeps the exact program for equivalent normalized fields', () => {
    const validated = validateProfile({ ...profile, defectWidthCm: '4,0' });
    if (!validated.ok) throw new Error('Invalid fixture');
    expect(correctedProgram(original, validated.profile)).toBe(original);
  });
  it.each([{ surgeryDate: '2026-11-02' }, { surgeryType: 'laparoscopic' as const },
    { defectWidthCm: 3.5 }, { mesh: 'no' as const }])('creates a fresh program for correction %o', (change) => {
    const next = correctedProgram(original, { ...profile, ...change });
    expect(next.programId).not.toBe(original.programId);
    expect(next.completions).toEqual([]);
    expect(next.shownWeeks).toEqual([]);
    expect(original.completions).toHaveLength(1);
  });
  it('preserves the previous record when a replacement write fails', () => {
    data.set(storageKey, JSON.stringify(original));
    const failing = () => ({ ...storage, setItem: () => { throw new Error('Quota'); } });
    expect(saveProgram(correctedProgram(original, { ...profile, mesh: 'no' }), failing)).toBe(false);
    expect(readProgram(provider)).toEqual({ kind: 'ready', state: original });
    expect(storage.removeItem).not.toHaveBeenCalled();
  });
  it('only removes the Reha42 key and never foreign data', () => {
    data.set(storageKey, JSON.stringify(original));
    data.set('unrelated-app', 'untouched');
    expect(resetProgram(provider)).toBe(true);
    expect(data.get('unrelated-app')).toBe('untouched');
    expect(readProgram(provider)).toEqual({ kind: 'empty' });
  });
  it('reports failed deletion without changing the existing record', () => {
    data.set(storageKey, JSON.stringify(original));
    expect(resetProgram(() => ({ ...storage, removeItem: () => { throw new Error('Denied'); } }))).toBe(false);
    expect(data.get(storageKey)).toBe(JSON.stringify(original));
  });
  it('rejects inconsistent histories and markers', () => {
    for (const change of [{ programId: '' }, { shownWeeks: [0] }, { shownWeeks: [7] }, { shownWeeks: [1, 1] },
      { completions: [{ ...original.completions[0], programId: 'foreign' }] },
      { completions: [{ ...original.completions[0], day: 43 }] },
      { completions: [...original.completions, ...original.completions] }]) {
      expect(isProgramState({ ...original, ...change })).toBe(false);
    }
  });
  it('rejects a stale completion or weekly-marker write without losing a newer record', () => {
    const latest = { ...original, shownWeeks: [1, 2] };
    data.set(storageKey, JSON.stringify(latest));
    const stale = { ...original, completions: [] };
    expect(saveProgram(stale, provider, original)).toBe(false);
    expect(storage.setItem).not.toHaveBeenCalled();
    expect(readProgram(provider)).toEqual({ kind: 'ready', state: latest });
  });
  it('rejects stale correction and reset after a new program replaces the previous one', () => {
    const latest = createProgram({ ...profile, surgeryType: 'laparoscopic' }, 'synthetic-new-program');
    data.set(storageKey, JSON.stringify(latest));
    expect(saveProgram(correctedProgram(original, { ...profile, mesh: 'no' }), provider, original)).toBe(false);
    expect(resetProgram(provider, original)).toBe(false);
    expect(storage.removeItem).not.toHaveBeenCalled();
    expect(readProgram(provider)).toEqual({ kind: 'ready', state: latest });
  });
  it('does not resurrect a program after another tab removes it', () => {
    expect(saveProgram(original, provider, original)).toBe(false);
    expect(data.has(storageKey)).toBe(false);
  });
  it('allows guarded updates only while the expected snapshot is still current', () => {
    expect(saveProgram(original, provider, null)).toBe(true);
    const updated = { ...original, shownWeeks: [1, 2] };
    expect(saveProgram(updated, provider, original)).toBe(true);
    expect(resetProgram(provider, updated)).toBe(true);
    expect(data.has(storageKey)).toBe(false);
  });
  it.each(['{broken', 'null', '{}'])(
    'does not replace corrupt data through a guarded save (%s)', (raw) => {
      data.set(storageKey, raw);
      expect(saveProgram(original, provider, null)).toBe(false);
      expect(saveProgram(original, provider, original)).toBe(false);
      expect(resetProgram(provider, original)).toBe(false);
      expect(data.get(storageKey)).toBe(raw);
    },
  );
  it('does not write or delete when checking the expected record fails', () => {
    const blockedRead = () => ({ ...storage, getItem: () => { throw new Error('Blocked read'); } });
    expect(saveProgram(original, blockedRead, original)).toBe(false);
    expect(resetProgram(blockedRead, original)).toBe(false);
    expect(storage.setItem).not.toHaveBeenCalled();
    expect(storage.removeItem).not.toHaveBeenCalled();
  });
});
