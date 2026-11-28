import type { ProfileInput } from '../types';
import { referenceProfile } from '../data/profiles';

// This is a documented draft reference, not a clinical suitability decision.
export function selectProfile(profile: ProfileInput): 'reference' | 'unsupported' {
  const conditions = referenceProfile.conditions;
  return profile.surgeryType === conditions.surgeryType && profile.defectWidthCm === conditions.defectWidthCm && profile.mesh === conditions.mesh
    ? 'reference' : 'unsupported';
}
