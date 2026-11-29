import { AsciiTable } from '@anidotdev/stratalui';

export default function Example() {
  return (
    <AsciiTable
      caption="Requests by plan"
      headers={['plan', 'requests', 'change']}
      rows={[
        ['free', 128, '+4%'],
        ['pro', 512, '+12%'],
        ['team', 256, '-2%'],
      ]}
      numeric={[1]}
      signal={2}
    />
  );
}
