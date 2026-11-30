import { useEffect, useRef, useState } from 'react';
import type { ProfileInput } from './types';
import Dialog from './components/Dialog';
import ProfileForm from './components/ProfileForm';
import SettingsDialog from './components/SettingsDialog';
import StageGuide from './components/StageGuide';
import StatsDialog from './components/StatsDialog';
import WeeklySummary from './components/WeeklySummary';
import { correctedProgram, createProgram, readProgram, resetProgram, saveProgram, storageKey } from './utils/storage';
import { sameProfile } from './utils/profile';
import { useCurrentDate } from './utils/useCurrentDate';
import { calendarDay } from './utils/calendarDay';
import { markSummaryShown, pendingSummaryWeek, setCompletion } from './utils/completionStats';

const saveError = 'Nie udało się zapisać danych w przeglądarce. Dotychczasowe dane pozostają bez zmian. Pamięć może być niedostępna lub program zmienił się w innej karcie. Odśwież aplikację i spróbuj ponownie.';
type ActiveDialog = { kind: 'settings' } | { kind: 'stats' } | { kind: 'weekly'; week: number } | null;

export default function App() {
  const [snapshot, setSnapshot] = useState(readProgram);
  const [modal, setModal] = useState<ActiveDialog>(null);
  const [summaryError, setSummaryError] = useState<string | null>(null);
  const [recoveryProfile, setRecoveryProfile] = useState<ProfileInput | null>(null);
  const [error, setError] = useState<string | null>(null);
  const now = useCurrentDate();
  const program = snapshot.kind === 'ready' ? snapshot.state : null;
  const summarySession = useRef({ shown: new Set<string>(), deferred: null as { programId: string; at: Date } | null });

  useEffect(() => {
    function synchronize(event: StorageEvent) {
      if (event.key !== null && event.key !== storageKey) return;
      const latest = readProgram();
      if (latest.kind === 'unavailable') {
        setError('Nie udało się odczytać aktualnych danych programu. Sprawdź ustawienia pamięci i odśwież aplikację.');
        return;
      }
      const sameProgram = program && latest.kind === 'ready' && latest.state.programId === program.programId
        && sameProfile(latest.state.profile, program.profile);
      if (!sameProgram) {
        setModal(null);
        setRecoveryProfile(null);
      }
      setSnapshot(latest);
      setError(null);
    }
    window.addEventListener('storage', synchronize);
    return () => window.removeEventListener('storage', synchronize);
  }, [program]);

  useEffect(() => {
    if (!program || modal) return;
    const latest = readProgram();
    if (latest.kind === 'empty' || latest.kind === 'corrupt'
      || (latest.kind === 'ready' && JSON.stringify(latest.state) !== JSON.stringify(program))) {
      setSnapshot(latest);
      return;
    }
    // A newly saved/corrected program starts with empty markers. Check its
    // summary on the next activation/midnight update, or on the next launch.
    const deferred = summarySession.current.deferred;
    if (deferred?.programId === program.programId && deferred.at === now) return;
    const week = pendingSummaryWeek(program, calendarDay(program.profile.surgeryDate, now));
    if (week === null) return;
    const key = `${program.programId}/${week}`;
    if (summarySession.current.shown.has(key)) return;
    summarySession.current.shown.add(key);
    const next = markSummaryShown(program, week);
    if (saveProgram(next, undefined, program)) {
      setSnapshot({ kind: 'ready', state: next });
      setSummaryError(null);
    } else {
      setSummaryError('Nie udało się zapisać informacji o wyświetleniu podsumowania. Może pojawić się ponownie przy następnym uruchomieniu. Historia ćwiczeń pozostała bez zmian.');
    }
    setModal({ kind: 'weekly', week });
  }, [program, now, modal]);

  function persist(profile: ProfileInput, replaceExisting = false): string | null {
    if (program && sameProfile(program.profile, profile)) return null;
    const next = program ? correctedProgram(program, profile) : createProgram(profile);
    if (!saveProgram(next, undefined, program ?? (replaceExisting ? undefined : null))) return saveError;
    summarySession.current.deferred = { programId: next.programId, at: now };
    setSnapshot({ kind: 'ready', state: next });
    setError(null);
    return null;
  }

  function start(profile: ProfileInput) {
    setError(null);
    const current = readProgram();
    if (current.kind === 'unavailable') {
      setError('Pamięć przeglądarki jest niedostępna. Konfiguracja nie została zapisana. Sprawdź ustawienia pamięci i spróbuj ponownie.');
    } else if (current.kind === 'corrupt' || current.kind === 'ready') {
      setRecoveryProfile(profile);
    } else setError(persist(profile));
  }

  return (
    <div className="app-shell">
      <a className="skip-link" href="#main">Przejdź do treści</a>
      <header className="app-header">
        <div className="brand" aria-label="Reha42">
          <span className="brand-symbol" aria-hidden="true">+</span>
          <span>Reha<span className="brand-number">42</span></span>
        </div>
        {program ? <div className="header-actions">
          <button className="secondary" onClick={() => setModal({ kind: 'stats' })}>Statystyki</button>
          <button className="settings-button secondary" aria-label="Ustawienia" onClick={() => setModal({ kind: 'settings' })}>
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" aria-hidden="true" focusable="false">
              <path d="M9.02 4.79L10.26 2.15L13.74 2.15L14.98 4.79L17.74 3.81L20.19 6.26L19.21 9.02L21.85 10.26L21.85 13.74L19.21 14.98L20.19 17.74L17.74 20.19L14.98 19.21L13.74 21.85L10.26 21.85L9.02 19.21L6.26 20.19L3.81 17.74L4.79 14.98L2.15 13.74L2.15 10.26L4.79 9.02L3.81 6.26L6.26 3.81Z" />
              <circle cx="12" cy="12" r="3.25" />
            </svg>
          </button>
        </div> : <span className="header-label">42 dni · krok po kroku</span>}
      </header>
      <main id="main" tabIndex={-1}>
        {program ? <StageGuide key={program.programId} program={program} now={now} error={error} onCompletion={(day, exerciseId, completed) => {
          const next = setCompletion(program, day, exerciseId, completed, calendarDay(program.profile.surgeryDate));
          if (next === program) return;
          if (!saveProgram(next, undefined, program)) { setError(saveError); return; }
          setSnapshot({ kind: 'ready', state: next });
          setError(null);
        }} /> : <section className="onboarding" aria-labelledby="onboarding-title">
          <div className="onboarding-intro">
            <p className="eyebrow">Zacznij tutaj</p>
            <h1 id="onboarding-title">Twój poradnik,<br />od pierwszego dnia.</h1>
            <p>Poradnik domowych ćwiczeń na 42 dni po operacji przepukliny pępkowej.</p>
            <p>Podaj dane operacji, aby sprawdzić dostępność planu. Uzupełniasz je raz — później możesz je poprawić w ustawieniach.</p>
            <div className="local-note">
              <span className="local-symbol" aria-hidden="true">⌂</span>
              <div><strong>Dane zostają u Ciebie</strong><p>Bez konta i przesyłania danych. Zapis tylko w tej przeglądarce.</p></div>
            </div>
          </div>
          <div className="form-panel">
            <h2>Dane operacji</h2>
            <p className="form-description">Sprawdź informacje w dokumentacji wypisowej.</p>
            {snapshot.kind === 'corrupt' && <p className="notice error" role="alert">Nie można odczytać zapisanego programu. Dane nie zostały usunięte. Zastąpienie ich nowym programem będzie wymagało potwierdzenia.</p>}
            {snapshot.kind === 'unavailable' && <p className="notice error" role="alert">Pamięć przeglądarki jest niedostępna. Nie możemy zapewnić trwałego zapisu danych.</p>}
            {!recoveryProfile && error && <p className="notice error" role="alert">{error}</p>}
            <ProfileForm onSubmit={start} />
          </div>
        </section>}
        <aside className="scope-note" aria-label="Zakres poradnika">
          <strong>Zalecenia wypisowe mają pierwszeństwo.</strong>
          <p>Poradnik ma charakter edukacyjny. Upływ dni nie potwierdza gotowości do wysiłku. Treść ćwiczeń wymaga przeglądu medycznego przed publikacją.</p>
        </aside>
      </main>
      <footer>Reha42 · Dane lokalne. Wyczyszczenie danych przeglądarki może usunąć historię.</footer>
      {modal?.kind === 'settings' && program && <SettingsDialog program={program} onSave={persist} onReset={() => {
        if (!resetProgram(undefined, program)) return 'Nie udało się usunąć danych. Program i historia pozostają bez zmian. Sprawdź dostęp do pamięci; jeśli program zmienił się w innej karcie, odśwież aplikację.';
        setSnapshot({ kind: 'empty' });
        setError(null);
        return null;
      }} onClose={() => setModal(null)} />}
      {modal?.kind === 'stats' && program && <StatsDialog program={program} day={calendarDay(program.profile.surgeryDate, now)} onClose={() => setModal(null)} />}
      {modal?.kind === 'weekly' && program && <WeeklySummary program={program} day={calendarDay(program.profile.surgeryDate, now)} week={modal.week} error={summaryError} onClose={() => setModal(null)} />}
      {recoveryProfile && <Dialog title="Zastąpić zapisane dane?" onClose={() => { setRecoveryProfile(null); setError(null); }}>
        <p>Nowy program zastąpi dotychczasowy zapis Reha42, w tym historię ćwiczeń i znaczniki podsumowań. Tej czynności nie można cofnąć.</p>
        {error && <p className="notice error" role="alert">{error}</p>}
        <div className="actions">
          <button className="secondary" autoFocus onClick={() => { setRecoveryProfile(null); setError(null); }}>Anuluj</button>
          <button className="danger" onClick={() => {
            const message = persist(recoveryProfile, true);
            setError(message);
            if (!message) setRecoveryProfile(null);
          }}>Zastąp dane i rozpocznij program</button>
        </div>
      </Dialog>}
    </div>
  );
}
