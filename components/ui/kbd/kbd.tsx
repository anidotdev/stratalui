import type { ReactNode } from 'react';
import { cn } from '../../../lib/cn';
import './kbd.css';

export interface Props {

  /** Extra CSS classes. */
  className?: string;
  [key: string]: unknown;
  /** Content rendered inside the component. */
  children?: ReactNode;
}

export default function Kbd({ className = '', children, ...rest }: Props) {
  return (
    <><kbd className={cn(['kbd', className])} {...rest}>{children}</kbd></>
  );
}
