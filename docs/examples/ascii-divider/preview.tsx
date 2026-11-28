import { AsciiDivider } from 'stratalui';

export default function Example() {
  return (
    <div className="stack">
      <AsciiDivider />
      <AsciiDivider variant="double" strong />
      <AsciiDivider variant="labeled" label="section" />
    </div>
  );
}
