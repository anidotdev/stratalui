import { cn } from '../../../lib/cn';
import './select.css';
import Icon from '../icon/icon.tsx';

export interface Props {

  /** Stable id used by dialog helpers. */
  id?: string;
  /** Form field name. */
  name?: string;
  /** Options shown in the menu. */
  options: Array<{ value: string; label: string }>;
  /** Controlled value. */
  value?: string;
  /** Blocks interaction. */
  disabled?: boolean;
  /** Applies invalid styling. */
  invalid?: boolean;
  /** Id of the element that describes the input. */
  describedBy?: string;
  /** Extra CSS classes. */
  className?: string;
  [key: string]: unknown;
}

export default function Select({ id,
  name,
  options,
  value,
  disabled = false,
  invalid = false,
  describedBy,
  className = '', ...rest }: Props) {
  return (
    <><div className="select-wrap">
  <select
    id={id}
    name={name}
    disabled={disabled}
    className={cn(['select', invalid && 'is-error', className])}
    aria-invalid={invalid ? 'true' : undefined}
    aria-describedby={describedBy}
    {...rest}
  >
    {
      options.map((option) => (
        <option key={option.value} value={option.value} selected={option.value === value}>
          {option.label}
        </option>
      ))
    }
  </select>
  <Icon name="chevron-down" size={16} className="select-chevron" />
</div></>
  );
}
