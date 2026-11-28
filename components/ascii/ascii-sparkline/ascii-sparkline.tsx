import { cn } from '../../../lib/cn';
import './ascii-sparkline.css';
import { sparkline } from '../../../lib/ascii';
import { asciiSparklineVariants } from './ascii-sparkline.variants';

export interface Props {

  series: number[];
  width?: number;
  label?: string;
  size?: 'sm' | 'md';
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
