import type { ReactNode } from 'react';
import { cn } from '../../../lib/cn';

export interface Props {
  /** Uses the narrow container width. */
  narrow?: boolean;
  /** Uses the wide container width. */
  wide?: boolean;
  /** Extra CSS classes. */
  className?: string;
  /** Content rendered inside the component. */
  children?: ReactNode;
}

export default function Container({
  narrow = false,
  wide = false,
  className = '',
  children,
}: Props) {
  return (
    <div className={cn('container', narrow && 'container-narrow', wide && 'container-wide', className)}>
      {children}
    </div>
  );
}
