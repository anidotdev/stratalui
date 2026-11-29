import { Skeleton } from '@anidotdev/stratalui';

export default function Example() {
  return (
    <div className="stack" aria-label="content loading">
      <Skeleton width="72%" />
      <Skeleton width="48%" />
      <Skeleton variant="card" height="72px" />
      <Skeleton variant="circle" />
    </div>
  );
}
