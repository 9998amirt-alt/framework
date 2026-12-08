import type { ReactNode } from 'react';

import { Card, type CardTone } from '../primitives/card.tsx';

export interface StatCardProps {
  readonly label: string;
  readonly value: string;
  readonly caption?: string | undefined;
  readonly icon?: ReactNode | undefined;
  readonly tone?: CardTone | undefined;
  readonly badge?: ReactNode | undefined;
}

/** One number, its name, and the line that explains it. The number is the largest thing. */
export function StatCard({ label, value, caption, icon, tone, badge }: StatCardProps) {
  return (
    <Card tone={tone} className="grid gap-2">
      <div className="flex items-center justify-between gap-2">
        <span className="text-caption text-ink-muted">{label}</span>
        {icon === undefined ? null : (
          <span className="tile" data-tone={tone === undefined ? 'quiet' : tone}>
            {icon}
          </span>
        )}
      </div>
      <span className="num text-heading">{value}</span>
      {caption === undefined ? null : (
        <span className="flex items-center gap-2 text-caption text-ink-muted">
          {badge}
          {caption}
        </span>
      )}
    </Card>
  );
}
