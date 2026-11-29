import { Avatar } from '@anidotdev/stratalui';

export default function Example() {
  return (
    <div className="row">
      <Avatar initials="AN" size={40} signal />
      <Avatar initials="TS" size={40} />
      <Avatar src="/avatar.png" alt="Team member" size={40} />
    </div>
  );
}
