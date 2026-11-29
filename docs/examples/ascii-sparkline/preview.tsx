import { AsciiSparkline } from '@anidotdev/stratalui';

export default function Example() {
  return <AsciiSparkline series={[3, 5, 4, 8, 7, 11, 9]} width={36} label="Trend" />;
}
