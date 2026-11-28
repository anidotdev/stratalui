import type { ReactNode } from 'react';
import { cn } from '../../../lib/cn';
import './highlight-card.css';

export interface Props {

  label?: string;
  value?: string;
  decimal?: string;
  className?: string;
  children?: ReactNode;
}

export default function HighlightCard({ label, value, decimal, className = '', children }: Props) {
  return (
    <><article className={cn(['highlight-card', className])}>
  {label && <span className="mono-label">{label}</span>}
  {
    value && (
      <p className="stat-value">
        {value}
        {decimal && <span className="stat-decimal">.{decimal}</span>}
      </p>
    )
  }
  <div className="card-excerpt">{children}</div>
</article></>
  );
}
