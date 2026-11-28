import type { ReactNode } from 'react';
import { cn } from '../../../lib/cn';

export interface Props {

  label: string;
  note?: string;
  wide?: boolean;
  className?: string;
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
