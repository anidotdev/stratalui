import { cn } from '../../../lib/cn';
import Icon from '../icon/icon.tsx';
import '../chip/chip.css';

export interface Props {

  label: string;
  icon?: string;
  className?: string;
}

export default function DropdownChip({ label, icon, className = '' }: Props) {
  return (
    <><button
  type="button"
  className={cn(['chip dropdown-chip', className])}
  aria-haspopup="menu"
>
  {icon && <Icon name={icon} size={14} />}
  <span>{label}</span>
  <Icon name="chevron-down" size={12} className="chevron" />
</button></>
  );
}
