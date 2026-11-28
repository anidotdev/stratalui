import { useRef, useState } from 'react';
import type { ReactNode } from 'react';
import './composer.css';
import '../status-badge/status-badge.css';
import { toast } from '../toast/toast.tsx';
import Icon from '../icon/icon.tsx';
import SelectChip from '../select-chip/select-chip.tsx';

export interface Props {

  /** Stable id used by dialog helpers. */
  id?: string;
  /** Placeholder text. */
  placeholder?: string;
  /**
   * Deprecated suggestions list. The composer ignores it.
   * @deprecated No longer used; kept so existing consumers still typecheck.
   */
  suggestions?: string[];
  /** Content rendered inside the component. */
  children?: ReactNode;
}

export default function Composer({ id = 'composer',
  placeholder = 'request a topic, a model, a paper...' }: Props) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [value, setValue] = useState('');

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
    <input
      ref={inputRef}
      id={id}
      className="composer-input"
      type="text"
      placeholder={placeholder}
      autoComplete="off"
      value={value}
      onChange={(event) => setValue(event.target.value)}
      onKeyDown={(event) => {
        if (event.key === 'Enter') {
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

    <SelectChip
      label="request type"
      menuLabel="request type"
      placeholderLabel="topic"
      icon="layers"
      options={[
        { value: 'model', label: 'model', icon: 'layers' },
        { value: 'lesson', label: 'lesson', icon: 'book' },
        { value: 'paper', label: 'paper', icon: 'paper' },
      ]}
    />

    <span className="composer-spacer"></span>

    <span className="composer-status">
      <span className="status-dot" aria-hidden="true"></span>
      <span>draft</span>
    </span>

    <SelectChip
      align="end"
      label="search scope"
      menuLabel="scope"
      placeholderLabel="all models"
      options={[
        { value: 'all', label: 'all models', icon: 'layers' },
        { value: 'lessons', label: 'lessons only', icon: 'book' },
        { value: 'papers', label: 'papers only', icon: 'paper' },
      ]}
    />

    <button type="button" className="composer-send" aria-label="send request" onClick={submit}>
      <Icon name="send" size={15} />
    </button>
  </div>
</div>
  );
}
