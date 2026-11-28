import { cn } from '../../../lib/cn';
import './select.css';
import Icon from '../icon/icon.tsx';

export interface Props {

  id?: string;
  name?: string;
  options: Array<{ value: string; label: string }>;
  value?: string;
  disabled?: boolean;
  invalid?: boolean;
  describedBy?: string;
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
