import { cn } from '../../../lib/cn';
import './ascii-bar-chart.css';
import { bar } from '../../../lib/ascii';

export interface Props {

  /** Content items rendered by the component. */
  items: Array<{ label: string; value: number }>;
  /** Maximum value. */
  max?: number;
  /** Width value. */
  width?: number;
  /** Unit shown after the value. */
  unit?: string;
  /** Accessible label. */
  label?: string;
  /** Extra CSS classes. */
  className?: string;
}

export default function AsciiBarChart({ items, max, width = 20, unit = '', label, className = '' }: Props) {
const resolvedMax = max ?? Math.max(...items.map((item) => item.value), 1);
  return (
    <><div className={cn(['ascii-bars', className])} role="img" aria-label={label ?? 'bar chart'}>
  {
    items.map((item) => (
      <div key={item.label} className="ascii-bar-row">
        <span className="ascii-bar-label">{item.label}</span>
        <span className="ascii-bar-track" aria-hidden="true">{bar(item.value, resolvedMax, width)}</span>
        <span className="ascii-bar-value">
          {item.value}
          {unit}
        </span>
      </div>
    ))
  }
</div></>
  );
}
