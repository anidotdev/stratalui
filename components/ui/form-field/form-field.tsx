import type { ReactNode } from 'react';
import { cn } from '../../../lib/cn';
import './form-field.css';

export interface Props {

  label?: string;
  forId?: string;
  hint?: string;
  error?: string;
  optional?: boolean;
  className?: string;
  children?: ReactNode;
}

export default function FormField({ label, forId, hint, error, optional = false, className = '', children }: Props) {
  return (
    <><div className={cn(['form-field', className])}>
  {
    label && (
      <label className="form-label" htmlFor={forId}>
        <span>{label}</span>
        {optional && <span className="optional">optional</span>}
      </label>
    )
  }
  {children}
  {hint && !error && <p className="form-hint" id={forId ? `${forId}-hint` : undefined}>{hint}</p>}
  {error && <p className="form-error" id={forId ? `${forId}-error` : undefined}>{error}</p>}
</div></>
  );
}
