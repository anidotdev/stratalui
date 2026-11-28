import type { CSSProperties } from 'react';
import { cn } from '../../../lib/cn';
import './ascii-rain.css';
import { rainColumns } from '../../../lib/ascii';

export interface Props {

  /** Badge value shown beside the label. */
  count?: number;
  /** Seed for deterministic ASCII output. */
  seed?: number;
  /** Height value. */
  height?: number;
  /** Extra CSS classes. */
  className?: string;
}

export default function AsciiRain({ count = 30, seed = 3, height = 96, className = '' }: Props) {
const columns = rainColumns(count, seed);
  return (
    <><div
  className={cn(['ascii-rain', className])}
  style={{ '--rain-h': `${height}px` } as CSSProperties}
  aria-hidden="true"
>
  {
    columns.map((column) => (
      <span
        key={column.left}
        className={cn(['rain-col', 'ascii-art', column.signal && 'rain-col--signal'])}
        style={{ left: `${column.left}%`, '--rain-dur': `${column.duration.toFixed(2)}s`, '--rain-delay': `${column.delay.toFixed(2)}s` } as CSSProperties}
        dangerouslySetInnerHTML={{ __html: ` ${column.glyphs} ` }}
      />
    ))
  }
</div></>
  );
}
