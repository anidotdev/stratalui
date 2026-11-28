import type { ReactNode } from 'react';
import { cn } from '../../../lib/cn';
import './ascii-box.css';

export interface Props {

  /** Title text. */
  title?: string;
  /** Extra CSS classes. */
  className?: string;
  /** Content rendered inside the component. */
  children?: ReactNode;
}

export default function AsciiBox({ title, className = '', children }: Props) {
const line = `+${'-'.repeat(160)}+`;
  return (
    <><div className={cn(['ascii-box', className])}>
  <span className="ascii-box-line top" aria-hidden="true">{line}</span>
  {title && <span className="ascii-box-title">{title}</span>}
  <div className="ascii-box-body">{children}</div>
  <span className="ascii-box-line bottom" aria-hidden="true">{line}</span>
</div></>
  );
}
