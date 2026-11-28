import { cn } from '../../../lib/cn';
import './input.css';

export interface Props {

  /** Id of the native input. */
  id?: string;
  /** Form field name. */
  name?: string;
  /** Native input type. */
  type?: string;
  /** Placeholder text. */
  placeholder?: string;
  /** Controlled value. */
  value?: string;
  /** Blocks interaction. */
  disabled?: boolean;
  /** Applies invalid styling. */
  invalid?: boolean;
  /** Id of the element that describes the input. */
  describedBy?: string;
  /** Native autocomplete value. */
  autocomplete?: string;
  /** Extra CSS classes. */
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
