import type { InputHTMLAttributes, ReactNode } from 'react';

export interface ChoiceProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  readonly children: ReactNode;
}

function Choice({
  kind,
  children,
  className,
  ...rest
}: ChoiceProps & { readonly kind: 'checkbox' | 'radio' }) {
  return (
    <label className={`flex items-center gap-2 text-body ${className ?? ''}`}>
      <input type={kind} className={kind} {...rest} />
      <span>{children}</span>
    </label>
  );
}

export function Checkbox(props: ChoiceProps) {
  return <Choice kind="checkbox" {...props} />;
}

export function Radio(props: ChoiceProps) {
  return <Choice kind="radio" {...props} />;
}
