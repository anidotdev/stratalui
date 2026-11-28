import { cn } from '../../../lib/cn';
import './ascii-diagram.css';
import { asciiDiagram, type DiagramPreset } from '../../../lib/ascii';

export interface Props {

  /** Named ASCII preset. */
  preset?: DiagramPreset;
  /** Accessible label. */
  label: string;
  /** Extra CSS classes. */
  className?: string;
}

export default function AsciiDiagram({ preset = 'mlp', label, className = '' }: Props) {
const art = asciiDiagram(preset);
  return (
    <><figure className={cn(['ascii-diagram-figure', className])} role="img" aria-label={label}>
  <pre className="ascii-diagram" aria-hidden="true">{art}</pre>
</figure></>
  );
}
