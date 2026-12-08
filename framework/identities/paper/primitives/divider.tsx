export interface DividerProps {
  readonly label?: string | undefined;
}

export function Divider({ label }: DividerProps) {
  if (label === undefined) {
    return <div className="divider" role="separator" />;
  }

  return (
    <div className="flex items-center gap-3" role="separator" aria-label={label}>
      <span className="divider flex-1" />
      <span className="text-caption text-ink-faint">{label}</span>
      <span className="divider flex-1" />
    </div>
  );
}
