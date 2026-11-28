import { useState } from 'react';
import type { ProgramState } from '../types';
import { stages } from '../data/profiles';
import { exercises } from '../data/exercises';
import { calendarDay, stageForDay } from '../utils/calendarDay';
import { selectProfile } from '../utils/selectProfile';
import { completionStats } from '../utils/completionStats';
import ExerciseCard from './ExerciseCard';
import SafetyNotice from './SafetyNotice';

export default function StageGuide({ program, now, error, onCompletion }: {
  program: ProgramState; now: Date; error: string | null;
  onCompletion: (day: number, exerciseId: string, completed: boolean) => void;
}) {
  const [selectedStage, setSelectedStage] = useState<number | null>(null);
  const day = calendarDay(program.profile.surgeryDate, now);
  const stage = stageForDay(day);
  const displayed = stages.find((item) => item.fromDay === selectedStage) ?? stage ?? stages[day > 42 ? 3 : 0];
  const isToday = !!stage && displayed.fromDay === stage.fromDay;
  const todayStats = completionStats(program, day, day, day);
  const week = day >= 1 && day <= 42 ? Math.ceil(day / 7) : null;
  const reference = selectProfile(program.profile) === 'reference';
  const title = day < 0 ? 'Przed operacją' : day === 0 ? 'Dzień operacji'
    : day > 42 ? 'Program 42 dni zakończony' : `Dzień ${day} z 42`;
  return (
    <section aria-labelledby="guide-title" className="guide">
      <div className="guide-heading">
        <p className="eyebrow">Twój poradnik</p>
        <h1 id="guide-title">{title}</h1>
        {stage && <p className="stage-name">{reference && <>{stage.title} · </>}<span>Tydzień {week}</span></p>}
        {day < 0 && <p>Data operacji jest w przyszłości. Ćwiczenia nie są dostępne na dziś.</p>}
        {day === 0 && <p>Dzień operacji to dzień 0. Zakres poradnika zaczyna się od kolejnego dnia.</p>}
        {day > 42 && <p>Nie ma nowych zadań. Zapisane dane i historia pozostają w tej przeglądarce.</p>}
      </div>
      {error && <p className="notice error" role="alert">{error}</p>}
      <div className="notice">
        {reference ? <>
          <h2>Roboczy profil referencyjny</h2>
          <p>Operacja otwarta, wrota 4 cm, siatka. Materiał nie jest zweryfikowanym protokołem ani potwierdzeniem gotowości do ćwiczeń.</p>
        </> : <>
          <h2>Brak dedykowanego planu</h2>
          <p>Dla podanych parametrów nie ma udokumentowanego zestawu ćwiczeń. Plan referencyjny nie zostanie przypisany do tego wariantu.</p>
          <p>Informacje o spokojnym chodzeniu i dopuszczalnym wysiłku sprawdź w zaleceniach wypisowych.</p>
        </>}
      </div>
      <SafetyNotice />
      {reference && day >= 1 && <>
        {stage && <div className="today-progress" aria-live="polite">
          <p><strong>Zapisano dziś: {todayStats.completed} z {todayStats.total} ćwiczeń</strong></p>
          <progress aria-label="Odnotowane wykonanie ćwiczeń bieżącego dnia" max={todayStats.total} value={todayStats.completed} />
          <p className="field-hint">Odhaczanie jest opcjonalne. Wynik nie określa gotowości do wysiłku.</p>
        </div>}
        <div className="stage-picker field">
          <label htmlFor="guide-stage">Etap poradnika</label>
          <select id="guide-stage" value={displayed.fromDay} onChange={(event) => setSelectedStage(Number(event.target.value))}>
            {stages.map((item) => <option key={item.fromDay} value={item.fromDay}>
              Dni {item.fromDay}–{item.toDay} · {item.title}{stage?.fromDay === item.fromDay ? ' (bieżący)'
                : item.fromDay > day ? ' (przyszły — podgląd)' : ' (wcześniejszy — podgląd)'}
            </option>)}
          </select>
        </div>
        {!isToday && <p className="notice preview-notice"><strong>Podgląd etapu — bez zapisu wykonania.</strong> Przeglądanie innych etapów nie oznacza gotowości do ćwiczeń. Sam upływ dni nie świadczy o gotowości do wysiłku.</p>}
        <h2 className="exercise-section-title">{displayed.title} · dni {displayed.fromDay}–{displayed.toDay}</h2>
        <p className="field-hint">Materiał roboczy; dawki są przykładowe, nie obowiązkowe. Etapy 15–42 to przykłady na późniejszy okres, o ile odpowiadają zaleceniom pooperacyjnym i przebiegowi gojenia.</p>
        <p className="field-hint">Ilustracje są schematyczne. Instrukcja tekstowa ma pierwszeństwo; ilustracje także wymagają przeglądu medycznego.</p>
        <div className="exercise-list">
          {displayed.exercises.map((entry) => <ExerciseCard key={entry.exerciseId} exercise={exercises[entry.exerciseId]} entry={entry}
            canRecord={isToday} checked={program.completions.some((item) => item.programId === program.programId && item.day === day && item.exerciseId === entry.exerciseId)}
            onChange={(completed) => onCompletion(day, entry.exerciseId, completed)} />)}
        </div>
      </>}
    </section>
  );
}
