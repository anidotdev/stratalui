import { useEffect, useId, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { cn } from '../../../lib/cn';
import './tabs.css';

export interface Props {

  /** Tab ids and labels. */
  tabs: Array<{ id: string; label: string }>;
  /** Id of the initially active item. */
  active?: string;
  /** Accessible label. */
  label?: string;
  /** Extra CSS classes. */
  className?: string;
  /** Content rendered inside the component. */
  children?: ReactNode;
}

export default function Tabs({ tabs, active, label = 'sections', className = '', children }: Props) {
  const uid = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(active ?? tabs[0]?.id);

  const panels = () => Array.from(rootRef.current?.querySelectorAll<HTMLElement>(':scope > [role="tabpanel"]') ?? []);

  const activate = (index: number, focus = false) => {
    const key = tabs[index].id;
    setCurrent(key);
    panels().forEach((panel, i) => { panel.hidden = (panel.dataset.tabPanel ?? tabs[i]?.id) !== key; });
    if (focus) rootRef.current?.querySelectorAll<HTMLButtonElement>(':scope > .tabs-list [role="tab"]')[index]?.focus();
  };

  useEffect(() => {
    const buttons = Array.from(rootRef.current?.querySelectorAll<HTMLButtonElement>(':scope > .tabs-list [role="tab"]') ?? []);
    const list = panels();
    buttons.forEach((button, i) => {
      const tab = tabs[i];
      const panel = list.find((p) => p.dataset.tabPanel === tab.id) ?? list[i];
      if (!panel) return;
      panel.id = button.getAttribute('aria-controls') || `${uid}-panel-${i}`;
      button.setAttribute('aria-controls', panel.id);
      panel.setAttribute('aria-labelledby', button.id);
      panel.hidden = tab.id !== current;
    });
  }, [current, tabs, uid]);

  return (
    <div ref={rootRef} className={cn(['tabs', className])}>
  <div className="tabs-list" role="tablist" aria-label={label}>
    {
      tabs.map((tab) => (
        <button
          key={tab.id}
          type="button"
          className="tab"
          role="tab"
          id={`tab-${uid}-${tab.id}`}
          aria-selected={tab.id === current ? 'true' : 'false'}
          tabIndex={tab.id === current ? 0 : -1}
          onClick={() => activate(tabs.indexOf(tab))}
          onKeyDown={(event) => {
            const last = tabs.length - 1;
            const i = tabs.indexOf(tab);
            if (event.key === 'ArrowRight') {
              event.preventDefault();
              activate(i === last ? 0 : i + 1, true);
            } else if (event.key === 'ArrowLeft') {
              event.preventDefault();
              activate(i === 0 ? last : i - 1, true);
            } else if (event.key === 'Home') {
              event.preventDefault();
              activate(0, true);
            } else if (event.key === 'End') {
              event.preventDefault();
              activate(last, true);
            }
          }}
        >
          {tab.label}
        </button>
      ))
    }
  </div>
  {children}
</div>
  );
}
