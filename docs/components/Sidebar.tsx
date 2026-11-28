import Link from './Link';
import { componentsByCategory } from '../lib/registry';

interface Props {
  currentPath: string;
  onNavigate?: () => void;
}

const overview = [
  { title: 'Home', href: '/' },
  { title: 'Introduction', href: '/docs/introduction' },
  { title: 'Installation', href: '/docs/installation' },
  { title: 'Theming', href: '/docs/theming' },
  { title: 'Components', href: '/components' },
];

export default function Sidebar({ currentPath, onNavigate }: Props) {
  const link = ({ title, href }: { title: string; href: string }) => (
    <Link
      key={href}
      to={href}
      className="docs-sidebar-link"
      aria-current={href === currentPath ? 'page' : undefined}
      onClick={onNavigate}
    >
      {title}
    </Link>
  );

  return (
    <nav aria-label="Documentation">
      <p className="docs-sidebar-label">overview</p>
      <div className="docs-sheet-nav">{overview.map(link)}</div>
      {componentsByCategory.map((group) => (
        <div key={group.category}>
          <p className="docs-sidebar-label">
            {group.label}
            <span className="docs-sidebar-count">{group.items.length}</span>
          </p>
          <div className="docs-sheet-nav">
            {group.items.map((item) => link({ title: item.title, href: item.href }))}
          </div>
        </div>
      ))}
    </nav>
  );
}
