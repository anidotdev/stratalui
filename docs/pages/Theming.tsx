import { AsciiDivider, AsciiProgress, Chip, Kbd, StatusBadge } from '@anidotdev/stratalui';
import CodeBlock from '../components/CodeBlock';
import Heading from '../components/Heading';
import PageHeader from '../components/PageHeader';

const surfaces = [
  { name: '--paper', value: '#ffffff', css: 'var(--paper)' },
  { name: '--ink', value: '#0a0a0a', css: 'var(--ink)' },
  { name: '--terminal', value: '#0a0a0a', css: 'var(--terminal)' },
  { name: '--wash', value: 'ink / 2.5%', css: 'var(--wash)' },
];

const typeScale = [
  ['--text-2xs', '10px'],
  ['--text-xs', '11px'],
  ['--text-sm', '13px'],
  ['--text-base', '16px'],
  ['--text-lg', '18px'],
  ['--text-xl', '22px'],
  ['--text-2xl', '28px'],
  ['--text-3xl', '36px'],
  ['--text-4xl', '46px'],
];

const override = `:root {\n  --signal-start: #f5731f;\n  --signal-end: #f9b24e;\n  --signal-ink: #b54c09;\n  --r-card: 18px;\n}`;

export default function Theming() {
  return (
    <div className="docs-page">
      <PageHeader
        eyebrow="design"
        title="Theming"
        description="One light surface, ink at measured opacities, and a single orange signal. Everything else is a token."
      />

      <section className="docs-section" aria-labelledby="surfaces">
        <Heading id="surfaces">Surfaces</Heading>
        <div className="docs-swatches">
          {surfaces.map((surface) => (
            <div className="docs-swatch" key={surface.name}>
              <span className="docs-swatch-chip" style={{ background: surface.css }} aria-hidden="true" />
              <span className="docs-swatch-name">{surface.name}</span>
              <span className="docs-description">{surface.value}</span>
            </div>
          ))}
        </div>
        <p className="docs-description">
          Ink opacity does the work of grey. <code>--muted</code>, <code>--faint</code> and
          <code> --hairline</code> are ink at 58%, 38% and 8%.
        </p>
      </section>

      <section className="docs-section" aria-labelledby="signal">
        <Heading id="signal">Signal</Heading>
        <div className="docs-swatch-chip docs-signal-chip" aria-hidden="true" />
        <div className="row">
          <Chip dot active>Gradient</Chip>
          <StatusBadge>One hue</StatusBadge>
          <Kbd>--signal-ink</Kbd>
        </div>
        <p className="docs-description">
          The gradient is for small accents only. Text and focus rings use <code>--signal-ink</code>, the darker
          orange that holds contrast on paper.
        </p>
        <AsciiProgress value={100} width={32} label="signal coverage" metaLeft="paper" metaRight="signal" />
      </section>

      <section className="docs-section" aria-labelledby="type-scale">
        <Heading id="type-scale">Type scale</Heading>
        <div className="docs-card docs-card-pad">
          {typeScale.map(([name, value]) => (
            <div className="docs-scale-row" key={name}>
              <code>{name}</code>
              <span className="mono-label">{value}</span>
            </div>
          ))}
        </div>
        <p className="docs-description">
          Departure Mono ships with the package. Geist Sans and Geist Mono are host-provided fallbacks in the stacks.
        </p>
      </section>

      <section className="docs-section" aria-labelledby="shape-and-depth">
        <Heading id="shape-and-depth">Shape and depth</Heading>
        <div className="docs-card-grid">
          <div className="docs-card docs-card-pad">
            <span className="mono-label">radii</span>
            <p className="docs-description">6, 9, 12, 14, 18, 20 and pill.</p>
          </div>
          <div className="docs-card docs-card-pad">
            <span className="mono-label">shadow</span>
            <p className="docs-description">Layered, low contrast, always paired with a hairline border.</p>
          </div>
        </div>
        <AsciiDivider variant="double" />
      </section>

      <section className="docs-section" aria-labelledby="overrides">
        <Heading id="overrides">Overrides</Heading>
        <p className="docs-description">Set tokens in your own CSS after the library styles. No component edits needed.</p>
        <CodeBlock lang="css" code={override} />
        <div className="docs-callout">
          <span className="mono-label">motion</span>
          <p>
            Reduced motion is handled in <code>tokens/animations.css</code>. Keep that import if you override styles.
          </p>
        </div>
      </section>
    </div>
  );
}
