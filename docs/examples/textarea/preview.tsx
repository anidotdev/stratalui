import { Textarea } from '@anidotdev/stratalui';

export default function Example() {
  return (
    <Textarea
      id="docs-textarea"
      name="note"
      rows={4}
      placeholder="Write a short note..."
    />
  );
}
