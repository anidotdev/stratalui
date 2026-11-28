import { cn } from '../../../lib/cn';
import './input.css';

export interface Props {

  id?: string;
  name?: string;
  type?: string;
  placeholder?: string;
  value?: string;
  disabled?: boolean;
  invalid?: boolean;
  describedBy?: string;
  autocomplete?: string;
  className?: string;
  [key: string]: unknown;
}

export default function Input({ id,
  name,
  type = 'text',
  placeholder,
  value,
  disabled = false,
  invalid = false,
  describedBy,
  autocomplete,
  className = '', ...rest }: Props) {
  return (
    <><input
  id={id}
  name={name}
  type={type}
  placeholder={placeholder}
  value={value}
  disabled={disabled}
  autoComplete={autocomplete}
  className={cn(['input', invalid && 'is-error', className])}
  aria-invalid={invalid ? 'true' : undefined}
  aria-describedby={describedBy}
  {...rest}
/></>
  );
}
