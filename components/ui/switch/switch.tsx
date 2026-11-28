import type { ReactNode } from 'react';
import './switch.css';

export interface Props {

  id?: string;
  name?: string;
  label?: string;
  checked?: boolean;
  disabled?: boolean;
  value?: string;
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
