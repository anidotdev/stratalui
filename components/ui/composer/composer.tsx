import { useRef, useState } from 'react';
import type { ReactNode } from 'react';
import './composer.css';
import '../status-badge/status-badge.css';
import { toast } from '../toast/toast.tsx';
import Icon from '../icon/icon.tsx';
import Popover from '../popover/popover.tsx';
import DropdownChip from '../dropdown-chip/dropdown-chip.tsx';

export interface Props {

  id?: string;
  placeholder?: string;
  suggestions?: string[];
  children?: ReactNode;
}

export default function Composer({ id = 'composer',
  placeholder = 'request a topic, a model, a paper...',
  suggestions = [
    'backpropagation through a transformer block',
    'why does layer norm help optimization?',
    'build a tokenizer from scratch',
  ] }: Props) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [value, setValue] = useState('');
  const [focused, setFocused] = useState(false);
  const suggestion = !value
    ? suggestions[0] ?? ''
    : suggestions.find((s) => s.toLowerCase().startsWith(value.toLowerCase()) && s.length > value.length) ?? '';
  const shown = focused ? suggestion : '';

  const submit = () => {
    if (!value.trim()) {
      inputRef.current?.focus();
      toast('nothing to send yet', 'write a topic first, then press enter.');
      return;
    }
    setValue('');
    toast('request captured', 'demo only: requests are not stored yet.');
  };

  return (
    <div className="composer">
  <label className="sr-only" htmlFor={id}>request a topic</label>
  <div className="composer-field">
    <div className="composer-ghost" aria-hidden="true">
      {shown && <><span className="ghost-typed">{value}</span><span>{shown.slice(value.length)}</span></>}
    </div>
    <input
      ref={inputRef}
      id={id}
      className="composer-input"
      type="text"
      placeholder={placeholder}
      autoComplete="off"
      value={value}
      onChange={(event) => setValue(event.target.value)}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      onKeyDown={(event) => {
        if (event.key === 'Tab' && suggestion) {
          event.preventDefault();
          setValue(suggestion);
        } else if (event.key === 'Enter') {
          event.preventDefault();
          submit();
        }
      }}
    />
  </div>
  <div className="composer-bar">
    <button
      type="button"
      className="btn btn-ghost btn-icon btn-sm"
      aria-label="add context"
      onClick={() => toast('context menu is not part of phase 0', 'the composer shell is ready for the request board.')}
    >
      <Icon name="plus" size={15} />
    </button>

    <Popover align="start" label="request type" trigger={<DropdownChip label="topic" icon="layers" />}>
      <div className="menu" role="group">
        <div className="menu-label">request type</div>
        <button type="button" className="menu-item" role="menuitem" tabIndex={-1}>
          <Icon name="layers" size={16} /><span>model</span>
        </button>
        <button type="button" className="menu-item" role="menuitem" tabIndex={-1}>
          <Icon name="book" size={16} /><span>lesson</span>
        </button>
        <button type="button" className="menu-item" role="menuitem" tabIndex={-1}>
          <Icon name="paper" size={16} /><span>paper</span>
        </button>
      </div>
    </Popover>

    <span className="composer-spacer"></span>

    <span className="composer-status">
      <span className="status-dot" aria-hidden="true"></span>
      <span>{shown ? 'tab to accept' : 'draft'}</span>
    </span>

    <Popover align="end" label="search scope" trigger={<DropdownChip label="all models" />}>
      <div className="menu" role="group">
        <div className="menu-label">scope</div>
        <button type="button" className="menu-item" role="menuitem" tabIndex={-1}>
          <Icon name="layers" size={16} /><span>all models</span>
        </button>
        <button type="button" className="menu-item" role="menuitem" tabIndex={-1}>
          <Icon name="book" size={16} /><span>lessons only</span>
        </button>
        <button type="button" className="menu-item" role="menuitem" tabIndex={-1}>
          <Icon name="paper" size={16} /><span>papers only</span>
        </button>
      </div>
    </Popover>

    <button type="button" className="composer-send" aria-label="send request" onClick={submit}>
      <Icon name="send" size={15} />
    </button>
  </div>
</div>
  );
}
