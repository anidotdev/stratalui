import type { ReactNode } from 'react';
import './switch.css';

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

export default function Switch({ id, name, label, checked = false, disabled = false, value, children }: Props) {
  return (
    <><label className="switch">
  <input
    id={id}
    name={name}
    type="checkbox"
    role="switch"
    checked={checked}
    disabled={disabled}
    value={value}
  />
  <span className="switch-track" aria-hidden="true" />
  <span>{label ?? children}</span>
</label></>
  );
}
