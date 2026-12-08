import type { ReactNode } from 'react';

export type AvatarTone = 'clinical' | 'today' | 'round' | 'schedule' | 'plan' | 'paper';
export type AvatarSize = 'sm' | 'md' | 'lg';

export interface AvatarProps {
  /** The initials. One or two letters, never a name. */
  readonly children: ReactNode;
  readonly tone?: AvatarTone | undefined;
  readonly size?: AvatarSize | undefined;
  readonly label?: string | undefined;
}

/** A person, in one letter, on the colour of the section they belong to. */
export function Avatar({ children, tone = 'clinical', size = 'md', label }: AvatarProps) {
  return (
    <span
      className="avatar"
      data-tone={tone}
      data-size={size}
      aria-label={label}
      role={label === undefined ? undefined : 'img'}
    >
      {children}
    </span>
  );
}
