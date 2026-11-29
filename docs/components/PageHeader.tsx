import { Button } from '@anidotdev/stratalui';
import type { ComponentInfo } from '../lib/registry';
import { navigate } from '../router';
import { copyText } from '../lib/copy';

interface Props {
  title: string;
  description: string;
  eyebrow?: string;
  previous?: ComponentInfo;
  next?: ComponentInfo;
}

export default function PageHeader({ title, description, eyebrow, previous, next }: Props) {
  return (
    <header className="docs-page-header">
      {eyebrow && <span className="mono-label">{eyebrow}</span>}
      <div className="docs-title-row">
        <h1 className="docs-title">{title}</h1>
        <div className="docs-header-actions">
          <Button
            size="sm"
            variant="ghost"
            icon="link"
            onClick={() => copyText(window.location.href, 'page link copied')}
          >
            Copy page
          </Button>
          <span className="docs-pager-arrows">
            <Button
              size="sm"
              variant="ghost"
              icon="arrow-left"
              iconOnly
              ariaLabel={previous ? `Previous: ${previous.title}` : 'No previous component'}
              disabled={!previous}
              onClick={() => previous && navigate(previous.href)}
            />
            <Button
              size="sm"
              variant="ghost"
              icon="arrow-right"
              iconOnly
              ariaLabel={next ? `Next: ${next.title}` : 'No next component'}
              disabled={!next}
              onClick={() => next && navigate(next.href)}
            />
          </span>
        </div>
      </div>
      <p className="docs-description">{description}</p>
    </header>
  );
}
