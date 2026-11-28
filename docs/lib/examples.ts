import type { ComponentType } from 'react';

const modules = import.meta.glob<{ default: ComponentType }>('../examples/*/*.tsx', { eager: true });
const sources = import.meta.glob<string>('../examples/*/*.tsx', {
  query: '?raw',
  import: 'default',
  eager: true,
});

function findPath(slug: string, collection: Record<string, unknown>) {
  return Object.keys(collection).find((path) => path.includes(`/examples/${slug}/`));
}

export function getExample(slug: string) {
  const path = findPath(slug, modules);
  const sourcePath = findPath(slug, sources);
  const Example = path ? modules[path].default : () => null;
  return {
    Example,
    source: sourcePath ? sources[sourcePath] : '',
    file: sourcePath ? sourcePath.replace(/^\.\.\//, '') : '',
  };
}
