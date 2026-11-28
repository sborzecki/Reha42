import { describe, expect, it } from 'vitest';
import type { ProgramState } from '../types';
import { createProgram, correctedProgram, readProgram, saveProgram, storageKey } from './storage';
import { completionStats, latestCompletedWeek, markSummaryShown, pendingSummaryWeek, setCompletion, trackedExercises } from './completionStats';

const program = createProgram({ surgeryDate: '2026-11-01', surgeryType: 'open', defectWidthCm: 4, mesh: 'yes' }, 'synthetic');

describe('exercise completion', () => {
  it('records once, preserves other days, and removes an unchecked entry', () => {
    const dayOne = setCompletion(program, 1, 'breathing', true, 1);
    const dayTwo = setCompletion(dayOne, 2, 'breathing', true, 2);
    expect(dayTwo.completions).toHaveLength(2);
    expect(setCompletion(dayTwo, 2, 'breathing', true, 2)).toBe(dayTwo);
    expect(setCompletion(dayTwo, 2, 'breathing', false, 2).completions).toEqual(dayOne.completions);
    expect(program.completions).toEqual([]);
  });
  it.each([[0, 0, 'breathing'], [-1, -1, 'breathing'], [43, 43, 'bridge'],
    [1, 2, 'breathing'], [2, 1, 'breathing'], [1.5, 1.5, 'breathing'],
    [1, 1, 'bridge'], [1, 1, 'log-roll'], [29, 29, 'bike'], [1, 1, 'unknown']] as const)(
    'rejects edits outside current trackable exercises (%i/%i, %s)', (day, today, id) => {
      expect(setCompletion(program, day, id, true, today)).toBe(program);
    },
  );
  it('does not record unsupported profiles', () => {
    const unsupported = { ...program, profile: { ...program.profile, surgeryType: 'laparoscopic' as const } };
    expect(setCompletion(unsupported, 1, 'breathing', true, 1)).toBe(unsupported);
  });
  it('survives a storage roundtrip and preserves old activity on a failed write', () => {
    let raw: string | null = null;
    const storage = { getItem: () => raw, setItem: (_key: string, value: string) => { raw = value; }, removeItem: () => { raw = null; } };
    const next = setCompletion(program, 1, 'breathing', true, 1);
    expect(saveProgram(next, () => storage)).toBe(true);
    expect(readProgram(() => storage)).toEqual({ kind: 'ready', state: next });
    const uncheck = setCompletion(next, 1, 'breathing', false, 1);
    expect(saveProgram(uncheck, () => ({ ...storage, setItem: () => { throw new Error('quota'); } }))).toBe(false);
    expect(JSON.parse(raw!)).toEqual(next);
  });
});

describe('activity statistics', () => {
  it.each([[1, 3], [3, 3], [4, 4], [14, 4], [15, 4], [28, 4], [29, 3], [42, 3], [43, 0]])(
    'uses the stage exercise count on day %i', (day, count) => expect(trackedExercises(day)).toHaveLength(count),
  );
  it.each([[1, 25], [2, 28], [3, 28], [4, 28], [5, 21], [6, 21]])(
    'uses the correct denominator for week %i', (week, total) => {
      expect(completionStats(program, 43, (week - 1) * 7 + 1, week * 7).total).toBe(total);
    },
  );
  it('counts current and elapsed days only and caps the complete program at 42', () => {
    expect(completionStats(program, 4).total).toBe(13);
    expect(completionStats(program, 42).total).toBe(151);
    expect(completionStats(program, 100).total).toBe(151);
    expect(completionStats(program, 100).days).toHaveLength(42);
    expect(completionStats(program, 43, 43, 43).days).toEqual([]);
  });
  it('distinguishes no elapsed days, no recorded activity, and no plan', () => {
    expect(completionStats(program, 0)).toMatchObject({ percent: null, total: 0, supported: true });
    expect(completionStats(program, -3)).toMatchObject({ percent: null, total: 0 });
    expect(completionStats(program, 1)).toMatchObject({ percent: 0, completed: 0, total: 3 });
    expect(completionStats({ ...program, profile: { ...program.profile, mesh: 'unknown' } }, 42))
      .toMatchObject({ supported: false, percent: null, total: 0 });
  });
  it('filters foreign programs, unknown/optional exercises, duplicates and future entries', () => {
    const state: ProgramState = { ...program, completions: [
      { programId: program.programId, day: 1, exerciseId: 'breathing', completed: true },
      { programId: program.programId, day: 1, exerciseId: 'breathing', completed: true },
      { programId: 'foreign', day: 1, exerciseId: 'ankle', completed: true },
      { programId: program.programId, day: 1, exerciseId: 'log-roll', completed: true },
      { programId: program.programId, day: 1, exerciseId: 'unknown', completed: true },
      { programId: program.programId, day: 2, exerciseId: 'ankle', completed: true },
    ] };
    expect(completionStats(state, 1)).toMatchObject({ completed: 1, total: 3, percent: 33, activeDays: 1 });
    expect(completionStats(state, 2)).toMatchObject({ completed: 2, total: 6, percent: 33, activeDays: 2 });
  });
  it('handles partial weeks and never transfers undone exercises', () => {
    const next = setCompletion(program, 8, 'breathing', true, 8);
    expect(completionStats(next, 8, 8, 14)).toMatchObject({ completed: 1, total: 4, activeDays: 1 });
    expect(completionStats(next, 8, 1, 7)).toMatchObject({ completed: 0, total: 25 });
    expect(completionStats(next, 8, 15, 21).percent).toBeNull();
  });
});

describe('weekly summary lifecycle', () => {
  it.each([[0, null], [1, null], [7, null], [8, 1], [14, 1], [15, 2], [22, 3],
    [29, 4], [36, 5], [42, 5], [43, 6], [200, 6]] as const)(
    'only finishes a week at the next day (%i)', (day, week) => expect(latestCompletedWeek(day)).toBe(week),
  );
  it('selects only the latest completed week after a long break', () => {
    expect(pendingSummaryWeek(program, 36)).toBe(5);
    const shown = markSummaryShown(program, 5);
    expect(shown.shownWeeks).toEqual([5]);
    expect(pendingSummaryWeek(shown, 36)).toBeNull();
    expect(pendingSummaryWeek(shown, 22)).toBeNull();
    expect(pendingSummaryWeek(shown, 43)).toBe(6);
  });
  it('does not repeat a marker after persistence and resets markers only on real corrections', () => {
    const shown = markSummaryShown(program, 1);
    let raw = '';
    const storage = { getItem: (key: string) => key === storageKey ? raw : null,
      setItem: (_key: string, value: string) => { raw = value; }, removeItem: () => { raw = ''; } };
    expect(saveProgram(shown, () => storage)).toBe(true);
    const loaded = readProgram(() => storage);
    if (loaded.kind !== 'ready') throw new Error('Invalid fixture');
    expect(pendingSummaryWeek(loaded.state, 8)).toBeNull();
    expect(correctedProgram(loaded.state, program.profile).shownWeeks).toEqual([1]);
    expect(correctedProgram(loaded.state, { ...program.profile, defectWidthCm: 5 }).shownWeeks).toEqual([]);
    expect(markSummaryShown(shown, 1)).toBe(shown);
  });
  it('shows no automatic summary without a dedicated plan', () => {
    expect(pendingSummaryWeek({ ...program, profile: { ...program.profile, surgeryType: 'laparoscopic' } }, 43)).toBeNull();
  });
});
