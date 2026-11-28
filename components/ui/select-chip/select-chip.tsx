import { useState } from 'react';
import { cn } from '../../../lib/cn';
import DropdownChip from '../dropdown-chip/dropdown-chip.tsx';
import Icon from '../icon/icon.tsx';
import Popover from '../popover/popover.tsx';

export interface Option {
  value: string;
  label: string;
  icon?: string;
}

export interface Props {
  /** Options shown in the menu. */
  options: Option[];
  /** Controlled value. */
  value?: string;
  /** Initial value when uncontrolled. */
  defaultValue?: string;
  /** Called when the value changes. */
  onValueChange?: (value: string) => void;
  /** Label for the menu group. */
  menuLabel?: string;
  /** Accessible label. */
  label?: string;
  /** Label shown before a selection. */
  placeholderLabel?: string;
  /** Icon name from the library icon set. */
  icon?: string;
  /** Popover alignment. */
  align?: 'start' | 'end' | 'center';
}

export default function SelectChip({ options, value, defaultValue, onValueChange, menuLabel, label, placeholderLabel, icon, align = 'start' }: Props) {
  const [internal, setInternal] = useState(defaultValue ?? options[0]?.value ?? '');
  const selected = value ?? internal;
  const current = options.find((option) => option.value === selected) ?? options[0];
  const chipLabel = selected ? current?.label ?? '' : placeholderLabel ?? current?.label ?? '';

  const choose = (next: string) => {
    if (value === undefined) setInternal(next);
    onValueChange?.(next);
  };

  return (
    <Popover align={align} label={label ?? menuLabel} trigger={<DropdownChip label={chipLabel} icon={icon} />}>
      <div className="menu" role="group">
        {menuLabel && <div className="menu-label">{menuLabel}</div>}
        {options.map((option) => (
          <button
            key={option.value}
            type="button"
            className={cn(['menu-item', option.value === selected && 'is-active'])}
            role="menuitem"
            tabIndex={-1}
            aria-current={option.value === selected ? 'true' : undefined}
            onClick={() => choose(option.value)}
          >
            {option.icon && <Icon name={option.icon} size={16} />}
            <span>{option.label}</span>
          </button>
        ))}
      </div>
    </Popover>
  );
}
