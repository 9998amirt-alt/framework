'use client';

import type { ReactNode } from 'react';

import { useEscape } from './use-escape.ts';

export interface DrawerProps {
  readonly open: boolean;
  readonly title: string;
  readonly onClose: () => void;
  readonly children: ReactNode;
}

/** The panel that comes from the start edge on a wide screen, where a sheet is too low. */
export function Drawer({ open, title, onClose, children }: DrawerProps) {
  useEscape(open, onClose);

  if (!open) {
    return null;
  }

  return (
    <>
      <button type="button" aria-label="إغلاق" onClick={onClose} className="drawer-backdrop" />
      <aside className="drawer" role="dialog" aria-modal="true" aria-label={title}>
        <div className="flex items-center justify-between gap-3 pb-4">
          <h2 className="font-title text-subheading">{title}</h2>
          <button type="button" className="btn btn-ghost" data-size="sm" onClick={onClose}>
            إغلاق
          </button>
        </div>
        {children}
      </aside>
    </>
  );
}
