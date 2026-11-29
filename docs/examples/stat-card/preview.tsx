import { StatCard } from '@anidotdev/stratalui';

export default function Example() {
  return (
    <StatCard
      label="requests"
      value="12.8"
      decimal="4k"
      delta="+12%"
      series={[3, 5, 4, 8, 7, 11, 10]}
      note="last 30 days"
    />
  );
}
