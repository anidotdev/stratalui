import type { ReactNode } from 'react';
import { cn } from '../../../lib/cn';
import './ascii-corners.css';

export interface Props {

  /** Extra CSS classes. */
  className?: string;
  /** Content rendered inside the component. */
  children?: ReactNode;
}

export default function AsciiCorners({ className = '', children }: Props) {
  return (
    <><div className={cn(['ascii-corners', className])}>
  <span className="ascii-corner tl" aria-hidden="true">+</span>
  <span className="ascii-corner tr" aria-hidden="true">+</span>
  <span className="ascii-corner bl" aria-hidden="true">+</span>
  <span className="ascii-corner br" aria-hidden="true">+</span>
  {children}
</div></>
  );
}
