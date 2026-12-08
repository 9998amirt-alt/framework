import type { HTMLAttributes } from 'react';

/** The turning ring. It takes the colour of the text it sits in. */
export function Spinner({ className, ...rest }: HTMLAttributes<HTMLSpanElement>) {
  const classes = ['spinner', className ?? ''].filter((part) => part !== '').join(' ');
  return <span className={classes} role="status" aria-label="جارٍ" {...rest} />;
}
