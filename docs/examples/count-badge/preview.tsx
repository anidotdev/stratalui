import { CountBadge } from '@anidotdev/stratalui';

export default function Example() {
  return (
    <div className="row">
      <CountBadge value={4} label="four updates" />
      <CountBadge value={12} signal label="twelve updates" />
    </div>
  );
}
