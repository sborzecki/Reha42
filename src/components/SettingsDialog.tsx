import { useState } from 'react';
import type { ProfileInput, ProgramState } from '../types';
import { sameProfile } from '../utils/profile';
import { selectProfile } from '../utils/selectProfile';
import Dialog from './Dialog';
import ProfileForm from './ProfileForm';

export default function SettingsDialog({ program, onSave, onReset, onClose }: {
  program: ProgramState;
  onSave: (profile: ProfileInput) => string | null;
  onReset: () => string | null;
  onClose: () => void;
}) {
  const [view, setView] = useState<'menu' | 'edit' | 'confirm' | 'reset'>('menu');
  const [pending, setPending] = useState<ProfileInput | null>(null);
  const [error, setError] = useState<string | null>(null);

  function save(profile: ProfileInput) {
    const message = onSave(profile);
    setError(message);
    if (!message) onClose();
  }

  function edit(profile: ProfileInput) {
    setError(null);
    if (sameProfile(program.profile, profile)) save(profile);
    else { setPending(profile); setView('confirm'); }
  }

  function cancel() {
    setError(null);
    if (view === 'confirm') { setPending(null); setView('edit'); }
    else onClose();
  }

  const titles = { menu: 'Ustawienia', edit: 'Popraw dane operacji', confirm: 'Potwierdź zmianę danych', reset: 'Rozpocznij nową rehabilitację' };
  return (
    <Dialog title={titles[view]} onClose={cancel}>
      {error && <p className="notice error" role="alert">{error}</p>}
      {view === 'menu' && <>
        <p>Dane i historia są zapisane tylko w tej przeglądarce.</p>
        {selectProfile(program.profile) === 'reference' && <div className="notice">
          <h2>Roboczy profil referencyjny</h2>
          <p>Operacja otwarta, wrota 4 cm, siatka. Materiał nie jest zweryfikowanym protokołem ani potwierdzeniem gotowości do ćwiczeń.</p>
        </div>}
        <div className="settings-actions">
          <button className="secondary" onClick={() => setView('edit')}>Popraw dane operacji</button>
          <button className="danger-outline" onClick={() => setView('reset')}>Rozpocznij nową rehabilitację</button>
          <button className="quiet" onClick={onClose}>Zamknij</button>
        </div>
      </>}
      {/* Keep the edit form mounted so canceling confirmation preserves the draft. */}
      {(view === 'edit' || view === 'confirm') && <div hidden={view !== 'edit'}>
        <ProfileForm initial={program.profile} onSubmit={edit} onCancel={onClose} submitLabel="Zapisz" />
      </div>}
      {view === 'confirm' && <>
        <p>Zmiana danych rozpocznie nowy program. Dotychczasowa historia ćwiczeń i znaczniki podsumowań zostaną usunięte. Tej czynności nie można cofnąć.</p>
        <div className="actions">
          <button className="secondary" autoFocus onClick={cancel}>Anuluj</button>
          <button className="danger" onClick={() => { if (pending) save(pending); }}>Zmień dane i usuń historię</button>
        </div>
      </>}
      {view === 'reset' && <>
        <p>Usuniesz dotychczasowe dane operacji i historię ćwiczeń z tego urządzenia. Tej czynności nie można cofnąć.</p>
        <div className="actions">
          <button className="secondary" autoFocus onClick={onClose}>Anuluj</button>
          <button className="danger" onClick={() => {
            const message = onReset();
            setError(message);
            if (!message) onClose();
          }}>Rozpocznij nową rehabilitację</button>
        </div>
      </>}
    </Dialog>
  );
}
