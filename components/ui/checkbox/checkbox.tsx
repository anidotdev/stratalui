import type { ReactNode } from 'react';
import './checkbox.css';

export interface Props {

  id?: string;
  name?: string;
  label?: string;
  checked?: boolean;
  disabled?: boolean;
  value?: string;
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
