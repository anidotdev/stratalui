import { Select } from '@anidotdev/stratalui';

export default function Example() {
  return (
    <Select
      id="docs-select"
      name="framework"
      options={[
        { value: 'vite', label: 'Vite' },
        { value: 'next', label: 'Next.js' },
        { value: 'astro', label: 'Astro' },
      ]}
    />
  );
}
