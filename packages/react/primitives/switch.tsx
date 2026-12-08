import type { InputHTMLAttributes } from 'react';

export interface SwitchProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'role'> {
  readonly label: string;
}

/**
 * The switch is a real checkbox with `role="switch"`; only its track is drawn.
 * The input keeps the focus, and the track shows the ring, so the control is
 * reachable by keyboard like every other field.
 */
export function Switch({ label, checked, className, ...rest }: SwitchProps) {
  return (
    <label className={`flex items-center gap-3 text-subheading ${className ?? ''}`}>
      <input type="checkbox" role="switch" className="sr-only" checked={checked} {...rest} />
      <span aria-hidden="true" className={checked === true ? 'switch switch-on' : 'switch'}>
        <span className="switch-dot" />
      </span>
      <span>{label}</span>
    </label>
  );
}
