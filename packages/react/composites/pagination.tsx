export interface PaginationProps {
  readonly page: number;
  readonly pages: number;
  readonly onPage?: ((page: number) => void) | undefined;
}

/** Numbers in the middle, one step either side. Ten pages do not need ten buttons. */
export function Pagination({ page, pages, onPage }: PaginationProps) {
  const go = (next: number) => () => onPage?.(next);
  const window = [page - 1, page, page + 1].filter((value) => value >= 1 && value <= pages);

  return (
    <nav aria-label="ترقيم الصفحات" className="flex items-center gap-2">
      <button type="button" className="page-btn" onClick={go(page - 1)} disabled={page === 1} aria-label="السابق">
        ›
      </button>
      {window[0] !== 1 ? <span className="text-caption text-ink-faint">…</span> : null}
      {window.map((value) => (
        <button
          key={value}
          type="button"
          className="page-btn"
          aria-current={value === page ? 'page' : undefined}
          onClick={go(value)}
        >
          {value}
        </button>
      ))}
      {window[window.length - 1] !== pages ? <span className="text-caption text-ink-faint">…</span> : null}
      <button type="button" className="page-btn" onClick={go(page + 1)} disabled={page === pages} aria-label="التالي">
        ‹
      </button>
    </nav>
  );
}
