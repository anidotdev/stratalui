import type { CSSProperties, ReactNode } from 'react';
import { cn } from '../../../lib/cn';
import './feature-card.css';

export interface Props {

  /** Small label above the title. */
  eyebrow?: string;
  /** Title text. */
  title: string;
  /** Main card content. */
  body?: string;
  /** Extra CSS classes. */
  className?: string;
  /** Content rendered inside the component. */
  children?: ReactNode;
}

export default function FeatureCard({ eyebrow, title, body, className = '', children }: Props) {
  return (
    <><article className={cn(['feature-card', className])}>
  {eyebrow && <span className="mono-label">{eyebrow}</span>}
  <h3 className="card-title" style={{ marginTop: '10px' } as CSSProperties}>{title}</h3>
  {body && <p className="card-excerpt" style={{ marginTop: '8px' } as CSSProperties}>{body}</p>}
  <div style={{ marginTop: '20px' } as CSSProperties}>{children}</div>
</article></>
  );
}
