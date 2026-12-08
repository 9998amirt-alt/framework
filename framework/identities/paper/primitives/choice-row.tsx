import type { ReactNode } from 'react';

import { Badge } from './badge.tsx';

export interface ChoiceRowProps {
  readonly title: string;
  readonly subtitle?: string | undefined;
  readonly badge?: string | undefined;
  readonly selected: boolean;
  readonly disabled?: boolean | undefined;
  /** A radio when only one row can be picked, a checkbox when several can. */
  readonly role?: 'radio' | 'checkbox' | undefined;
  readonly onSelect: () => void;
  readonly children?: ReactNode | undefined;
}

/**
 * One row of a choice. A radio in behaviour, a sheet of paper in looks: the
 * coral edge is the only thing that says "this one".
 */
export function ChoiceRow({
  title,
  subtitle,
  badge,
  selected,
  disabled = false,
  role = 'radio',
  onSelect,
  children,
}: ChoiceRowProps) {
  return (
    <button
      type="button"
      role={role}
      aria-checked={selected}
      disabled={disabled}
      onClick={onSelect}
      data-selected={selected ? 'true' : undefined}
      className="flex w-full items-center gap-3 rounded-field border-2 border-transparent bg-surface p-3 text-start transition-[border-color,background-color] duration-move data-[selected]:border-accent-strong disabled:opacity-40"
    >
      <span className="grid flex-1 gap-0.5">
        <span className="flex items-center gap-2">
          <span className="text-body font-bold text-ink">{title}</span>
          {badge === undefined ? null : <Badge tone="yellow">{badge}</Badge>}
        </span>
        {subtitle === undefined ? null : (
          <span className="text-caption text-ink-muted">{subtitle}</span>
        )}
        {children}
      </span>
      <span
        aria-hidden="true"
        className="grid size-6 shrink-0 place-items-center rounded-pill border-2 border-track data-[on]:border-accent-strong"
        data-on={selected ? 'true' : undefined}
      >
        {selected ? <span className="size-3 rounded-pill bg-accent-strong" /> : null}
      </span>
    </button>
  );
}

