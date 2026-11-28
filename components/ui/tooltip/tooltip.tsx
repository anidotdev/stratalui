import type { ReactNode } from 'react';
import { cn } from '../../../lib/cn';
import './tooltip.css';

export interface Props {

  label: string;
  id: string;
  className?: string;
  children?: ReactNode;
}

export default function Tooltip({ label, id, className = '', children }: Props) {
  return (
    <><span className={cn(['tip-wrap', className])}>
  {children}
  <span className="tip" role="tooltip" id={id}>{label}</span>
</span></>
  );
}
