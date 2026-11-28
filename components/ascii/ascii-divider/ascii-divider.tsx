import { cn } from '../../../lib/cn';
import { rule } from '../../../lib/ascii';

export interface Props {

  /** Visual style. */
  variant?: 'line' | 'double' | 'dot' | 'density' | 'labeled';
  /** Accessible label. */
  label?: string;
  /** Uses a stronger treatment. */
  strong?: boolean;
  /** Extra CSS classes. */
  className?: string;
}

export default function AsciiDivider({ variant = 'line', label, strong = false, className = '' }: Props) {
const text = rule(variant === 'labeled' ? 'line' : variant, 160);
  return (
    <>{
  variant === 'labeled' ? (
    <div
      className={cn(['ascii-divider', 'ascii-divider--labeled', strong && 'ascii-divider--strong', className])}
      role="separator"
      aria-label={label}
    >
      <span className="rule" aria-hidden="true">{text}</span>
      <span className="label">{label}</span>
      <span className="rule" aria-hidden="true">{text}</span>
    </div>
  ) : (
    <span
      className={cn(['ascii-divider', strong && 'ascii-divider--strong', className])}
      role="separator"
      aria-hidden="true"
    >
      {text}
    </span>
  )
}</>
  );
}
