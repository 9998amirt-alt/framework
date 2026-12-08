import type { ReactNode } from 'react';

export type BadgeTone = 'neutral' | 'ok' | 'warn' | 'bad' | 'accent' | 'info' | 'solid';

export interface BadgeProps {
  readonly children: ReactNode;
  readonly tone?: BadgeTone | undefined;
}

const TONE_CLASS: Record<BadgeTone, string> = {
  neutral: 'bg-surface text-ink-muted',
  ok: 'bg-tone-ok text-ink',
  warn: 'bg-tone-warn text-ink',
  bad: 'bg-tone-bad text-ink',
  accent: 'bg-tone-accent text-ink',
  info: 'bg-tone-info text-ink',
  solid: 'bg-accent-strong text-ink-on-accent',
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
