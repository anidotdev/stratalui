import registryJson from '@anidotdev/stratalui/registry.json';
import packageJson from '@anidotdev/stratalui/package.json';
import propsJson from '../generated/props.json';

export interface RegistryItem {
  name: string;
  type: string;
  files: string[];
  registryDependencies: string[];
  framework: string;
}

export interface PropRow {
  name: string;
  type: string;
  required: boolean;
  description: string;
  default: string;
  deprecated: string;
}

export type Category = 'ui' | 'cards' | 'ascii' | 'terminal';

export interface ComponentInfo {
  slug: string;
  title: string;
  exportName: string;
  description: string;
  category: Category;
  categoryLabel: string;
  importPath: string;
  files: string[];
  dependencies: string[];
  props: PropRow[];
  href: string;
}

const registry = registryJson as { items: RegistryItem[] };
const props = propsJson as unknown as Record<string, PropRow[]>;

const descriptions: Record<string, string> = {
  accordion: 'Native details sections for short Q&A lists.',
  avatar: 'An image or initials at a fixed square size.',
  button: 'The main action control with variants, sizes and icon slots.',
  'button-group': 'Groups buttons into one attached or segmented control.',
  checkbox: 'A labelled native checkbox.',
  chip: 'A compact label, filter or link.',
  'command-palette': 'A search dialog that filters the items you provide.',
  composer: 'A request input shell with type and scope selectors.',
  container: 'Centres content at a fixed reading width.',
  'count-badge': 'A small numeric badge.',
  divider: 'A hairline rule with an optional label.',
  'dropdown-chip': 'A chip that opens a popover menu.',
  'form-field': 'Label, hint and error text around a form control.',
  icon: 'An inline SVG icon from the built-in set.',
  input: 'A styled native text input.',
  kbd: 'A keyboard key label.',
  'menu-item': 'One row in a menu or command palette.',
  modal: 'A native dialog with a title, body and optional footer.',
  popover: 'A positioned panel anchored to a trigger button.',
  section: 'A page section with the library spacing rhythm.',
  'select-chip': 'A chip that opens a list of options.',
  segmented: 'A radio group styled as a segmented control.',
  select: 'A styled native select with options.',
  skeleton: 'A placeholder shape while content loads.',
  'status-badge': 'A small status label with a dot.',
  switch: 'A labelled native switch.',
  tabs: 'A tab list with keyboard navigation and matched panels.',
  textarea: 'A styled native multiline input.',
  toast: 'Short feedback with automatic dismissal.',
  tooltip: 'A label shown beside a focused or hovered control.',
  spec: 'A spec block for short technical notes.',
  'card-stack': 'Stacks cards with even spacing.',
  'content-card': 'An article-style card for guides and links.',
  'feature-card': 'A card for a short feature pitch.',
  'highlight-card': 'A card that leads with a metric.',
  'pager-dots': 'A dot indicator for the current card.',
  'stat-card': 'A metric card with an ASCII sparkline.',
  'ascii-avatar-art': 'A deterministic avatar drawn in ASCII.',
  'ascii-bar-chart': 'A horizontal bar chart drawn with text.',
  'ascii-box': 'Content framed by an ASCII rule.',
  'ascii-corners': 'Corner marks for light framing.',
  'ascii-diagram': 'Prebuilt ASCII architecture diagrams.',
  'ascii-divider': 'A text rule with several patterns.',
  'ascii-field': 'A generated ASCII field texture.',
  'ascii-progress': 'A progress bar drawn with characters.',
  'ascii-rain': 'Falling character columns.',
  'ascii-sparkline': 'A compact trend drawn with block characters.',
  'ascii-spinner': 'A small animated ASCII spinner.',
  'ascii-table': 'A table with aligned ASCII styling.',
  'glitch-text': 'Text that scrambles on mount and on hover.',
  'command-list': 'A list of commands with hints and optional links.',
  'terminal-window': 'A terminal shell for command output.',
};

const categoryLabels: Record<Category, string> = {
  ui: 'UI',
  cards: 'Cards',
  ascii: 'ASCII',
  terminal: 'Terminal',
};

const toTitle = (slug: string) => slug.split('-').map((part) => part[0].toUpperCase() + part.slice(1)).join(' ');
const toExportName = (slug: string) => toTitle(slug).replace(/\s/g, '');

export const categories: Category[] = ['ui', 'cards', 'ascii', 'terminal'];

export const components: ComponentInfo[] = registry.items.map((item) => {
  const category = item.files[0].split('/')[1] as Category;
  return {
    slug: item.name,
    title: toTitle(item.name),
    exportName: toExportName(item.name),
    description: descriptions[item.name] ?? 'A stratalui component.',
    category,
    categoryLabel: categoryLabels[category],
    importPath: `@anidotdev/stratalui/components/${category}/${item.name}`,
    files: item.files,
    dependencies: item.registryDependencies ?? [],
    props: props[item.name] ?? [],
    href: `/components/${item.name}`,
  };
});

export const componentsByCategory = categories.map((category) => ({
  category,
  label: categoryLabels[category],
  items: components.filter((component) => component.category === category),
}));

export function getComponent(slug: string) {
  return components.find((component) => component.slug === slug);
}

export function getNeighbors(slug: string) {
  const index = components.findIndex((component) => component.slug === slug);
  return {
    previous: index > 0 ? components[index - 1] : undefined,
    next: index >= 0 && index < components.length - 1 ? components[index + 1] : undefined,
  };
}

export interface SearchItem {
  title: string;
  href: string;
  group: string;
  keywords: string[];
}

export const searchItems: SearchItem[] = [
  { title: 'Home', href: '/', group: 'pages', keywords: ['start', 'landing'] },
  { title: 'Introduction', href: '/docs/introduction', group: 'pages', keywords: ['guide', 'overview'] },
  { title: 'Installation', href: '/docs/installation', group: 'pages', keywords: ['setup', 'npm', 'tailwind'] },
  { title: 'Theming', href: '/docs/theming', group: 'pages', keywords: ['tokens', 'color', 'fonts'] },
  { title: 'Components', href: '/components', group: 'pages', keywords: ['registry', 'all'] },
  ...components.map((component) => ({
    title: component.title,
    href: component.href,
    group: `components / ${component.categoryLabel}`,
    keywords: [component.slug, component.category, component.description],
  })),
];

export const packageVersion = packageJson.version;
export const repositoryUrl = 'https://github.com/anidotdev/stratalui';
