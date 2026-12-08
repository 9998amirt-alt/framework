import type { ReactNode } from 'react';

export function Section({
  id,
  title,
  lead,
  count,
  children,
}: {
  readonly id: string;
  readonly title: string;
  readonly lead?: string | undefined;
  readonly count?: string | undefined;
  readonly children: ReactNode;
}) {
  return (
    <section id={id} className="grid scroll-mt-6 gap-4">
      <div className="flex flex-wrap items-end justify-between gap-2 border-b border-hairline pb-2">
        <div className="grid gap-1">
          <h2 className="font-title text-heading">{title}</h2>
          {lead === undefined ? null : <p className="text-caption text-ink-muted">{lead}</p>}
        </div>
        {count === undefined ? null : (
          <span className="num shrink-0 rounded-pill bg-surface px-3 py-1 text-caption text-ink-muted">
            {count}
          </span>
        )}
      </div>
      <div className="grid gap-6">{children}</div>
    </section>
  );
}

export function Example({
  title,
  note,
  code,
  children,
}: {
  readonly title: string;
  readonly note?: string | undefined;
  readonly code?: string | undefined;
  readonly children: ReactNode;
}) {
  return (
    <div className="card-raised grid gap-4 p-6">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="font-title text-subheading">{title}</h3>
        {note === undefined ? null : <span className="text-caption text-ink-muted">{note}</span>}
      </div>
      <div className="flex flex-wrap items-center gap-4 rounded-card bg-surface p-6 shadow-sunken">
        {children}
      </div>
      {code === undefined ? null : <pre className="code">{code}</pre>}
    </div>
  );
}

export function Grid({ children, cols = 2 }: { readonly children: ReactNode; readonly cols?: 2 | 3 }) {
  return (
    <div className={cols === 3 ? 'grid gap-6 sm:grid-cols-3' : 'grid gap-6 sm:grid-cols-2'}>
      {children}
    </div>
  );
}
