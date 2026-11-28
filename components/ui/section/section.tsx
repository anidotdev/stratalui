import type { ReactNode } from 'react';
import { cn } from '../../../lib/cn';

export interface Props {

  id?: string;
  tight?: boolean;
  className?: string;
  children?: ReactNode;
}

export default function Section({ id, tight = false, className = '', children }: Props) {
  return (
    <><section id={id} className={cn(['section', tight && 'section-tight', className])}>
  {children}
</section></>
  );
}
