import { Input } from '@anidotdev/stratalui';

export default function Example() {
  return (
    <div className="stack">
      <Input id="docs-input" name="query" placeholder="Search components" />
      <Input id="docs-input-invalid" name="email" placeholder="Invalid value" invalid />
      <Input id="docs-input-disabled" name="locked" placeholder="Disabled" disabled />
    </div>
  );
}
