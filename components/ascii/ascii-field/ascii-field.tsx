import { cn } from '../../../lib/cn';
import './ascii-field.css';
import { asciiField, type FieldShape } from '../../../lib/ascii';

export interface Props {

  shape?: FieldShape;
  cols?: number;
  rows?: number;
  seed?: number;
  label?: string;
  className?: string;
}

export default function AsciiField({ shape = 'descent', cols = 64, rows = 20, seed = 7, label, className = '' }: Props) {
const field = asciiField({ shape, cols, rows, seed });
  return (
    <><figure
  className={cn(['ascii-field-figure', className])}
  role={label ? 'img' : undefined}
  aria-label={label}
  aria-hidden={label ? undefined : 'true'}
>
  <pre className="ascii-field" aria-hidden="true">{field}</pre>
</figure></>
  );
}
