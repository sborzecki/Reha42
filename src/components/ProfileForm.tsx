import { useRef, useState } from 'react';
import type { FormEvent } from 'react';
import type { ProfileErrors, ProfileFields, ProfileInput } from '../types';
import { emptyProfile, profileFields, validateProfile } from '../utils/profile';

export default function ProfileForm({ initial, onSubmit, onCancel, submitLabel = 'Pokaż ćwiczenia' }: {
  initial?: ProfileInput;
  onSubmit: (profile: ProfileInput) => void;
  onCancel?: () => void;
  submitLabel?: string;
}) {
  const [fields, setFields] = useState<ProfileFields>(() => initial ? profileFields(initial) : { ...emptyProfile });
  const [errors, setErrors] = useState<ProfileErrors>({});
  const formRef = useRef<HTMLFormElement>(null);

  function update(name: keyof ProfileFields, value: string) {
    setFields((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: undefined }));
  }

  function submit(event: FormEvent) {
    event.preventDefault();
    const result = validateProfile(fields);
    if (!result.ok) {
      setErrors(result.errors);
      const first = Object.keys(result.errors)[0];
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    setErrors({});
    onSubmit(result.profile);
  }

  const fieldProps = (name: keyof ProfileFields) => ({
    id: name, name, value: fields[name],
    'aria-invalid': errors[name] ? true as const : undefined,
    'aria-describedby': errors[name] ? `${name}-error` : name === 'mesh' ? 'mesh-hint' : undefined,
    onChange: (event: { target: { value: string } }) => update(name, event.target.value),
  });
  const error = (name: keyof ProfileFields) => errors[name]
    ? <p className="field-error" id={`${name}-error`} role="alert">{errors[name]}</p> : null;

  return (
    <form ref={formRef} onSubmit={submit} noValidate>
      <div className="field">
        <label htmlFor="surgeryDate">Data operacji</label>
        <input {...fieldProps('surgeryDate')} type="date" required />
        {error('surgeryDate')}
      </div>
      <div className="field">
        <label htmlFor="surgeryType">Typ operacji</label>
        <select {...fieldProps('surgeryType')} required>
          <option value="" disabled>Wybierz typ operacji</option>
          <option value="open">Otwarta</option>
          <option value="laparoscopic">Laparoskopowa</option>
        </select>
        {error('surgeryType')}
      </div>
      <div className="field">
        <label htmlFor="defectWidthCm">Szerokość wrót (cm)</label>
        <input {...fieldProps('defectWidthCm')} type="text" inputMode="decimal" autoComplete="off" required placeholder="np. 4 lub 4,5" />
        {error('defectWidthCm')}
      </div>
      <div className="field">
        <label htmlFor="mesh">Czy zastosowano siatkę?</label>
        <select {...fieldProps('mesh')}>
          <option value="unknown">Nie wiem</option>
          <option value="yes">Tak</option>
          <option value="no">Nie</option>
        </select>
        <p className="field-hint" id="mesh-hint">Jeśli nie masz tej informacji, pozostaw „Nie wiem”.</p>
        {error('mesh')}
      </div>
      <div className="actions">
        {onCancel && <button type="button" className="secondary" onClick={onCancel}>Anuluj</button>}
        <button type="submit">{submitLabel}</button>
      </div>
    </form>
  );
}
