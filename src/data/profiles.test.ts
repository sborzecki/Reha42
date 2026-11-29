import { existsSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { exercises } from './exercises';
import { stages } from './profiles';

describe('documented draft content and local artwork', () => {
  it('covers days 1–42 without gaps, duplicate stages, or unknown exercises', () => {
    expect(stages.map((stage) => [stage.fromDay, stage.toDay])).toEqual([[1, 3], [4, 14], [15, 28], [29, 42]]);
    for (const stage of stages) {
      expect(new Set(stage.exercises.map((entry) => entry.exerciseId)).size).toBe(stage.exercises.length);
      for (const entry of stage.exercises) {
        expect(exercises[entry.exerciseId]?.instructions).toBeTruthy();
        expect(entry.suggestedDose).toBeTruthy();
      }
    }
  });
  it('keeps the two optional items outside completion counts', () => {
    expect(stages.flatMap((stage) => stage.exercises).filter((entry) => !entry.trackable).map((entry) => entry.exerciseId))
      .toEqual(['log-roll', 'bike']);
  });
  it('provides local JPEG illustrations and descriptive alt text for every exercise', () => {
    for (const exercise of Object.values(exercises)) {
      const file = `public/exercises/${exercise.id}.jpg`;
      expect(exercise.imageAlt.length).toBeGreaterThan(20);
      expect(existsSync(file)).toBe(true);
      const jpeg = readFileSync(file);
      expect(jpeg.subarray(0, 3).toString('hex')).toBe('ffd8ff');
      expect(jpeg.subarray(-2).toString('hex')).toBe('ffd9');
    }
    expect(existsSync('public/exercises/ASSET_NOTES.txt')).toBe(true);
  });
});
