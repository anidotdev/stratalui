import type { ReactNode } from 'react';
import { cn } from '../../../lib/cn';
import './status-badge.css';

export interface Props {

  /** Uses the dark surface treatment. */
  dark?: boolean;
  /** Extra CSS classes. */
  className?: string;
  /** Content rendered inside the component. */
  children?: ReactNode;
}

export default function StatusBadge({ dark = false, className = '', children }: Props) {
  return (
    <><span className={cn(['status-badge', dark && 'status-badge-dark', className])}>
  <span className="status-dot" aria-hidden="true" />
  {children}
</span></>
  );
}
