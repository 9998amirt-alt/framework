'use client';

import type { ReactNode } from 'react';

import { useEscape } from './use-escape.ts';

export interface DialogProps {
  readonly open: boolean;
  readonly title: string;
  readonly description?: string | undefined;
  readonly onClose: () => void;
  readonly children?: ReactNode | undefined;
  readonly footer?: ReactNode | undefined;
}

function CloseGlyph() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="size-4" aria-hidden="true">
      <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
    </svg>
  );
}

/** A decision in the middle of the screen: a title, the question, two buttons. */
export function Dialog({ open, title, description, onClose, children, footer }: DialogProps) {
  useEscape(open, onClose);

  if (!open) {
    return null;
  }

  return (
    <div className="dialog-backdrop" role="dialog" aria-modal="true" aria-label={title}>
      <div className="dialog">
        <div className="dialog-head">
          <div className="grid gap-2">
            <h2 className="font-title text-subheading">{title}</h2>
            {description === undefined ? null : (
              <p className="text-caption text-ink-muted">{description}</p>
            )}
          </div>
          <button type="button" className="btn btn-ghost btn-icon" data-size="sm" onClick={onClose} aria-label="إغلاق">
            <CloseGlyph />
          </button>
        </div>
        {children}
        {footer === undefined ? null : <div className="dialog-foot">{footer}</div>}
      </div>
    </div>
  );
}
