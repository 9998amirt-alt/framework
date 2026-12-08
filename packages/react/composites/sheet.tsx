'use client';

import type { ReactNode } from 'react';

import { useEscape } from './use-escape.ts';

export interface SheetProps {
  readonly open: boolean;
  readonly title: string;
  readonly onClose: () => void;
  readonly children: ReactNode;
}

/**
 * The panel of the product rule: the page navigates, the sheet acts. It rises
 * from the thumb zone, closes on Escape or a tap outside, and never covers the
 * whole screen.
 */
export function Sheet({ open, title, onClose, children }: SheetProps) {
  useEscape(open, onClose);

  if (!open) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center" role="dialog" aria-modal="true" aria-label={title}>
      <button type="button" aria-label="إغلاق" onClick={onClose} className="absolute inset-0 bg-ink/40" />
      <div
        className="relative w-full max-w-xl overflow-y-auto rounded-t-sheet bg-card p-4 pb-8 shadow-card"
        style={{ maxBlockSize: '85dvh' }}
      >
        <div aria-hidden="true" className="mx-auto mb-3 h-1 w-11 rounded-pill bg-track" />
        <div className="flex items-center justify-between gap-3 pb-4">
          <h2 className="font-title text-subheading text-ink">{title}</h2>
          <button type="button" className="btn btn-ghost" data-size="sm" onClick={onClose}>
            إغلاق
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}
