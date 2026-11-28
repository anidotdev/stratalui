import type { ReactNode } from 'react';
import { cn } from '../../../lib/cn';
import './kbd.css';

export interface Props {

  className?: string;
  [key: string]: unknown;
  children?: ReactNode;
}

export default function Kbd({ className = '', children, ...rest }: Props) {
  return (
    <><kbd className={cn(['kbd', className])} {...rest}>{children}</kbd></>
  );
}
