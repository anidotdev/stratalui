import { cn } from '../../../lib/cn';
import { avatarArt } from '../../../lib/ascii';

export interface Props {

  /** Seed for deterministic ASCII output. */
  seed: string;
  /** Control size. */
  size?: number;
  /** Accessible label. */
  label?: string;
  /** Extra CSS classes. */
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
