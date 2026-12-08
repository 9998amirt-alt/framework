import type { CardTone } from './card.tsx';

export interface SummaryRow {
  readonly label: string;
  readonly value: string;
  /** `over` paints the value as a warning, for a number that is too much rather than left. */
  readonly emphasis?: 'over' | undefined;
}

export interface SummaryCardProps {
  readonly rows: readonly SummaryRow[];
  readonly tone?: CardTone | undefined;
}

/** What the app understood, said back in one glance. */
export function SummaryCard({ rows, tone = 'today' }: SummaryCardProps) {
  return (
    <div className="card grid gap-1.5 p-4" data-tone={tone}>
      {rows.map((row) => (
        <div key={row.label} className="flex items-baseline justify-between gap-3">
          <span className="text-caption text-ink-muted">{row.label}</span>
          <span
            className={`num text-subheading ${
              row.emphasis === 'over' ? 'text-accent-strong' : 'text-ink'
            }`}
          >
            {row.value}
          </span>
        </div>
      ))}
    </div>
  );
}

