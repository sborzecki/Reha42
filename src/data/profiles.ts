import type { ProfileInput, Stage } from '../types';

export const referenceProfile = {
  id: 'open-mesh-4cm-draft',
  conditions: { surgeryType: 'open', defectWidthCm: 4, mesh: 'yes' } satisfies Partial<ProfileInput>,
  evidenceNotes: 'Draft reference copied from REHABILITATION.md. Not a verified clinical protocol. Implant type and complication status are not collected; no clinical suitability is inferred.',
};

// Doses are stage-specific; do not infer progressions or add exercises across stages.
export const stages: Stage[] = [
  {
    fromDay: 1, toDay: 3, title: 'Mobilizacja',
    exercises: [
      { exerciseId: 'breathing', suggestedDose: '5–10 oddechów', trackable: true },
      { exerciseId: 'ankle', suggestedDose: '15–20 ruchów', trackable: true },
      { exerciseId: 'walk', suggestedDose: 'Krótkie spacery 3–5 min według tolerancji', trackable: true },
      { exerciseId: 'log-roll', suggestedDose: 'Technika codzienna', trackable: false },
    ],
  },
  {
    fromDay: 4, toDay: 14, title: 'Mobilność',
    exercises: [
      { exerciseId: 'breathing', suggestedDose: 'Spokojne oddechy — bez wymuszania', trackable: true },
      { exerciseId: 'heel', suggestedDose: '2 × 8 na stronę', trackable: true },
      { exerciseId: 'calf', suggestedDose: '2 × 10', trackable: true },
      { exerciseId: 'walk', suggestedDose: 'Stopniowo do 15–30 min łącznie dziennie według tolerancji', trackable: true },
    ],
  },
  {
    fromDay: 15, toDay: 28, title: 'Delikatna aktywacja',
    exercises: [
      { exerciseId: 'core', suggestedDose: '2 × 6–8 (3–5 s)', trackable: true },
      { exerciseId: 'pelvis', suggestedDose: '2 × 8', trackable: true },
      { exerciseId: 'chair', suggestedDose: '2 × 8', trackable: true },
      { exerciseId: 'walk', suggestedDose: 'Do 30–45 min według tolerancji', trackable: true },
    ],
  },
  {
    fromDay: 29, toDay: 42, title: 'Wstępne wzmacnianie',
    exercises: [
      { exerciseId: 'bridge', suggestedDose: '2 × 8', trackable: true },
      { exerciseId: 'bird', suggestedDose: '2 × 6 na stronę', trackable: true },
      { exerciseId: 'wall', suggestedDose: '2 × 8', trackable: true },
      { exerciseId: 'bike', suggestedDose: 'Opcjonalnie 10–20 min, minimalny opór', trackable: false },
    ],
  },
];
