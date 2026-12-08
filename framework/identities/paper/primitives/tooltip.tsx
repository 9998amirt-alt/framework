import type { ReactNode } from 'react';

export interface TooltipProps {
  readonly label: string;
  readonly children: ReactNode;
}

/** One line of help on hover, and on focus so a keyboard reaches it too. */
export function Tooltip({ label, children }: TooltipProps) {
  return (
    <span className="tooltip-wrap">
      {children}
      <span role="tooltip" className="tooltip">
        {label}
      </span>
    </span>
  );
}
