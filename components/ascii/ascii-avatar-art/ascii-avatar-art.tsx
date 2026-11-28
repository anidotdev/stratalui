import { cn } from '../../../lib/cn';
import { avatarArt } from '../../../lib/ascii';

export interface Props {

  seed: string;
  size?: number;
  label?: string;
  className?: string;
}

export default function AsciiAvatarArt({ seed, size = 9, label = 'generated avatar', className = '' }: Props) {
const art = avatarArt(seed, size);
  return (
    <><span className={cn(['ascii-avatar-wrap', className])} role="img" aria-label={label}>
  <pre className="ascii-avatar" aria-hidden="true">{art}</pre>
</span></>
  );
}
