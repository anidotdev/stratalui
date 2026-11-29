import { useEffect, useState } from 'react';
import { Button, GlitchText, Icon, Kbd, Modal } from '@anidotdev/stratalui';
import Link from './components/Link';
import SearchDialog from './components/SearchDialog';
import Sidebar from './components/Sidebar';
import Toc from './components/Toc';
import type { HeadingItem } from './components/Toc';
import ComponentPage from './pages/ComponentPage';
import ComponentsOverview from './pages/ComponentsOverview';
import Home from './pages/Home';
import Installation from './pages/Installation';
import Introduction from './pages/Introduction';
import NotFound from './pages/NotFound';
import Theming from './pages/Theming';
import { getComponent, packageVersion, repositoryUrl } from './lib/registry';
import { useRoute } from './router';

const navLinks = [
  { title: 'Docs', href: '/docs/introduction' },
  { title: 'Components', href: '/components' },
  { title: 'Theming', href: '/docs/theming' },
];

function activeNav(path: string) {
  if (path === '/docs/theming') return '/docs/theming';
  if (path.startsWith('/docs/')) return '/docs/introduction';
  if (path === '/components' || path.startsWith('/components/')) return '/components';
  return '';
}

function Page({ path }: { path: string }) {
  if (path === '/') return <Home />;
  if (path === '/docs/introduction') return <Introduction />;
  if (path === '/docs/installation') return <Installation />;
  if (path === '/docs/theming') return <Theming />;
  if (path === '/components') return <ComponentsOverview />;
  if (path.startsWith('/components/')) {
    const component = getComponent(path.slice('/components/'.length));
    return component ? <ComponentPage key={component.slug} component={component} /> : <NotFound />;
  }
  return <NotFound />;
}

export default function App() {
  const route = useRoute();
  const [searchOpen, setSearchOpen] = useState(false);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [headings, setHeadings] = useState<HeadingItem[]>([]);
  const [activeId, setActiveId] = useState('');

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    if (!route.hash) window.scrollTo({ top: 0 });
  }, [route.path, route.hash]);

  useEffect(() => {
    const main = document.getElementById('main');
    if (!main) return;
    const update = () => {
      const nodes = Array.from(main.querySelectorAll<HTMLElement>('h2[id], h3[id]'));
      setHeadings(nodes.map((node) => ({
        id: node.id,
        text: node.textContent?.replace(/#$/, '').trim() ?? node.id,
        depth: node.tagName === 'H2' ? 2 : 3,
      })));
      let current = nodes[0]?.id ?? '';
      for (const node of nodes) {
        if (node.getBoundingClientRect().top <= 112) current = node.id;
      }
      setActiveId(current);
    };
    const frame = requestAnimationFrame(update);
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [route.path, route.hash]);

  useEffect(() => {
    const title = route.path === '/' ? 'stratalui docs' : `${route.path.split('/').pop()} · stratalui`;
    document.title = title.replace(/-/g, ' ');
  }, [route.path]);

  return (
    <div className="docs-app">
      <header className="docs-topbar">
        <Button
          className="docs-menu-button"
          icon="menu"
          iconOnly
          ariaLabel="Open navigation"
          onClick={() => setSheetOpen(true)}
        />
        <Link to="/" className="docs-brand" aria-label="stratalui docs home">
          <GlitchText text="stratalui" />
        </Link>
        <nav className="docs-topnav" aria-label="Primary">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              to={link.href}
              className="docs-navlink"
              aria-current={link.href === activeNav(route.path) ? 'page' : undefined}
            >
              {link.title}
            </Link>
          ))}
        </nav>
        <div className="docs-top-actions">
          <button type="button" className="docs-search-trigger" onClick={() => setSearchOpen(true)}>
            <Icon name="search" size={15} />
            <span>search docs</span>
            <Kbd>⌘K</Kbd>
          </button>
          <Button
            variant="ghost"
            size="sm"
            icon="github"
            iconOnly
            ariaLabel="GitHub repository"
            href={repositoryUrl}
            target="_blank"
            rel="noreferrer"
          />
          <span className="docs-version">v{packageVersion}</span>
        </div>
      </header>

      <div className="docs-shell">
        <aside className="docs-sidebar" aria-label="Sidebar">
          <Sidebar currentPath={route.path} />
        </aside>
        <main className="docs-main" id="main" tabIndex={-1}>
          <Page path={route.path} />
        </main>
        <Toc headings={headings} activeId={activeId} />
      </div>

      <SearchDialog open={searchOpen} onOpenChange={setSearchOpen} />
      <Modal
        id="docs-nav-sheet"
        className="docs-sheet"
        title="navigation"
        note="Pages and components"
        open={sheetOpen}
        onOpenChange={setSheetOpen}
      >
        <Sidebar currentPath={route.path} onNavigate={() => setSheetOpen(false)} />
      </Modal>
    </div>
  );
}
