import { cn } from '../../../lib/cn';
import './textarea.css';

export interface Props {

  id?: string;
  name?: string;
  placeholder?: string;
  value?: string;
  disabled?: boolean;
  invalid?: boolean;
  describedBy?: string;
  rows?: number;
  className?: string;
  [key: string]: unknown;
}

export default function Textarea({ id,
  name,
  placeholder,
  value,
  disabled = false,
  invalid = false,
  describedBy,
  rows = 4,
  className = '', ...rest }: Props) {
  return (
    <><textarea
  id={id}
  name={name}
  rows={rows}
  placeholder={placeholder}
  disabled={disabled}
  className={cn(['textarea', invalid && 'is-error', className])}
  aria-invalid={invalid ? 'true' : undefined}
  aria-describedby={describedBy}
  {...rest}>{value}</textarea></>
  );
}
