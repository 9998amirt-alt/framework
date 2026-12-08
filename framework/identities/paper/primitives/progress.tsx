export type ProgressTone =
  | 'ink'
  | 'round'
  | 'schedule'
  | 'clinical'
  | 'plan'
  | 'today'
  | 'paper'
  | 'accent';

export interface ProgressProps {
  readonly value: number;
  readonly tone?: ProgressTone | undefined;
  readonly label?: string | undefined;
}

const TONE_CLASS: Record<ProgressTone, string> = {
  ink: 'bg-ink',
  round: 'bg-round-deep',
  schedule: 'bg-schedule-deep',
  clinical: 'bg-clinical-deep',
  plan: 'bg-plan-deep',
  today: 'bg-today-deep',
  paper: 'bg-paper-pink-deep',
  accent: 'bg-accent-strong',
};

/** How far through: ink on the quiet track, unless a section gives it its colour. */
export function Progress({ value, tone = 'ink', label }: ProgressProps) {
  const clamped = Math.max(0, Math.min(100, value));

  return (
    <div className="grid gap-2">
      {label === undefined ? null : (
        <div className="flex items-baseline justify-between gap-2">
          <span className="text-caption text-ink-muted">{label}</span>
          <span className="num text-caption">{clamped}%</span>
        </div>
      )}
      <div
        className="progress"
        role="progressbar"
        aria-valuenow={clamped}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={label}
      >
        <div className={`progress-fill ${TONE_CLASS[tone]}`} style={{ inlineSize: `${clamped}%` }} />
      </div>
    </div>
  );
}
