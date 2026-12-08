import type { ReactNode } from 'react';

/** The paper tones a card can wear. They come from `@theme` in globals.css. */
export type CardTone = 'today' | 'round' | 'schedule' | 'clinical' | 'plan' | 'paper' | 'cream';

export interface CardProps {
  readonly children: ReactNode;
  readonly tone?: CardTone | undefined;
  readonly className?: string | undefined;
}

/** A sheet of paper on the desk: the one surface every screen is built from. */
export function Card({ children, tone, className }: CardProps) {
  return (
    <div
      className={className === undefined ? 'card p-4' : `card p-4 ${className}`}
      data-tone={tone}
    >
      {children}
    </div>
  );
}

