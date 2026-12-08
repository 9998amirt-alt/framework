export interface SegmentItem {
  readonly key: string;
  readonly label: string;
}

export interface SegmentedProps {
  readonly label: string;
  readonly items: readonly SegmentItem[];
  readonly value: string;
  readonly onChange?: ((key: string) => void) | undefined;
}

/** Two or three options that are all visible at once, so the choice is one press. */
export function Segmented({ label, items, value, onChange }: SegmentedProps) {
  return (
    <div className="segmented" role="group" aria-label={label}>
      {items.map((item) => (
        <button
          key={item.key}
          type="button"
          className="segment"
          aria-pressed={item.key === value}
          onClick={() => onChange?.(item.key)}
        >
          {item.label}
        </button>
      ))}
    </div>
  );
}
