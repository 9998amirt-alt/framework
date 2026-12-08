import type { ReactNode } from 'react';

export interface ChipProps {
  readonly children: ReactNode;
  readonly pressed: boolean;
  readonly count?: number | undefined;
  readonly onToggle?: (() => void) | undefined;
}

/** A filter you press. `aria-pressed` carries the state, the ink fill shows it. */
export function Chip({ children, pressed, count, onToggle }: ChipProps) {
  return (
    <button type="button" className="chip" aria-pressed={pressed} onClick={onToggle}>
      {children}
      {count === undefined ? null : <span className="chip-count">{count}</span>}
    </button>
  );
}
