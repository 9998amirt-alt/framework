import type { ReactNode } from 'react';

export interface Column<Row> {
  readonly key: string;
  readonly header: string;
  readonly sortable?: boolean | undefined;
  readonly align?: 'start' | 'end' | undefined;
  readonly render: (row: Row) => ReactNode;
}

export interface SortState {
  readonly key: string;
  readonly dir: 'asc' | 'desc';
}

export interface TableProps<Row> {
  readonly caption: string;
  readonly columns: readonly Column<Row>[];
  readonly rows: readonly Row[];
  readonly rowKey: (row: Row) => string;
  readonly sort?: SortState | undefined;
  readonly onSort?: ((key: string) => void) | undefined;
  readonly loading?: boolean | undefined;
  readonly empty?: ReactNode | undefined;
}

const SORT_MARK = { asc: '↑', desc: '↓' } as const;

/**
 * The table the app uses: a quiet header, one hairline per row, and sorting on
 * the header button with `aria-sort` on the cell, so a screen reader says which
 * column is ordered. Loading and empty are the table's own states, not the
 * screen's, so the header stays put while the rows arrive.
 */
export function Table<Row>({
  caption,
  columns,
  rows,
  rowKey,
  sort,
  onSort,
  loading = false,
  empty,
}: TableProps<Row>) {
  const colSpan = columns.length;

  return (
    <div className="overflow-x-auto">
      <table className="table">
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr>
            {columns.map((column) => {
              const ordered = sort?.key === column.key ? sort.dir : undefined;
              return (
                <th
                  key={column.key}
                  scope="col"
                  aria-sort={ordered === undefined ? undefined : ordered === 'asc' ? 'ascending' : 'descending'}
                  className={column.align === 'end' ? 'text-end' : undefined}
                >
                  {column.sortable === true && onSort !== undefined ? (
                    <button type="button" className="sort-button" onClick={() => onSort(column.key)}>
                      {column.header}
                      <span aria-hidden="true" className="text-ink-faint">
                        {ordered === undefined ? '↕' : SORT_MARK[ordered]}
                      </span>
                    </button>
                  ) : (
                    column.header
                  )}
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody>
          {loading
            ? [0, 1, 2].map((row) => (
                <tr key={row}>
                  {columns.map((column) => (
                    <td key={column.key}>
                      <span className="skeleton block h-4 w-full" aria-hidden="true" />
                    </td>
                  ))}
                </tr>
              ))
            : rows.map((row) => (
                <tr key={rowKey(row)}>
                  {columns.map((column) => (
                    <td key={column.key} className={column.align === 'end' ? 'text-end' : undefined}>
                      {column.render(row)}
                    </td>
                  ))}
                </tr>
              ))}
          {!loading && rows.length === 0 ? (
            <tr>
              <td colSpan={colSpan}>{empty}</td>
            </tr>
          ) : null}
        </tbody>
      </table>
    </div>
  );
}
