import type { ReactNode } from 'react';
import { cn } from '../../../lib/cn';
import { buttonGroupVariants } from './button-group.variants';
import './button-group.css';

export interface Props {

  variant?: 'attached' | 'segmented' | 'split' | 'pair';
  label?: string;
  className?: string;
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
