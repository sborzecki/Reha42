import type { ProgramState } from '../types';
import { stageForDay } from './calendarDay';
import { selectProfile } from './selectProfile';

export interface DayActivity {
  day: number;
  completed: number;
  total: number;
}

export interface ActivityStats {
  supported: boolean;
  completed: number;
  total: number;
  percent: number | null;
  activeDays: number;
  days: DayActivity[];
}

export function trackedExercises(day: number): string[] {
  return stageForDay(day)?.exercises.filter((item) => item.trackable).map((item) => item.exerciseId) ?? [];
}

export function completionStats(program: ProgramState, today: number, fromDay = 1, toDay = 42): ActivityStats {
  const supported = selectProfile(program.profile) === 'reference';
  const empty: ActivityStats = { supported, completed: 0, total: 0, percent: null, activeDays: 0, days: [] };
  if (!supported || !Number.isInteger(today) || !Number.isInteger(fromDay) || !Number.isInteger(toDay)) return empty;
  const from = Math.max(1, fromDay);
  const to = Math.min(42, today, toDay);
  const completions = new Set(program.completions
    .filter((item) => item.programId === program.programId && item.completed)
    .map((item) => JSON.stringify([item.day, item.exerciseId])));
  const days: DayActivity[] = [];
  for (let day = from; day <= to; day++) {
    const ids = trackedExercises(day);
    days.push({ day, total: ids.length, completed: ids.filter((id) => completions.has(JSON.stringify([day, id]))).length });
  }
  const completed = days.reduce((sum, day) => sum + day.completed, 0);
  const total = days.reduce((sum, day) => sum + day.total, 0);
  return { supported, completed, total, percent: total ? Math.round(completed / total * 100) : null,
    activeDays: days.filter((day) => day.completed > 0).length, days };
}

export function setCompletion(program: ProgramState, day: number, exerciseId: string, completed: boolean, today: number): ProgramState {
  if (!Number.isInteger(day) || day !== today || day < 1 || day > 42
    || selectProfile(program.profile) !== 'reference' || !trackedExercises(day).includes(exerciseId)) return program;
  const exists = program.completions.some((item) => item.programId === program.programId && item.day === day && item.exerciseId === exerciseId);
  if (exists === completed) return program;
  const completions = program.completions.filter((item) => !(item.day === day && item.exerciseId === exerciseId));
  if (completed) completions.push({ programId: program.programId, day, exerciseId, completed: true });
  return { ...program, completions };
}

export function latestCompletedWeek(today: number): number | null {
  if (!Number.isInteger(today) || today < 8) return null;
  return Math.min(6, Math.floor((today - 1) / 7));
}

export function pendingSummaryWeek(program: ProgramState, today: number): number | null {
  if (selectProfile(program.profile) !== 'reference') return null;
  const week = latestCompletedWeek(today);
  return week !== null && week > Math.max(0, ...program.shownWeeks) ? week : null;
}

export function markSummaryShown(program: ProgramState, week: number): ProgramState {
  if (!Number.isInteger(week) || week < 1 || week > 6 || program.shownWeeks.includes(week)) return program;
  return { ...program, shownWeeks: [...program.shownWeeks, week] };
}
