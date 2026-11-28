import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import type { ProgramState } from '../types';
import { createProgram } from '../utils/storage';
import { completionStats, setCompletion } from '../utils/completionStats';
import StageGuide from './StageGuide';
import ActivitySummary from './ActivitySummary';

const now = new Date(2026, 10, 26, 12);
const program = createProgram({ surgeryDate: '2026-11-25', surgeryType: 'open', defectWidthCm: 4, mesh: 'yes' }, 'synthetic-markup');
const renderGuide = (state: ProgramState) => renderToStaticMarkup(createElement(StageGuide, {
  program: state, now, error: null, onCompletion: () => {},
}));

describe('guide and statistics markup (without browser interaction)', () => {
  it('renders day-one exercises with three completion controls and optional guidance', () => {
    const markup = renderGuide(program);
    expect(markup.match(/type="checkbox"/g)).toHaveLength(3);
    expect(markup.match(/class="exercise-card"/g)).toHaveLength(4);
    expect(markup).toContain('Zapisano dziś: 0 z 3 ćwiczeń');
    expect(markup).toContain('Wstawanie przez bok');
    expect(markup).toContain('112/999');
    expect(markup).toContain('Materiał roboczy');
    expect(markup).toContain('przyszły — podgląd');
  });
  it.each(['2026-11-26', '2026-11-27'])(
    'renders no exercise cards before the program begins (%s)', (surgeryDate) => {
      const markup = renderGuide({ ...program, profile: { ...program.profile, surgeryDate } });
      expect(markup).not.toContain('class="exercise-card"');
      expect(markup).not.toContain('type="checkbox"');
    },
  );
  it('retains completed-program previews without completion controls', () => {
    const markup = renderGuide({ ...program, profile: { ...program.profile, surgeryDate: '2026-10-14' } });
    expect(markup).toContain('Program 42 dni zakończony');
    expect(markup).toContain('Podgląd etapu — bez zapisu wykonania.');
    expect(markup).toContain('class="exercise-card"');
    expect(markup).not.toContain('type="checkbox"');
  });
  it('does not present an exercise plan, stage name or progress for an unsupported profile', () => {
    const unsupported = { ...program, profile: { ...program.profile, surgeryType: 'laparoscopic' as const } };
    const markup = renderGuide(unsupported);
    expect(markup).toContain('Brak dedykowanego planu');
    expect(markup).not.toContain('class="exercise-card"');
    expect(markup).not.toContain('Mobilizacja');
    expect(markup).not.toContain('type="checkbox"');
    const stats = renderToStaticMarkup(createElement(ActivitySummary, { stats: completionStats(unsupported, 1) }));
    expect(stats).toContain('nie obliczamy wyniku');
    expect(stats).not.toContain('0%');
  });
  it('renders a recorded completion and its actual fraction', () => {
    const next = setCompletion(program, 1, 'breathing', true, 1);
    const markup = renderGuide(next);
    expect(markup).toContain('Zapisano dziś: 1 z 3 ćwiczeń');
    expect(markup.match(/checked=""/g)).toHaveLength(1);
    const stats = renderToStaticMarkup(createElement(ActivitySummary, { stats: completionStats(next, 1), showDays: true }));
    expect(stats).toContain('33%');
    expect(stats).toContain('Dzień 1');
    expect(stats).toContain('max="3" value="1"');
  });
  it('exposes storage errors even without a supported active exercise list', () => {
    const states: ProgramState[] = [program,
      { ...program, profile: { ...program.profile, surgeryType: 'laparoscopic' } },
      { ...program, profile: { ...program.profile, surgeryDate: '2026-11-27' } }];
    for (const state of states) {
      const markup = renderToStaticMarkup(createElement(StageGuide, {
        program: state, now, error: 'Nie udało się odczytać aktualnych danych programu.', onCompletion: () => {},
      }));
      expect(markup).toContain('role="alert"');
      expect(markup).toContain('Nie udało się odczytać aktualnych danych programu.');
    }
  });
});
