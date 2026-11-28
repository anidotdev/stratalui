import { cn } from '../../../lib/cn';
import { useAsciiFrames } from '../../../hooks/use-ascii-frames';
import { asciiSpinnerVariants } from './ascii-spinner.variants';
import './ascii-spinner.css';

export interface Props {

  /** Accessible label. */
  label?: string;
  /** Control size. */
  size?: 'sm' | 'lg';
  /** Uses the orange accent. */
  signal?: boolean;
  /** Animation frames. */
  frames?: string[];
  /** Extra CSS classes. */
  className?: string;
}

export default function AsciiSpinner({ label = 'loading',
  size = 'sm',
  signal = false,
  frames = ['|', '/', '-', '\\'],
  className = '', }: Props) {
const frameRef = useAsciiFrames(frames);
  return (
    <><span
  className={cn([asciiSpinnerVariants({ size, signal }), className])}
  role="status"
  aria-label={label}
>
  <span ref={frameRef} aria-hidden="true">{frames[0]}</span>
</span></>
  );
}
