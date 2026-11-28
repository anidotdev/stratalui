import type { ReactNode } from 'react';
import { cn } from '../../../lib/cn';
import './card-stack.css';

export interface Props {

  /** Extra CSS classes. */
  className?: string;
  /** Content rendered inside the component. */
  children?: ReactNode;
}

export default function CardStack({ className = '', children }: Props) {
  return (
    <><div className={cn(['card-stack', className])}>
  {children}
</div></>
  );
}
