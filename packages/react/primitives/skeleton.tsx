export interface SkeletonProps {
  readonly shape?: 'line' | 'block' | 'circle' | undefined;
  readonly className?: string | undefined;
}

/** Loading is paper, not a spinner: the shape of what is coming, in its own tone. */
export function Skeleton({ shape = 'line', className }: SkeletonProps) {
  const base = shape === 'line' ? 'h-4' : shape === 'circle' ? 'size-9' : 'h-24';
  const classes = ['skeleton', 'block', base, className ?? '']
    .filter((part) => part !== '')
    .join(' ');
  return <span className={classes} data-shape={shape} aria-hidden="true" />;
}
