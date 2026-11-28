import { cn } from '../../../lib/cn';
import './ascii-progress.css';

export interface Props {

  /** Controlled value. */
  value: number;
  /** Width value. */
  width?: number;
  /** Accessible label. */
  label: string;
  /** Left metadata text. */
  metaLeft?: string;
  /** Right metadata text. */
  metaRight?: string;
  /** Extra CSS classes. */
  className?: string;
}

export default function AsciiProgress({ value, width = 24, label, metaLeft, metaRight, className = '' }: Props) {
const clamped = Math.max(0, Math.min(100, value));
const filled = Math.round((clamped / 100) * width);
const empty = width - filled;
  return (
    <><div
  className={cn(['ascii-progress', className])}
  role="progressbar"
  aria-valuenow={clamped}
  aria-valuemin={0}
  aria-valuemax={100}
  aria-label={label}
>
  <div className="ascii-progress-line">{' '}
    <span className="ascii-progress-bar" aria-hidden="true">{' '}
      <span className="ascii-progress-fill">{'#'.repeat(filled)}</span><span className="ascii-progress-empty">{'.'.repeat(empty)}</span>{' '}
    </span>{' '}
    <span className="ascii-progress-pct" aria-hidden="true">{clamped}%</span>{' '}
  </div>
  {
    (metaLeft || metaRight) && (
      <div className="ascii-progress-meta">
        <span>{metaLeft}</span>
        <span>{metaRight}</span>
      </div>
    )
  }
</div></>
  );
}
