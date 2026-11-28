import type { ReactNode } from 'react';
import { cn } from '../../../lib/cn';
import { buttonGroupVariants } from './button-group.variants';
import './button-group.css';

export interface Props {

  /** Visual style. */
  variant?: 'attached' | 'segmented' | 'split' | 'pair';
  /** Accessible label. */
  label?: string;
  /** Extra CSS classes. */
  className?: string;
  /** Content rendered inside the component. */
  children?: ReactNode;
}

export default function ButtonGroup({ variant = 'attached', label, className = '', children }: Props) {
  return (
    <><div
  className={cn([buttonGroupVariants({ variant }), className])}
  role={variant === 'segmented' ? 'group' : undefined}
  aria-label={label}
>
  {children}
</div></>
  );
}
