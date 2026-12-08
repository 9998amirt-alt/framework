import type { ReactNode, SVGProps } from 'react';

import type { IconName } from '@/lib/sections';

/**
 * The line icons of the identity: 1.6px stroke, round caps, no fill, drawn on a
 * 24 grid. They inherit `currentColor`, so a tile colours them without a prop.
 */
const SECTION_PATHS: Record<IconName, ReactNode> = {
  sun: (
    <>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M18.4 5.6L17 7M7 17l-1.4 1.4" />
    </>
  ),
  round: (
    <>
      <path d="M8 6.5v6.2c0 2.9 1.9 4.8 4.6 4.8 2.4 0 4.1-1.4 4.6-3.7" />
      <circle cx="17.6" cy="8.4" r="1.7" />
    </>
  ),
  clinical: (
    <>
      <path d="M6 4v5a3 3 0 0 0 6 0V4" />
      <path d="M9 12v3a4 4 0 0 0 4 4h2a3 3 0 0 0 3-3v-1" />
      <circle cx="18" cy="12" r="2" />
    </>
  ),
  calendar: (
    <>
      <rect x="4" y="6" width="16" height="14" rx="4" />
      <path d="M8 3v3M16 3v3M4 11h16" />
    </>
  ),
  plan: (
    <>
      <circle cx="8.5" cy="8.5" r="2.5" />
      <circle cx="15.5" cy="15.5" r="2.5" />
      <path d="M18 6L6 18" />
    </>
  ),
  paper: (
    <>
      <path d="M7 4h7l4 4v12a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1z" />
      <path d="M14 4v4h4M9 13h6M9 17h4" />
    </>
  ),
  system: (
    <>
      <path d="M5 7h6M15 7h4M5 12h2M11 12h8M5 17h9M18 17h1" />
      <circle cx="13" cy="7" r="2" />
      <circle cx="9" cy="12" r="2" />
      <circle cx="16" cy="17" r="2" />
    </>
  ),
  hospital: (
    <>
      <path d="M5 20V8l7-4 7 4v12" />
      <path d="M10 20v-5h4v5M12 7v4M10 9h4" />
    </>
  ),
  supervisor: (
    <>
      <circle cx="12" cy="9" r="3.2" />
      <path d="M5.5 19.5c.6-3.2 3.2-5 6.5-5s5.9 1.8 6.5 5" />
    </>
  ),
};

export const UI_ICONS = [
  'plus',
  'bell',
  'search',
  'alert',
  'empty',
  'check',
  'mail',
  'lock',
  'sections',
  'user',
  'globe',
  'logout',
  'chevron',
] as const;

export type UiIconName = (typeof UI_ICONS)[number];

const UI_PATHS: Record<UiIconName, ReactNode> = {
  plus: <path d="M12 5v14M5 12h14" />,
  bell: (
    <>
      <path d="M6.5 10a5.5 5.5 0 0 1 11 0c0 4 1.5 5.5 1.5 5.5H5S6.5 14 6.5 10z" />
      <path d="M10 18.5a2.2 2.2 0 0 0 4 0" />
    </>
  ),
  search: (
    <>
      <circle cx="11" cy="11" r="5.5" />
      <path d="M15.5 15.5L20 20" />
    </>
  ),
  alert: (
    <>
      <circle cx="12" cy="12" r="8" />
      <path d="M12 8v5M12 16v.5" />
    </>
  ),
  empty: (
    <>
      <path d="M5 9.5 12 5l7 4.5v7L12 21l-7-4.5z" />
      <path d="M12 12.5v8M5 9.5l7 3 7-3" />
    </>
  ),
  check: <path d="M5 12.5 10 17.5 19 7" />,
  mail: (
    <>
      <rect x="3.5" y="6" width="17" height="12" rx="3" />
      <path d="M4.5 8l7.5 5 7.5-5" />
    </>
  ),
  lock: (
    <>
      <rect x="5" y="10.5" width="14" height="9.5" rx="3" />
      <path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5" />
    </>
  ),
  sections: (
    <>
      <rect x="4.5" y="4.5" width="6" height="6" rx="2" />
      <rect x="13.5" y="4.5" width="6" height="6" rx="2" />
      <rect x="4.5" y="13.5" width="6" height="6" rx="2" />
      <rect x="13.5" y="13.5" width="6" height="6" rx="2" />
    </>
  ),
  user: (
    <>
      <circle cx="12" cy="8.5" r="3.5" />
      <path d="M5.5 19.5c0-3.3 2.9-5.5 6.5-5.5s6.5 2.2 6.5 5.5" />
    </>
  ),
  globe: (
    <>
      <circle cx="12" cy="12" r="8" />
      <path d="M4.2 9.5h15.6M4.2 14.5h15.6" />
      <path d="M12 4c-2.2 2.3-3.3 5-3.3 8s1.1 5.7 3.3 8c2.2-2.3 3.3-5 3.3-8S14.2 6.3 12 4z" />
    </>
  ),
  logout: (
    <>
      <path d="M14 5.5H7.5A2 2 0 0 0 5.5 7.5v9a2 2 0 0 0 2 2H14" />
      <path d="M17.5 12H10M14.5 9l3 3-3 3" />
    </>
  ),
  chevron: <path d="M7.5 10l4.5 4.5L16.5 10" />,
};

interface IconProps extends Omit<SVGProps<SVGSVGElement>, 'name'> {
  readonly className?: string;
}

function Frame({ children, className, ...rest }: IconProps & { readonly children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={className}
      {...rest}
    >
      {children}
    </svg>
  );
}

/** The icon of one section. */
export function SectionIcon({ name, ...rest }: IconProps & { readonly name: IconName }) {
  return <Frame {...rest}>{SECTION_PATHS[name]}</Frame>;
}

/** An interface icon: actions, notices, empty states. */
export function UiIcon({ name, ...rest }: IconProps & { readonly name: UiIconName }) {
  return <Frame {...rest}>{UI_PATHS[name]}</Frame>;
}

/** The mark: a hook and a dot, the shape the boards use inside the coral circle. */
export function BrandMark({ className }: { readonly className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" focusable="false" className={className}>
      <path
        d="M11.5 9.5v7.2c0 3.1 2 5.1 5 5.1 2.6 0 4.4-1.5 4.9-4"
        fill="none"
        stroke="currentColor"
        strokeWidth={2.8}
        strokeLinecap="round"
      />
      <circle cx="21.6" cy="11.3" r="2.2" fill="currentColor" />
    </svg>
  );
}

/**
 * The collapse control of the sidebar: one chevron on the same 24 grid, the same
 * 1.6 stroke and round caps as the section icons. It points at the content, so
 * it reads as «اخفي» when the sidebar is open and, rotated, as «وسّع».
 */
export function ChevronIcon({ className }: { readonly className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M14 6l-6 6 6 6" />
    </svg>
  );
}

