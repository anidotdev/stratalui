import { AsciiBarChart } from '@anidotdev/stratalui';

export default function Example() {
  return (
    <AsciiBarChart
      label="requests by day"
      width={20}
      unit="k"
      items={[
        { label: 'mon', value: 4 },
        { label: 'tue', value: 7 },
        { label: 'wed', value: 5 },
        { label: 'thu', value: 9 },
      ]}
    />
  );
}
