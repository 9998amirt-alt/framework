import type { InputHTMLAttributes } from 'react';

export interface RangeProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  readonly label: string;
  readonly valueText?: string | undefined;
}

/** A slider with its name and its number beside it, so the value is never colour-only. */
export function Range({ label, valueText, id, className, ...rest }: RangeProps) {
  return (
    <div className="grid gap-2">
      <div className="flex items-baseline justify-between gap-2">
        <label className="field-label" htmlFor={id}>
          {label}
        </label>
        {valueText === undefined ? null : <span className="num text-caption">{valueText}</span>}
      </div>
      <input id={id} type="range" className={`range ${className ?? ''}`} {...rest} />
    </div>
  );
}
