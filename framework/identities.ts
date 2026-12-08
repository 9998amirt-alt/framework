import PaperShowcase from './identities/paper/showcase.tsx';

export interface IdentityEntry {
  readonly slug: string;
  readonly name: string;
  readonly summary: string;
  readonly count: number;
  readonly Showcase: () => React.JSX.Element;
}

/**
 * The identities the framework ships. One row per folder under
 * `framework/identities/`, so adding a folder and a row here is the whole job:
 * the route, the list and the build all read from this map.
 */
export const IDENTITIES = {
  paper: {
    slug: 'paper',
    name: 'ورق دافئ',
    summary: 'الهوية الحالية: ورق كريمي، حبر بنفسجي غامق، كورال للفعل الأساسي.',
    count: 38,
    Showcase: PaperShowcase,
  },
} as const;

export type IdentitySlug = keyof typeof IDENTITIES;
