import type { ProfileErrors, ProfileFields, ProfileInput } from '../types';
import { isCalendarDate } from './calendarDay';

export const emptyProfile: ProfileFields = {
  surgeryDate: '', surgeryType: '', defectWidthCm: '', mesh: 'unknown',
};

export function validateProfile(fields: ProfileFields):
  { ok: true; profile: ProfileInput } | { ok: false; errors: ProfileErrors } {
  const errors: ProfileErrors = {};
  const widthText = fields.defectWidthCm.trim().replace(',', '.');
  const width = Number(widthText);
  if (!isCalendarDate(fields.surgeryDate)) errors.surgeryDate = 'Podaj poprawną datę operacji.';
  if (fields.surgeryType !== 'open' && fields.surgeryType !== 'laparoscopic') {
    errors.surgeryType = 'Wybierz typ operacji.';
  }
  if (!/^(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?$/.test(widthText) || !Number.isFinite(width) || width <= 0) {
    errors.defectWidthCm = 'Podaj dodatnią szerokość wrót w cm, np. 4 lub 4,5.';
  }
  if (!['yes', 'no', 'unknown'].includes(fields.mesh)) errors.mesh = 'Wybierz odpowiedź dotyczącą siatki.';
  if (Object.keys(errors).length) return { ok: false, errors };
  return {
    ok: true,
    profile: {
      surgeryDate: fields.surgeryDate,
      surgeryType: fields.surgeryType as ProfileInput['surgeryType'],
      defectWidthCm: width,
      mesh: fields.mesh as ProfileInput['mesh'],
    },
  };
}

export function profileFields(profile: ProfileInput): ProfileFields {
  return { ...profile, defectWidthCm: String(profile.defectWidthCm).replace('.', ',') };
}

export function sameProfile(a: ProfileInput, b: ProfileInput): boolean {
  return a.surgeryDate === b.surgeryDate && a.surgeryType === b.surgeryType
    && a.defectWidthCm === b.defectWidthCm && a.mesh === b.mesh;
}

export function isProfile(value: unknown): value is ProfileInput {
  if (!value || typeof value !== 'object') return false;
  const profile = value as Record<string, unknown>;
  return typeof profile.surgeryDate === 'string' && isCalendarDate(profile.surgeryDate)
    && (profile.surgeryType === 'open' || profile.surgeryType === 'laparoscopic')
    && typeof profile.defectWidthCm === 'number' && Number.isFinite(profile.defectWidthCm)
    && profile.defectWidthCm > 0 && typeof profile.mesh === 'string'
    && ['yes', 'no', 'unknown'].includes(profile.mesh);
}
