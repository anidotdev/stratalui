import { useMemo, useState } from 'react';
import type { MouseEvent } from 'react';
import { CommandPalette, MenuItem } from '@anidotdev/stratalui';
import { searchItems } from '../lib/registry';
import { navigate } from '../router';

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function SearchDialog({ open, onOpenChange }: Props) {
  const [query, setQuery] = useState('');
  const groups = useMemo(() => {
    const map = new Map<string, typeof searchItems>();
    for (const item of searchItems) {
      const list = map.get(item.group) ?? [];
      list.push(item);
      map.set(item.group, list);
    }
    return [...map.entries()];
  }, []);

  const handleClick = (event: MouseEvent<HTMLDivElement>) => {
    const link = (event.target as HTMLElement).closest<HTMLAnchorElement>('a[href]');
    if (!link || link.origin !== window.location.origin) return;
    event.preventDefault();
    onOpenChange(false);
    navigate(`${link.pathname}${link.search}${link.hash}`);
  };

  return (
    <div onClickCapture={handleClick}>
      <CommandPalette
        id="docs-search"
        open={open}
        onOpenChange={onOpenChange}
        query={query}
        onQueryChange={setQuery}
        placeholder="search pages and components..."
      >
        {groups.map(([group, items]) => (
          <div className="palette-group" key={group}>
            <div className="menu-label">{group}</div>
            {items.map((item) => (
              <MenuItem
                key={item.href}
                href={item.href}
                label={item.title}
                keywords={item.keywords}
              />
            ))}
          </div>
        ))}
      </CommandPalette>
    </div>
  );
}
