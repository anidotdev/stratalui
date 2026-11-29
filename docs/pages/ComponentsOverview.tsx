import { Chip, Kbd } from '@anidotdev/stratalui';
import Heading from '../components/Heading';
import Link from '../components/Link';
import PageHeader from '../components/PageHeader';
import { componentsByCategory } from '../lib/registry';

export default function ComponentsOverview() {
  return (
    <div className="docs-page">
      <PageHeader
        eyebrow="registry"
        title="Components"
        description="Every registry item has its own page with a live preview, install commands, usage, examples and a generated API table."
      />

      {componentsByCategory.map((group) => (
        <section className="docs-section" key={group.category} aria-labelledby={`category-${group.category}`}>
          <Heading id={`category-${group.category}`} suffix={<Chip size="sm">{group.items.length}</Chip>}>
            {group.label}
          </Heading>
          <div className="docs-component-grid">
            {group.items.map((item) => (
              <Link key={item.slug} to={item.href} className="docs-component-link">
                <span className="docs-component-name">{item.title}</span>
                <span className="docs-component-desc">{item.description}</span>
                <Kbd>{item.slug}</Kbd>
              </Link>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
