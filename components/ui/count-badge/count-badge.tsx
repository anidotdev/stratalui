import { cn } from '../../../lib/cn';
import './count-badge.css';

export interface Props {

  /** Controlled value. */
  value: number | string;
  /** Uses the orange accent. */
  signal?: boolean;
  /** Accessible label. */
  label?: string;
}

export default function CountBadge({ value, signal = false, label }: Props) {
  return (
    <><span className={cn(['count-badge', signal && 'count-badge-signal'])} aria-label={label}>
  {value}
</span></>
  );
}
