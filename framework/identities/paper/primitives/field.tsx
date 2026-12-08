import { cloneElement, isValidElement, type ReactElement, type ReactNode } from 'react';

import { Label } from './label.tsx';

export interface FieldProps {
  readonly label: string;
  readonly htmlFor?: string | undefined;
  readonly hint?: string | undefined;
  readonly error?: string | undefined;
  readonly children: ReactNode;
}

/**
 * A label, its control, and the one line under it. The error is ink and bold
 * with a coral dot: the coral on its own is 2.79:1 on the paper, so the words
 * carry the state. When the control is a single element the field wires
 * `aria-invalid` and `aria-describedby` into it, instead of trusting the caller
 * to remember both.
 */
export function Field({ label, htmlFor, hint, error, children }: FieldProps) {
  const hintId = htmlFor === undefined ? undefined : `${htmlFor}-hint`;
  const errorId = htmlFor === undefined ? undefined : `${htmlFor}-error`;
  const describedBy = error === undefined ? hintId : errorId;

  const control =
    isValidElement(children) && describedBy !== undefined
      ? cloneElement(children as ReactElement<Record<string, unknown>>, {
          'aria-invalid': error === undefined ? undefined : true,
          'aria-describedby': describedBy,
        })
      : children;

  return (
    <div className="field">
      <Label htmlFor={htmlFor}>{label}</Label>
      {control}
      {error === undefined ? null : (
        <p id={errorId} role="alert" className="flex items-center gap-2 text-caption font-bold">
          <span aria-hidden="true" className="size-2 rounded-pill bg-accent-strong" />
          {error}
        </p>
      )}
      {error === undefined && hint !== undefined ? (
        <p id={hintId} className="text-caption text-ink-faint">
          {hint}
        </p>
      ) : null}
    </div>
  );
}
