import { cn } from '../../../lib/cn';
import './content-card.css';
import '../../ui/chip/chip.css';
import '../../ascii/ascii-field/ascii-field.css';
import Icon from '../../ui/icon/icon.tsx';

export interface Props {

  /** Link destination. */
  href?: string;
  /** ASCII glyph shown in the card. */
  glyph?: string;
  /** Small label above the title. */
  eyebrow?: string;
  /** Title text. */
  title: string;
  /** Short body text. */
  excerpt?: string;
  /** Tag labels. */
  tags?: string[];
  /** Metadata line. */
  meta?: string;
  /** Small badge label. */
  badge?: string;
  /** Extra CSS classes. */
  className?: string;
}

export default function ContentCard({ href,
  glyph,
  eyebrow,
  title,
  excerpt,
  tags = [],
  meta,
  badge,
  className = '', }: Props) {
  return (
    <>{
  href ? (
    <a href={href} className={cn(['card content-card', className])}>
      {glyph && <pre className="card-glyph ascii-art" aria-hidden="true">{glyph}</pre>}
      <div className="card-eyebrow">
        <span>{eyebrow}</span>
        {badge && <span className="chip chip-sm">{badge}</span>}
      </div>
      <h3 className="card-title">{title}</h3>
      {excerpt && <p className="card-excerpt">{excerpt}</p>}
      <div className="card-foot">
        <div className="card-tags">
          {tags.map((tag) => <span key={tag} className="chip chip-sm">{tag}</span>)}
        </div>
        <Icon name="arrow-up-right" size={16} className="card-arrow" />
      </div>
      {meta && <span className="mono-label">{meta}</span>}
    </a>
  ) : (
    <article className={cn(['card content-card', className])}>
      {glyph && <pre className="card-glyph ascii-art" aria-hidden="true">{glyph}</pre>}
      <div className="card-eyebrow">
        <span>{eyebrow}</span>
        {badge && <span className="chip chip-sm">{badge}</span>}
      </div>
      <h3 className="card-title">{title}</h3>
      {excerpt && <p className="card-excerpt">{excerpt}</p>}
      <div className="card-foot">
        <div className="card-tags">
          {tags.map((tag) => <span key={tag} className="chip chip-sm">{tag}</span>)}
        </div>
        <Icon name="arrow-up-right" size={16} className="card-arrow" />
      </div>
      {meta && <span className="mono-label">{meta}</span>}
    </article>
  )
}</>
  );
}
