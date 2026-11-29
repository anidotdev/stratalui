import { AsciiDivider } from '@anidotdev/stratalui';

export default function Example() {
  return (
    <div className="stack">
      <AsciiDivider />
      <AsciiDivider variant="double" strong />
      <AsciiDivider variant="labeled" label="section" />
    </div>
  );
}
