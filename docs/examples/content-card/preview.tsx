import { ContentCard } from '@anidotdev/stratalui';

export default function Example() {
  return (
    <ContentCard
      href="/docs/introduction"
      glyph="##"
      eyebrow="guide"
      title="Meet stratalui"
      excerpt="Source-only components with their own CSS and ASCII art."
      tags={['react', 'css']}
      meta="5 min"
      badge="start"
    />
  );
}
