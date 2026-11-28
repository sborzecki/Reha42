import type { ProgramState, ProfileInput } from '../types';
import { isProfile, sameProfile } from './profile';

export const storageKey = 'reha42.state.v1';
type StorageAccess = Pick<Storage, 'getItem' | 'setItem' | 'removeItem'>;
type StorageProvider = () => StorageAccess;
const browserStorage: StorageProvider = () => window.localStorage;

export type ReadResult =
  | { kind: 'empty' }
  | { kind: 'ready'; state: ProgramState }
  | { kind: 'corrupt' }
  | { kind: 'unavailable' };

export function isProgramState(value: unknown): value is ProgramState {
  if (!value || typeof value !== 'object') return false;
  const state = value as Record<string, unknown>;
  if (state.schemaVersion !== 1 || typeof state.programId !== 'string' || !state.programId.trim()
    || !isProfile(state.profile) || !Array.isArray(state.completions) || !Array.isArray(state.shownWeeks)) return false;
  const entries = new Set<string>();
  for (const item of state.completions) {
    if (!item || typeof item !== 'object') return false;
    const entry = item as Record<string, unknown>;
    if (entry.programId !== state.programId || !Number.isInteger(entry.day)
      || Number(entry.day) < 1 || Number(entry.day) > 42 || typeof entry.exerciseId !== 'string'
      || !entry.exerciseId.trim() || entry.completed !== true) return false;
    const key = JSON.stringify([entry.day, entry.exerciseId]);
    if (entries.has(key)) return false;
    entries.add(key);
  }
  return state.shownWeeks.every((week) => Number.isInteger(week) && week >= 1 && week <= 6)
    && new Set(state.shownWeeks).size === state.shownWeeks.length;
}

export function readProgram(storage = browserStorage): ReadResult {
  let raw: string | null;
  try { raw = storage().getItem(storageKey); } catch { return { kind: 'unavailable' }; }
  if (raw === null) return { kind: 'empty' };
  try {
    const parsed: unknown = JSON.parse(raw);
    return isProgramState(parsed) ? { kind: 'ready', state: parsed } : { kind: 'corrupt' };
  } catch { return { kind: 'corrupt' }; }
}

export function createProgram(profile: ProfileInput, id: string = crypto.randomUUID()): ProgramState {
  return { schemaVersion: 1, programId: id, profile, completions: [], shownWeeks: [] };
}

export function correctedProgram(current: ProgramState, profile: ProfileInput): ProgramState {
  return sameProfile(current.profile, profile) ? current : createProgram(profile);
}

function matchesStoredState(storage: StorageAccess, expected: ProgramState | null): boolean {
  const raw = storage.getItem(storageKey);
  if (expected === null) return raw === null;
  if (raw === null) return false;
  const parsed: unknown = JSON.parse(raw);
  return isProgramState(parsed) && JSON.stringify(parsed) === JSON.stringify(expected);
}

// A synchronous stale-state guard, not a cross-tab transaction or lock.
export function saveProgram(state: ProgramState, storage = browserStorage, expected?: ProgramState | null): boolean {
  if (!isProgramState(state)) return false;
  try {
    const target = storage();
    if (expected !== undefined && !matchesStoredState(target, expected)) return false;
    target.setItem(storageKey, JSON.stringify(state));
    return true;
  } catch { return false; }
}

export function resetProgram(storage = browserStorage, expected?: ProgramState): boolean {
  try {
    const target = storage();
    if (expected !== undefined && !matchesStoredState(target, expected)) return false;
    target.removeItem(storageKey);
    return true;
  } catch { return false; }
}
