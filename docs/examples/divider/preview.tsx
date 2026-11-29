import { Divider } from '@anidotdev/stratalui';

export default function Example() {
  return (
    <div className="stack">
      <p>Above the line</p>
      <Divider />
      <Divider variant="dashed" />
      <Divider variant="labeled" label="below" />
    </div>
  );
}
