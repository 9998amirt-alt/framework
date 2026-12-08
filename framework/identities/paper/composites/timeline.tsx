import type { ReactNode } from 'react';

export interface TimelineItem {
  readonly key: string;
  readonly title: string;
  readonly time: string;
  readonly body?: string | undefined;
  readonly tone?: 'ink' | 'round' | 'schedule' | 'plan' | 'paper' | undefined;
  readonly aside?: ReactNode | undefined;
}

/** What happened, newest at the top, each with the moment it happened. */
export function Timeline({ items }: { readonly items: readonly TimelineItem[] }) {
  return (
    <ol className="timeline">
      {items.map((item) => (
        <li key={item.key} className="timeline-item" data-tone={item.tone}>
          <span className="timeline-dot" aria-hidden="true" />
          <div className="grid gap-1">
            <div className="flex items-baseline justify-between gap-2">
              <span className="text-body font-bold">{item.title}</span>
              <span className="num text-caption text-ink-muted">{item.time}</span>
            </div>
            {item.body === undefined ? null : (
              <span className="text-caption text-ink-muted">{item.body}</span>
            )}
            {item.aside}
          </div>
        </li>
      ))}
    </ol>
  );
}
