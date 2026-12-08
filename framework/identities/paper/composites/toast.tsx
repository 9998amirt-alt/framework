'use client';

import type { ReactNode } from 'react';

export type ToastTone = 'ok' | 'info' | 'warn' | 'error';

export interface ToastProps {
  readonly title: string;
  readonly body?: string | undefined;
  readonly tone?: ToastTone | undefined;
  readonly action?: ReactNode | undefined;
  readonly onClose?: (() => void) | undefined;
}

/**
 * A message that does not stop the work: it sits at the bottom, keeps its
 * colour on one edge only, and `role="status"` lets it be read without stealing
 * the focus.
 */
export function Toast({ title, body, tone = 'ok', action, onClose }: ToastProps) {
  return (
    <div className="toast" data-tone={tone} role="status">
      <span className="grid flex-1 gap-1">
        <span className="text-body font-bold">{title}</span>
        {body === undefined ? null : <span className="text-caption text-ink-muted">{body}</span>}
      </span>
      {action}
      {onClose === undefined ? null : (
        <button type="button" className="btn btn-ghost" data-size="sm" onClick={onClose}>
          إغلاق
        </button>
      )}
    </div>
  );
}

export function ToastViewport({ children }: { readonly children: ReactNode }) {
  return <div className="toast-viewport">{children}</div>;
}
