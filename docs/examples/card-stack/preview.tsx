import { CardStack, FeatureCard } from '@anidotdev/stratalui';

export default function Example() {
  return (
    <CardStack>
      <FeatureCard eyebrow="01" title="Source first" body="Read and edit the real files." />
      <FeatureCard eyebrow="02" title="Plain CSS" body="Tokens keep the surface calm." />
    </CardStack>
  );
}
