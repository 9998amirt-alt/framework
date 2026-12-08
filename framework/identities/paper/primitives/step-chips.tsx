export interface StepChipsProps {
  readonly current: number;
  readonly labels?: readonly string[] | undefined;
}

/**
 * The step number in the doctor's own numerals. The package ships no locale
 * helper of its own, so the one rule it needs lives here: the same `ar-EG`
 * digits the screens format with.
 */
const arabicDigits = new Intl.NumberFormat('ar-EG', { useGrouping: false });

const DEFAULT_LABELS = [
  'المدة والبداية',
  'الجهة والراوند',
  'المكافأة والنوبتجيات',
  'المراجعة',
] as const;

const STATE_CLASS = {
  now: 'bg-accent-strong text-ink-on-accent',
  done: 'bg-round text-ink',
  next: 'bg-surface text-ink-muted',
} as const;

/** Where the doctor is in the four steps. One affordance, numbers on mobile, names on desktop. */
export function StepChips({ current, labels = DEFAULT_LABELS }: StepChipsProps) {
  return (
    <ol className="flex items-center gap-2" aria-label="خطوات إكمال الملف">
      {labels.map((label, index) => {
        const step = index + 1;
        const state = step === current ? 'now' : step < current ? 'done' : 'next';
        return (
          <li key={label} className="min-w-0">
            <span
              className={`pill inline-flex items-center gap-1.5 px-3 py-1.5 text-caption font-bold ${STATE_CLASS[state]}`}
              aria-current={step === current ? 'step' : undefined}
            >
              <span className="num">{arabicDigits.format(step)}</span>
              <span className="hidden truncate sm:inline">{label}</span>
            </span>
          </li>
        );
      })}
    </ol>
  );
}

