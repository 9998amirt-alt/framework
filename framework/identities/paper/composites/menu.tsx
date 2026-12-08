'use client';

import type { ReactNode } from 'react';

export interface MenuItem {
  readonly key: string;
  readonly label: string;
  readonly icon?: ReactNode | undefined;
  readonly disabled?: boolean | undefined;
}

export interface MenuProps {
  readonly open: boolean;
  readonly label: string;
  readonly items: readonly MenuItem[];
  readonly onPick?: ((key: string) => void) | undefined;
  readonly footer?: ReactNode | undefined;
}

/** A small list hung under the button that opened it. The parent keeps it anchored. */
export function Menu({ open, label, items, onPick, footer }: MenuProps) {
  if (!open) {
    return null;
  }

  return (
    <div className="menu" role="menu" aria-label={label}>
      {items.map((item) => (
        <button
          key={item.key}
          type="button"
          role="menuitem"
          className="menu-item"
          aria-disabled={item.disabled === true ? true : undefined}
          disabled={item.disabled}
          onClick={() => onPick?.(item.key)}
        >
          {item.icon}
          {item.label}
        </button>
      ))}
      {footer === undefined ? null : (
        <>
          <div className="menu-sep" />
          {footer}
        </>
      )}
    </div>
  );
}
