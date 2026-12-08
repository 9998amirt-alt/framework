import type { ReactNode } from 'react';

export type BannerTone = 'ok' | 'info' | 'warn' | 'error';

export interface BannerProps {
  readonly title: string;
  readonly children?: ReactNode | undefined;
  readonly tone?: BannerTone | undefined;
  readonly action?: ReactNode | undefined;
}

/** A note inside the page, about the page: one colour, the title in bold. */
export function Banner({ title, children, tone = 'ok', action }: BannerProps) {
  return (
    <div className="banner" data-tone={tone} role={tone === 'error' ? 'alert' : 'status'}>
      <span className="grid flex-1 gap-1">
        <span className="banner-title">{title}</span>
        {children === undefined ? null : <span>{children}</span>}
      </span>
      {action}
    </div>
  );
}
