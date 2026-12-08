import type { ReactNode } from 'react';

export interface StateProps {
  readonly title: string;
  readonly body: string;
  readonly icon?: ReactNode | undefined;
  readonly action?: ReactNode | undefined;
}

/** Nothing here yet, and what to do about it. */
export function EmptyState({ title, body, icon, action }: StateProps) {
  return (
    <div className="state">
      <span className="tile size-12" data-tone="quiet">
        {icon}
      </span>
      <p className="font-title text-subheading">{title}</p>
      <p className="max-w-sm text-caption text-ink-muted">{body}</p>
      {action}
    </div>
  );
}

/** It broke, and the words say what to do next. `role="alert"` so it is announced. */
export function ErrorState({ title, body, icon, action }: StateProps) {
  return (
    <div className="state" role="alert">
      <span className="tile size-12 bg-surface text-accent-strong">{icon}</span>
      <p className="font-title text-subheading">{title}</p>
      <p className="max-w-sm text-caption text-ink-muted">{body}</p>
      {action}
    </div>
  );
}

/** 404: the number first, then the way back. */
export function NotFound({
  title = 'الصفحة مش موجودة',
  body = 'الرابط ده مفتوح على مكان مالوش وجود. ارجع للرئيسية وكمل من هناك.',
  action,
}: {
  readonly title?: string | undefined;
  readonly body?: string | undefined;
  readonly action?: ReactNode | undefined;
}) {
  return (
    <div className="state">
      <p className="not-found-code" aria-hidden="true">
        404
      </p>
      <p className="font-title text-heading">{title}</p>
      <p className="max-w-sm text-caption text-ink-muted">{body}</p>
      {action}
    </div>
  );
}
