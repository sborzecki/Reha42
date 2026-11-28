import type { ActivityStats } from '../utils/completionStats';

export default function ActivitySummary({ stats, showDays = false }: { stats: ActivityStats; showDays?: boolean }) {
  if (!stats.supported) return <p>Brak dedykowanego planu — nie obliczamy wyniku aktywności.</p>;
  if (!stats.days.length) return <p>Brak dni rehabilitacji w wybranym zakresie. Przyszłe dni nie są wliczane.</p>;
  return (
    <div className="activity-summary">
      <p className="stats-range">Zakres: dni {stats.days[0].day}–{stats.days[stats.days.length - 1].day}</p>
      <dl className="stats-metrics">
        <div><dt>Wykonane / w poradniku</dt><dd>{stats.completed} / {stats.total}</dd></div>
        <div><dt>Odnotowana aktywność</dt><dd>{stats.percent}%</dd></div>
        <div><dt>Dni z aktywnością</dt><dd>{stats.activeDays}</dd></div>
      </dl>
      <progress className="activity-progress" aria-label="Odnotowana aktywność w wybranym zakresie" max={stats.total} value={stats.completed} />
      {!stats.completed && <p>Nie odnotowano wykonania ćwiczeń w tym zakresie.</p>}
      {showDays && <ul className="daily-bars" aria-label="Aktywność w poszczególnych dniach">
        {stats.days.map((day) => <li key={day.day}>
          <span>Dzień {day.day}</span>
          <progress aria-label={`Wykonane ćwiczenia — dzień ${day.day}`} max={day.total} value={day.completed} />
          <span>{day.completed} / {day.total}</span>
        </li>)}
      </ul>}
      <p className="field-hint">Każde ćwiczenie liczy się raz dziennie, niezależnie od liczby serii. Opcjonalny rower i technika wstawania nie są wliczane.</p>
    </div>
  );
}
