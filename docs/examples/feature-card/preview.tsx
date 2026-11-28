import { Button, FeatureCard } from 'stratalui';

export default function Example() {
  return (
    <FeatureCard eyebrow="composable" title="Bring your own layout" body="Each part works on its own.">
      <Button size="sm" icon="book" iconAfter="arrow-up-right">Read the guide</Button>
    </FeatureCard>
  );
}
