import { stages } from '../data/profiles';

const dayInMilliseconds = 86_400_000;

// UTC is used only to number calendar dates, never to measure local elapsed hours.
function dayNumber(year: number, month: number, day: number): number {
  const date = new Date(0);
  date.setUTCFullYear(year, month - 1, day);
  date.setUTCHours(0, 0, 0, 0);
  return date.getTime() / dayInMilliseconds;
}

export function isCalendarDate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const [year, month, day] = value.split('-').map(Number);
  if (year < 1 || month < 1 || month > 12 || day < 1 || day > 31) return false;
  const date = new Date(dayNumber(year, month, day) * dayInMilliseconds);
  return date.getUTCFullYear() === year && date.getUTCMonth() + 1 === month && date.getUTCDate() === day;
}

export function calendarDay(surgeryDate: string, now = new Date()): number {
  if (!isCalendarDate(surgeryDate) || !Number.isFinite(now.getTime())) {
    throw new Error('Invalid calendar date');
  }
  const [year, month, day] = surgeryDate.split('-').map(Number);
  return dayNumber(now.getFullYear(), now.getMonth() + 1, now.getDate()) - dayNumber(year, month, day);
}

export function stageForDay(day: number) {
  return stages.find((stage) => day >= stage.fromDay && day <= stage.toDay);
}

export function nextLocalMidnight(now = new Date()): number {
  const next = new Date(now);
  next.setHours(24, 0, 0, 0);
  return next.getTime() - now.getTime();
}
