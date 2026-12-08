export interface Crumb {
  readonly label: string;
  readonly href?: string | undefined;
}

/** Where this screen sits: the last crumb is the page itself, so it is not a link. */
export function Breadcrumb({ items }: { readonly items: readonly Crumb[] }) {
  return (
    <nav aria-label="المسار" className="crumbs">
      {items.map((item, index) => (
        <span key={item.label} className="flex items-center gap-2">
          {index > 0 ? (
            <span aria-hidden="true" className="text-ink-faint">
              /
            </span>
          ) : null}
          {item.href === undefined ? (
            <span className="crumb-current" aria-current="page">
              {item.label}
            </span>
          ) : (
            <a href={item.href}>{item.label}</a>
          )}
        </span>
      ))}
    </nav>
  );
}
