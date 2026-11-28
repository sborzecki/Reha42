import { describe, expect, it } from 'vitest';
import { calendarDay, isCalendarDate, nextLocalMidnight, stageForDay } from './calendarDay';

describe('local calendar dates', () => {
  it.each(['2026-02-29', '2026-13-01', '2026-04-31', '0000-01-01', '2026-1-01', '', 'invalid'])(
    'rejects invalid date %s', (value) => expect(isCalendarDate(value)).toBe(false),
  );
  it.each(['2024-02-29', '2000-02-29', '0001-01-01', '2026-11-26'])(
    'accepts calendar date %s', (value) => expect(isCalendarDate(value)).toBe(true),
  );
  it.each([
    ['2026-11-26', new Date(2026, 10, 26, 23, 59), 0],
    ['2026-11-26', new Date(2026, 10, 27, 0, 1), 1],
    ['2026-11-28', new Date(2026, 10, 26, 12), -2],
    ['2026-03-28', new Date(2026, 2, 30, 0, 1), 2],
    ['2026-10-24', new Date(2026, 9, 26, 0, 1), 2],
    ['2024-02-28', new Date(2024, 2, 1), 2],
    ['2025-12-31', new Date(2026, 0, 1), 1],
    ['0099-12-31', new Date('0100-01-01T00:01:00'), 1],
  ])('counts calendar days for %s', (start, now, expected) => {
    expect(calendarDay(start, now)).toBe(expected);
  });
  it.each([[0, undefined], [1, 'Mobilizacja'], [3, 'Mobilizacja'], [4, 'Mobilność'],
    [14, 'Mobilność'], [15, 'Delikatna aktywacja'], [28, 'Delikatna aktywacja'],
    [29, 'Wstępne wzmacnianie'], [42, 'Wstępne wzmacnianie'], [43, undefined]] as const)(
    'selects stage at day %i', (day, title) => expect(stageForDay(day)?.title).toBe(title),
  );
  it('schedules the next local midnight across a 23-hour day', () => {
    expect(new Date(2026, 2, 29).getTimezoneOffset()).toBe(-60);
    expect(nextLocalMidnight(new Date(2026, 2, 29))).toBe(23 * 3_600_000);
  });
  it('schedules the next local midnight across a 25-hour day', () => {
    expect(nextLocalMidnight(new Date(2026, 9, 25))).toBe(25 * 3_600_000);
  });
  it('rejects invalid calculation inputs', () => {
    expect(() => calendarDay('2026-02-30')).toThrow();
    expect(() => calendarDay('2026-01-01', new Date(NaN))).toThrow();
  });
});
