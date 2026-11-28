import { cn } from '../../../lib/cn';
import './textarea.css';

export interface Props {

  /** Stable id used by dialog helpers. */
  id?: string;
  /** Form field name. */
  name?: string;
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
  /** Native textarea row count. */
  rows?: number;
  /** Extra CSS classes. */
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
