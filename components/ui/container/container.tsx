import type { ReactNode } from 'react';
import { cn } from '../../../lib/cn';

export interface Props {
  narrow?: boolean;
  wide?: boolean;
  className?: string;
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
