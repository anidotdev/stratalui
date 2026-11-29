import { StatusBadge } from '@anidotdev/stratalui';

export default function Example() {
  return (
    <div className="row">
      <StatusBadge>Ready</StatusBadge>
      <StatusBadge dark>Dark surface</StatusBadge>
    </div>
  );
}
