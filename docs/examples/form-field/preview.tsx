import { FormField, Input } from '@anidotdev/stratalui';

export default function Example() {
  return (
    <FormField label="Email" forId="docs-email" hint="We only use this for replies." optional>
      <Input id="docs-email" type="email" placeholder="you@example.com" />
    </FormField>
  );
}
