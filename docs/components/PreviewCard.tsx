import { Button, Tabs } from '@anidotdev/stratalui';
import CodeBlock from './CodeBlock';
import { getExample } from '../lib/examples';
import { copyText } from '../lib/copy';

interface Props {
  slug: string;
}

export default function PreviewCard({ slug }: Props) {
  const { Example, source, file } = getExample(slug);

  return (
    <Tabs tabs={[{ id: 'preview', label: 'Preview' }, { id: 'code', label: 'Code' }]} label="example view">
      <div role="tabpanel" data-tab-panel="preview" className="tab-panel docs-preview">
        <div className="docs-preview-stage">
          <Example />
        </div>
        <div className="docs-preview-bar">
          <span className="mono-label">{file}</span>
          <Button
            size="sm"
            variant="ghost"
            icon="copy"
            onClick={() => copyText(source, 'example source copied')}
          >
            Copy source
          </Button>
        </div>
      </div>
      <div role="tabpanel" data-tab-panel="code" className="tab-panel docs-preview docs-code-panel">
        <CodeBlock code={source} lang="tsx" />
      </div>
    </Tabs>
  );
}
