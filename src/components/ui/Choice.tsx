import s from './choice.module.css';

export function Choice({
  type, name, checked, onChange, label, hint, note,
}: {
  type: 'radio' | 'checkbox';
  name: string;
  checked: boolean;
  onChange: () => void;
  label: string;
  hint?: string;
  note?: string;
}) {
  return (
    <label className={`${s.choice} ${type === 'radio' ? s.radio : ''}`}>
      <input type={type} name={name} checked={checked} onChange={onChange} />
      <span className={s.mark} aria-hidden="true" />
      <span className={s.body}>
        <span className={s.label}>{label}</span>
        {hint && <span className={s.hint}>{hint}</span>}
        {note && <span className={s.note}>{note}</span>}
      </span>
    </label>
  );
}
