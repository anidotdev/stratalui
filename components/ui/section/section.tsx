import type { ReactNode } from 'react';
import { cn } from '../../../lib/cn';

export interface Props {

  /** Id of the section element. */
  id?: string;
  /** Uses tighter section padding. */
  tight?: boolean;
  /** Extra CSS classes. */
  className?: string;
  /** Content rendered inside the component. */
  children?: ReactNode;
}

export default function Section({ id, tight = false, className = '', children }: Props) {
  return (
    <><section id={id} className={cn(['section', tight && 'section-tight', className])}>
  {children}
</section></>
  );
}
