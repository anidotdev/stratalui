import { cn } from '../../../lib/cn';
import './ascii-sparkline.css';
import { sparkline } from '../../../lib/ascii';
import { asciiSparklineVariants } from './ascii-sparkline.variants';

export interface Props {

  /** Values used to draw the trend. */
  series: number[];
  /** Width value. */
  width?: number;
  /** Accessible label. */
  label?: string;
  /** Control size. */
  size?: 'sm' | 'md';
  /** Extra CSS classes. */
  className?: string;
}

export default function AsciiSparkline({ series, width = 30, label, size = 'md', className = '' }: Props) {
const text = sparkline(series, width);
  return (
    <><pre
  className={cn([asciiSparklineVariants({ size }), className])}
  role={label ? 'img' : undefined}
  aria-label={label}
  aria-hidden={label ? undefined : 'true'}
>{text}</pre></>
  );
}
