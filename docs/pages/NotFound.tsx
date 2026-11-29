import { Button, Chip } from '@anidotdev/stratalui';
import PageHeader from '../components/PageHeader';

export default function NotFound() {
  return (
    <div className="docs-page">
      <PageHeader
        eyebrow="404"
        title="Page not found"
        description="That page is not in the registry. Try the component index or open search with the keyboard."
      />
      <div className="docs-empty">
        <Chip size="sm">check the path</Chip>
        <Button variant="primary" href="/components" icon="grid">Browse components</Button>
      </div>
    </div>
  );
}
