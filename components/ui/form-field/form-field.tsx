import type { ReactNode } from 'react';
import { cn } from '../../../lib/cn';
import './form-field.css';

export interface Props {

  /** Accessible label. */
  label?: string;
  /** Id of the form field it labels. */
  forId?: string;
  /** Supporting text below the label. */
  hint?: string;
  /** Error text shown below the field. */
  error?: string;
  /** Marks the field as optional. */
  optional?: boolean;
  /** Extra CSS classes. */
  className?: string;
  /** Content rendered inside the component. */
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
