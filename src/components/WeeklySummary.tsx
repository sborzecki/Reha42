import type { ProgramState } from '../types';
import { completionStats } from '../utils/completionStats';
import ActivitySummary from './ActivitySummary';
import Dialog from './Dialog';

export default function WeeklySummary({ program, day, week, error, onClose }: {
  program: ProgramState; day: number; week: number; error: string | null; onClose: () => void;
}) {
  const stats = completionStats(program, day, (week - 1) * 7 + 1, week * 7);
  return (
    <Dialog title={`Podsumowanie tygodnia ${week}`} onClose={onClose}>
      {error && <p role="alert" className="notice error">{error}</p>}
      {week === 6 && <p>To ostatni tydzień programu 42 dni. Historia pozostaje dostępna w statystykach.</p>}
      <ActivitySummary stats={stats} showDays />
      {week === 6 && <section aria-label="Podsumowanie całego programu">
        <h3>Cały program</h3>
        <ActivitySummary stats={completionStats(program, day)} />
      </section>}
      <p className="stats-neutral">To zapis aktywności, nie ocena gojenia ani skuteczności rehabilitacji. Nie nadrabiaj niewykonanych ćwiczeń.</p>
      <div className="actions"><button className="secondary" onClick={onClose}>Zamknij</button></div>
    </Dialog>
  );
}
