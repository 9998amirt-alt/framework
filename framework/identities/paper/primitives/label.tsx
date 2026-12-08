import type { LabelHTMLAttributes } from 'react';

/** The name of a field. Bold, because on this paper a quiet label disappears. */
export function Label({ className, children, ...rest }: LabelHTMLAttributes<HTMLLabelElement>) {
  const classes = ['field-label', className ?? ''].filter((part) => part !== '').join(' ');
  return (
    <label className={classes} {...rest}>
      {children}
    </label>
  );
}
