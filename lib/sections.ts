/**
 * The shell's navigation, in one place.
 *
 * The boards give seven sections in the sidebar (اليوم، الراوند، السريري،
 * الجداول، الخطة، الورق، النظام), then the «الملفات» group with two more
 * (المستشفيات، المشرفين), and a mobile bar of four tabs around the action button.
 * Every section listed here has a route, and every route resolves back to a
 * section, so a section cannot exist without a place to live.
 *
 * Pure data and pure functions: no React, no `next` imports, so the tests can
 * load it with the Node test runner.
 */

export const TONES = [
  'today',
  'round',
  'clinical',
  'schedule',
  'plan',
  'paper',
  'system',
  'quiet',
] as const;

export type Tone = (typeof TONES)[number];

export const ICONS = [
  'sun',
  'round',
  'clinical',
  'calendar',
  'plan',
  'paper',
  'system',
  'hospital',
  'supervisor',
] as const;

export type IconName = (typeof ICONS)[number];

export interface ShellSection {
  /** Stable key: also the URL segment for the placeholder sections. */
  readonly key: string;
  readonly label: string;
  readonly href: string;
  readonly tone: Tone;
  readonly icon: IconName;
  /** One line that says what the section is for, shown while it is empty. */
  readonly summary: string;
}

/** The seven sections of the sidebar, in the order the boards draw them. */
export const SECTIONS: readonly ShellSection[] = [
  {
    key: 'today',
    label: 'اليوم',
    href: '/app',
    tone: 'today',
    icon: 'sun',
    summary: 'الراوند الحالي، مهام اليوم، وآخر ما اتسجل.',
  },
  {
    key: 'round',
    label: 'الراوند',
    href: '/rounds',
    tone: 'round',
    icon: 'round',
    summary: 'الراوندات ومددها، والقسم اللي إنت فيه دلوقتي.',
  },
  {
    key: 'clinical',
    label: 'السريري',
    href: '/clinical',
    tone: 'clinical',
    icon: 'clinical',
    summary: 'الحالات والمهارات اللي سجلتها في اللوجبوك.',
  },
  {
    key: 'schedule',
    label: 'الجداول',
    href: '/schedule',
    tone: 'schedule',
    icon: 'calendar',
    summary: 'النوبتجيات والشيفتات، وشكل الشهر كله.',
  },
  {
    key: 'plan',
    label: 'الخطة',
    href: '/plan',
    tone: 'plan',
    icon: 'plan',
    summary: 'الخطة السنوية: الساعات والأشهر اللي عدت والفاضلة.',
  },
  {
    key: 'paper',
    label: 'الورق',
    href: '/papers',
    tone: 'paper',
    icon: 'paper',
    summary: 'الأوراق والمستندات اللي محتاجة إجراء.',
  },
  {
    key: 'system',
    label: 'النظام',
    href: '/system',
    tone: 'system',
    icon: 'system',
    summary: 'بياناتك، مستشفياتك، وقسمك.',
  },
];

/** The «الملفات» group that sits under the seven. */
export const FILE_SECTIONS: readonly ShellSection[] = [
  {
    key: 'hospitals',
    label: 'المستشفيات',
    href: '/files/hospitals',
    tone: 'quiet',
    icon: 'hospital',
    summary: 'المستشفيات والأقسام اللي بتشتغل فيها.',
  },
  {
    key: 'supervisors',
    label: 'المشرفين',
    href: '/files/supervisors',
    tone: 'quiet',
    icon: 'supervisor',
    summary: 'المشرفين على الراوندات والأقسام.',
  },
];

export const FILE_GROUP_LABEL = 'الملفات';

/** The section the round action button opens. The route lives here, not in the bar. */
export const ACTION_SECTION_KEY = 'clinical';

/** The mobile bar: three tabs, the action button, and «أقسامي» in the last cell. */
export const MOBILE_TAB_KEYS = ['today', 'round', 'schedule'] as const;

/** What «أقسامي» holds: the sections that are not on the bar itself. */
export const SHEET_SECTION_KEYS = ['clinical', 'plan', 'paper', 'system'] as const;

export const ALL_SECTIONS: readonly ShellSection[] = [...SECTIONS, ...FILE_SECTIONS];

/** The section a path belongs to, or undefined for a path outside the shell. */
export function sectionForPath(pathname: string): ShellSection | undefined {
  const exact = ALL_SECTIONS.find((section) => section.href === pathname);

  if (exact !== undefined) {
    return exact;
  }

  // A nested path (/files/hospitals/new) still belongs to its section.
  return ALL_SECTIONS.find((section) => pathname.startsWith(`${section.href}/`));
}

/** The section with this key, or a thrown error: a page cannot be built on a typo. */
export function sectionByKey(key: string): ShellSection {
  const found = ALL_SECTIONS.find((section) => section.key === key);

  if (found === undefined) {
    throw new Error(`Unknown section: ${key}`);
  }

  return found;
}

export function sheetSections(): readonly ShellSection[] {
  return SHEET_SECTION_KEYS.map((key) => sectionByKey(key));
}

export function mobileTabs(): readonly ShellSection[] {
  return MOBILE_TAB_KEYS.map((key) => SECTIONS.find((section) => section.key === key)).filter(
    (section): section is ShellSection => section !== undefined,
  );
}

