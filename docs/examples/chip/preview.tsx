import { Chip } from '@anidotdev/stratalui';

export default function Example() {
  return (
    <div className="row">
      <Chip dot active>Live</Chip>
      <Chip size="sm">Small</Chip>
      <Chip interactive>Interactive</Chip>
      <Chip href="/docs/introduction">Docs</Chip>
    </div>
  );
}
