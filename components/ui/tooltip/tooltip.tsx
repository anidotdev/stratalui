import type { ReactNode } from 'react';
import { cn } from '../../../lib/cn';
import './tooltip.css';

export interface Props {

  /** Accessible label. */
  label: string;
  /** Stable id used by dialog helpers. */
  id: string;
  /** Extra CSS classes. */
  className?: string;
  /** Content rendered inside the component. */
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
