import type { ReactNode } from 'react';
import './checkbox.css';

export interface Props {

  /** Stable id used by dialog helpers. */
  id?: string;
  /** Form field name. */
  name?: string;
  /** Accessible label. */
  label?: string;
  /** Controlled checked state. */
  checked?: boolean;
  /** Blocks interaction. */
  disabled?: boolean;
  /** Controlled value. */
  value?: string;
  /** Content rendered inside the component. */
  children?: ReactNode;
}

export default function Checkbox({ id, name, label, checked = false, disabled = false, value, children }: Props) {
  return (
    <><label className="check">
  <input id={id} name={name} type="checkbox" checked={checked} disabled={disabled} value={value} />
  <span>{label ?? children}</span>
</label></>
  );
}
