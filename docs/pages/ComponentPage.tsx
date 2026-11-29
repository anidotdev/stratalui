import { Chip, Divider, Kbd } from '@anidotdev/stratalui';
import CodeBlock from '../components/CodeBlock';
import Heading from '../components/Heading';
import InstallTabs from '../components/InstallTabs';
import Link from '../components/Link';
import PageHeader from '../components/PageHeader';
import PreviewCard from '../components/PreviewCard';
import PropsTable from '../components/PropsTable';
import { getNeighbors } from '../lib/registry';
import type { ComponentInfo } from '../lib/registry';
import { getExample } from '../lib/examples';

interface Props {
  component: ComponentInfo;
}

export default function ComponentPage({ component }: Props) {
  const { previous, next } = getNeighbors(component.slug);
  const { source, file } = getExample(component.slug);
  const usage = `import { ${component.exportName} } from '@anidotdev/stratalui';`;

  return (
    <div className="docs-page">
      <PageHeader
        eyebrow={`${component.categoryLabel} component`}
        title={component.title}
        description={component.description}
        previous={previous}
        next={next}
      />

      <section className="docs-section" aria-labelledby="preview">
        <Heading id="preview">Preview</Heading>
        <PreviewCard slug={component.slug} />
      </section>

      <section className="docs-section" aria-labelledby="installation">
        <Heading id="installation">Installation</Heading>
        <InstallTabs component={component} />
      </section>

      <section className="docs-section" aria-labelledby="usage">
        <Heading id="usage">Usage</Heading>
        <CodeBlock lang="tsx" code={usage} />
        <p className="docs-description">
          Or import the single component from <code>{component.importPath}</code>.
        </p>
        <div className="row">
          <Chip size="sm">{component.categoryLabel}</Chip>
          {component.dependencies.length > 0 && <Kbd>{component.dependencies.length} deps</Kbd>}
        </div>
      </section>

      <section className="docs-section" aria-labelledby="examples">
        <Heading id="examples">Examples</Heading>
        <Heading id="primary-example" level={3}>Primary example</Heading>
        <p className="docs-description">
          The live preview above is rendered from <code>{file}</code>. The source is loaded eagerly at build time.
        </p>
        <div className="docs-preview docs-code-panel">
          <CodeBlock code={source} lang="tsx" />
        </div>
      </section>

      <section className="docs-section" aria-labelledby="api-reference">
        <Heading id="api-reference">API Reference</Heading>
        <p className="docs-description">
          Generated from the exported <code>Props</code> interface and its JSDoc during <code>docs:build</code>.
        </p>
        <PropsTable rows={component.props} />
        <Divider />
        <nav className="docs-pager" aria-label="Component pagination">
          {previous ? (
            <Link to={previous.href} className="docs-pager-link">
              <small>previous</small>
              {previous.title}
            </Link>
          ) : <span />}
          {next && (
            <Link to={next.href} className="docs-pager-link docs-pager-next">
              <small>next</small>
              {next.title}
            </Link>
          )}
        </nav>
      </section>
    </div>
  );
}
