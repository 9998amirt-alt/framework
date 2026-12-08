import type { ButtonHTMLAttributes, ReactNode } from 'react';

export type ButtonVariant = 'primary' | 'quiet' | 'plain' | 'ghost';
export type ButtonSize = 'md' | 'sm';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  readonly variant?: ButtonVariant | undefined;
  readonly size?: ButtonSize | undefined;
  readonly icon?: ReactNode | undefined;
  /** An icon on its own: the label still goes in, for a screen reader. */
  readonly iconOnly?: boolean | undefined;
  readonly loading?: boolean | undefined;
}

const VARIANT_CLASS: Record<ButtonVariant, string> = {
  primary: 'btn btn-primary',
  quiet: 'btn btn-quiet',
  plain: 'btn',
  ghost: 'btn btn-ghost',
};

/**
 * The one button. 54px tall, coral when it is the main act, 44px when it sits in
 * a row. `loading` swaps the icon for the spinner and keeps the label, so the
 * button does not change width mid-click.
 */
export function Button({
  variant = 'primary',
  size = 'md',
  icon,
  iconOnly = false,
  loading = false,
  className,
  children,
  type = 'button',
  ...rest
}: ButtonProps) {
  const classes = [VARIANT_CLASS[variant], iconOnly ? 'btn-icon' : '', className ?? '']
    .filter((part) => part !== '')
    .join(' ');

  return (
    <button
      type={type}
      className={classes}
      data-size={size}
      data-loading={loading ? 'true' : undefined}
      aria-busy={loading ? true : undefined}
      {...rest}
    >
      {loading ? <span className="spinner" aria-hidden="true" /> : icon}
      {iconOnly ? <span className="sr-only">{children}</span> : children}
    </button>
  );
}
