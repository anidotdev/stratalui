import type { ReactNode } from 'react';
import { cn } from '../../../lib/cn';

export interface Props {

  /** Accessible label. */
  label: string;
  /** Supporting text. */
  note?: string;
  /** Uses the wide container width. */
  wide?: boolean;
  /** Extra CSS classes. */
  className?: string;
  /** Content rendered inside the component. */
  children?: ReactNode;
}

export default function Spec({ label, note, wide = false, className = '', children }: Props) {
  return (
    <><div className={cn(['spec', wide && 'spec-wide', className])}>
  <div className="spec-head">
    <h3 className="spec-label">{label}</h3>
    {note && <p className="spec-note">{note}</p>}
  </div>
  <div className="spec-body">{children}</div>
</div></>
  );
}
