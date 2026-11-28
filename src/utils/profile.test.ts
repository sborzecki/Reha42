import { describe, expect, it } from 'vitest';
import type { ProfileFields, ProfileInput } from '../types';
import { emptyProfile, isProfile, profileFields, sameProfile, validateProfile } from './profile';
import { selectProfile } from './selectProfile';

const fields: ProfileFields = { surgeryDate: '2026-11-01', surgeryType: 'open', defectWidthCm: '4', mesh: 'yes' };
const profile: ProfileInput = { ...fields, surgeryType: 'open', defectWidthCm: 4, mesh: 'yes' };

describe('profile input', () => {
  it('starts empty except for unknown mesh', () => {
    expect(emptyProfile).toEqual({ surgeryDate: '', surgeryType: '', defectWidthCm: '', mesh: 'unknown' });
    expect(validateProfile(emptyProfile).ok).toBe(false);
  });
  it.each(['0', '-1', '', ' ', 'abc', 'NaN', 'Infinity', '1e309', '4 cm', '0x10', '4,0,0'])(
    'rejects width %s', (width) => expect(validateProfile({ ...fields, defectWidthCm: width }).ok).toBe(false),
  );
  it.each(['4,0', '4.0', ' 4 ', '04.00'])(
    'normalizes width %s', (width) => expect(validateProfile({ ...fields, defectWidthCm: width })).toEqual({ ok: true, profile }),
  );
  it.each(['open', 'laparoscopic'])(
    'requires width and accepts unknown mesh for %s', (surgeryType) => {
      expect(validateProfile({ ...fields, surgeryType, mesh: 'unknown' }).ok).toBe(true);
      expect(validateProfile({ ...fields, surgeryType, defectWidthCm: '' }).ok).toBe(false);
    },
  );
  it.each(['', 'robotic', 'other', 'unknown'])(
    'rejects unconfigured surgery type %s', (surgeryType) => expect(validateProfile({ ...fields, surgeryType }).ok).toBe(false),
  );
  it('accepts future dates without inventing a plan', () => {
    expect(validateProfile({ ...fields, surgeryDate: '2099-01-01' }).ok).toBe(true);
  });
  it('detects every changed profile parameter', () => {
    expect(sameProfile(profile, profile)).toBe(true);
    for (const changed of [{ surgeryDate: '2026-11-02' }, { surgeryType: 'laparoscopic' as const },
      { defectWidthCm: 4.1 }, { mesh: 'unknown' as const }]) {
      expect(sameProfile(profile, { ...profile, ...changed })).toBe(false);
    }
    expect(profileFields(profile)).toEqual(fields);
  });
  it('validates stored numeric values strictly', () => {
    expect(isProfile(profile)).toBe(true);
    expect(isProfile({ ...profile, defectWidthCm: '4' })).toBe(false);
    expect(isProfile({ ...profile, defectWidthCm: Infinity })).toBe(false);
    expect(isProfile({ ...profile, surgeryDate: '2026-02-29' })).toBe(false);
    expect(isProfile({ ...profile, mesh: null })).toBe(false);
    expect(isProfile({ ...profile, mesh: ['yes'] })).toBe(false);
  });
  it('can save unchanged finite widths that JavaScript formats in scientific notation', () => {
    const small = { ...profile, defectWidthCm: 0.000000001 };
    expect(validateProfile(profileFields(small))).toEqual({ ok: true, profile: small });
  });
  it('matches only the documented reference profile', () => {
    expect(selectProfile(profile)).toBe('reference');
    for (const changed of [{ surgeryType: 'laparoscopic' as const }, { defectWidthCm: 3.99 },
      { defectWidthCm: 4.01 }, { mesh: 'no' as const }, { mesh: 'unknown' as const }]) {
      expect(selectProfile({ ...profile, ...changed })).toBe('unsupported');
    }
  });
});
