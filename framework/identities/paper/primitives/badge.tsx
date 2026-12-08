import type { ReactNode } from 'react';

export type BadgeTone =
  | 'neutral'
  | 'mint'
  | 'yellow'
  | 'coral'
  | 'schedule'
  | 'clinical'
  | 'plan'
  | 'paper';

export interface BadgeProps {
  readonly children: ReactNode;
  readonly tone?: BadgeTone | undefined;
}

const TONE_CLASS: Record<BadgeTone, string> = {
  neutral: 'bg-surface text-ink-muted',
  mint: 'bg-round text-ink',
  yellow: 'bg-today text-ink',
  coral: 'bg-accent-strong text-ink-on-accent',
  schedule: 'bg-schedule text-ink',
  clinical: 'bg-clinical text-ink',
  plan: 'bg-plan text-ink',
  paper: 'bg-paper-pink text-ink',
};

/** A small label that rides beside a title: «داخلي»، «الحالي»، «قالب». */
export function Badge({ children, tone = 'neutral' }: BadgeProps) {
  return (
    <span
      className={`pill inline-flex shrink-0 items-center px-2 py-0.5 text-caption font-bold ${TONE_CLASS[tone]}`}
    >
      {children}
    </span>
  );
}
