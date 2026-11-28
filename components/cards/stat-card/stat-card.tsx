import './stat-card.css';
import { sparkline } from '../../../lib/ascii';

export interface Props {

  /** Accessible label. */
  label: string;
  /** Controlled value. */
  value: string;
  /** Decimal part of the metric value. */
  decimal?: string;
  /** Change shown beside the value. */
  delta?: string;
  /** Values used to draw the trend. */
  series?: number[];
  /** Supporting text. */
  note?: string;
  /** Width of the sparkline. */
  sparkWidth?: number;
}

export default function StatCard({ label, value, decimal, delta, series = [], note, sparkWidth = 28 }: Props) {
  return (
    <><article className="card stat-card">
  <span className="stat-label">{label}</span>
  <p className="stat-value">
    {value}{decimal && <span className="stat-decimal">.{decimal}</span>}{delta && <span className="stat-delta">{delta}</span>}
  </p>
  {
    series.length > 0 && (
      <pre className="ascii-sparkline ascii-sparkline--sm stat-spark" aria-hidden="true"
        dangerouslySetInnerHTML={{ __html: `\n        ${sparkline(series, sparkWidth)}\n      ` }} />
    )
  }
  {note && <p className="stat-note">{note}</p>}
</article></>
  );
}
