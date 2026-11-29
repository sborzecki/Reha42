import type { Exercise, StageExercise } from '../types';

export default function ExerciseCard({ exercise, entry, canRecord, checked, onChange }: {
  exercise: Exercise;
  entry: StageExercise;
  canRecord: boolean;
  checked: boolean;
  onChange: (completed: boolean) => void;
}) {
  return (
    <article className="exercise-card" aria-labelledby={`exercise-${exercise.id}`}>
      <img src={`${import.meta.env.BASE_URL}exercises/${exercise.id}.jpg`} alt={exercise.imageAlt} width="960" height="480" loading="lazy" />
      <div className="exercise-body">
        <h3 id={`exercise-${exercise.id}`}>{exercise.name}</h3>
        <p className="exercise-dose"><span>Orientacyjnie: </span>{entry.suggestedDose}</p>
        <p>{exercise.instructions}</p>
        <p className="exercise-precaution">{exercise.precautions}</p>
        {!entry.trackable && <p className="field-hint">Wskazówka opcjonalna — bez odhaczania i poza statystykami.</p>}
        {canRecord && entry.trackable && <label className="completion-control">
          <input type="checkbox" checked={checked} onChange={(event) => onChange(event.target.checked)} />
          <span>Wykonano: {exercise.name}</span>
        </label>}
      </div>
    </article>
  );
}
