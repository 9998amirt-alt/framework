import type { InputHTMLAttributes, SelectHTMLAttributes, TextareaHTMLAttributes } from 'react';

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  readonly compact?: boolean | undefined;
}

/** The field itself: paper one step deeper than the card it sits in. */
export function Input({ compact = false, className, ...rest }: InputProps) {
  const classes = ['input', compact ? 'field-compact' : '', className ?? '']
    .filter((part) => part !== '')
    .join(' ');
  return <input className={classes} {...rest} />;
}

export function Textarea({ className, ...rest }: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  const classes = ['input', 'textarea', className ?? ''].filter((part) => part !== '').join(' ');
  return <textarea className={classes} {...rest} />;
}

export function Select({ className, children, ...rest }: SelectHTMLAttributes<HTMLSelectElement>) {
  const classes = ['input', 'select', className ?? ''].filter((part) => part !== '').join(' ');

  return (
    <span className="relative block">
      <select className={classes} {...rest}>
        {children}
      </select>
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        className="pointer-events-none absolute end-4 top-1/2 size-4 translate-y-center text-ink-muted"
      >
        <path d="M7.5 10l4.5 4.5L16.5 10" />
      </svg>
    </span>
  );
}
