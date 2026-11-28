import { useState } from 'react';
import type { ProgramState } from '../types';
import { completionStats } from '../utils/completionStats';
import ActivitySummary from './ActivitySummary';
import Dialog from './Dialog';

export default function StatsDialog({ program, day, onClose }: { program: ProgramState; day: number; onClose: () => void }) {
  const [filter, setFilter] = useState('day');
  const [week, setWeek] = useState(Math.max(1, Math.min(6, Math.ceil(day / 7))));
  const currentWeek = Math.max(1, Math.min(6, Math.ceil(day / 7)));
  const selectedWeek = filter === 'week' ? week : currentWeek;
  const from = filter === 'day' ? day : filter === 'all' ? 1 : (selectedWeek - 1) * 7 + 1;
  const to = filter === 'day' ? day : filter === 'all' ? 42 : selectedWeek * 7;
  const stats = completionStats(program, day, from, to);

  return (
    <Dialog title="Statystyki" onClose={onClose}>
      <div className="field">
        <label htmlFor="stats-filter">Zakres statystyk</label>
        <select id="stats-filter" value={filter} onChange={(event) => setFilter(event.target.value)}>
          <option value="day">Bieżący dzień</option>
          <option value="current-week">{day > 42 ? 'Ostatni tydzień programu' : 'Bieżący tydzień'}</option>
          <option value="week">Wybrany tydzień</option>
          <option value="all">Cały okres do dziś</option>
        </select>
      </div>
      {filter === 'week' && <div className="field">
        <label htmlFor="stats-week">Tydzień rehabilitacji</label>
        <select id="stats-week" value={week} onChange={(event) => setWeek(Number(event.target.value))}>
          {[1, 2, 3, 4, 5, 6].map((value) => <option key={value} value={value}>Tydzień {value} · dni {(value - 1) * 7 + 1}–{value * 7}</option>)}
        </select>
      </div>}
      <div aria-live="polite"><ActivitySummary stats={stats} showDays={filter === 'week' || filter === 'current-week'} /></div>
      <p className="stats-neutral">Statystyki opisują zapis aktywności, nie stan zdrowia ani gotowość do wysiłku. Nie trzeba nadrabiać niewykonanych ćwiczeń.</p>
      <div className="actions"><button className="secondary" onClick={onClose}>Zamknij</button></div>
    </Dialog>
  );
}
