import { Accordion } from '@anidotdev/stratalui';

export default function Example() {
  return (
    <Accordion
      name="docs-faq"
      open={0}
      items={[
        { question: 'Is stratalui source-only?', answer: 'Yes. Your bundler compiles the TypeScript entry points.' },
        { question: 'Does it ship CSS?', answer: 'Yes. Import the token styles once, then components import their own CSS.' },
        { question: 'Can I copy one component?', answer: 'Use the registry script from the manual install tab.' },
      ]}
    />
  );
}
