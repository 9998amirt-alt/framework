import type { InputHTMLAttributes } from 'react';

/** The browser's own date and time pickers, wearing the field's paper and radius. */
export function DateField(props: Omit<InputHTMLAttributes<HTMLInputElement>, 'type'>) {
  return <input type="date" className="input" dir="ltr" {...props} />;
}

export function TimeField(props: Omit<InputHTMLAttributes<HTMLInputElement>, 'type'>) {
  return <input type="time" className="input" dir="ltr" {...props} />;
}
