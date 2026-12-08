import PaperShowcase from './identities/paper/showcase.tsx';

export interface IdentityEntry {
  readonly slug: string;
  readonly theme: string;
  readonly name: string;
  readonly summary: string;
  readonly count: number;
  readonly Showcase: () => React.JSX.Element;
}

/**
 * The identities the framework ships, one row per folder under
 * `framework/identities/`. The showcase is the same gallery for all four while
 * each identity's own library is written: the tokens are what differ today, and
 * the switcher proves the components read them and nothing else.
 */
export const IDENTITIES = {
  warm: { slug: 'warm', theme: 'warm', name: 'ورق دافئ', summary: 'ورق فاخر على مكتب دافئ: حبر بنفسجي غامق، كورال للفعل الأساسي.', count: 38, Showcase: PaperShowcase },
  glass: { slug: 'glass', theme: 'glass', name: 'داكن زجاجي', summary: 'أسود حراري، أسطح مصنفرة، حواف ناعمة، ولمسة نحاسية.', count: 38, Showcase: PaperShowcase },
  neon: { slug: 'neon', theme: 'neon', name: 'تقني نيون', summary: 'داكن، حدود ٢px، إشارة واحدة، كثافة عالية.', count: 38, Showcase: PaperShowcase },
  swiss: { slug: 'swiss', theme: 'swiss', name: 'سويسري نظيف', summary: 'أبيض ورمادي، خطوط رفيعة، مساحات واسعة، بلا ظل.', count: 38, Showcase: PaperShowcase },
} as const;

export type IdentitySlug = keyof typeof IDENTITIES;
