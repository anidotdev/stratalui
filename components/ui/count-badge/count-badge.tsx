import { cn } from '../../../lib/cn';
import './count-badge.css';

export interface Props {

  value: number | string;
  signal?: boolean;
  label?: string;
}

export default function CountBadge({ value, signal = false, label }: Props) {
  return (
    <><span className={cn(['count-badge', signal && 'count-badge-signal'])} aria-label={label}>
  {value}
</span></>
  );
}
