export interface HeadingItem {
  id: string;
  text: string;
  depth: number;
}

interface Props {
  headings: HeadingItem[];
  activeId: string;
}

export default function Toc({ headings, activeId }: Props) {
  if (!headings.length) return null;
  return (
    <aside className="docs-toc" aria-label="On this page">
      <p className="docs-toc-title">on this page</p>
      <nav>
        {headings.map((heading) => (
          <a
            key={heading.id}
            className="docs-toc-link"
            href={`#${heading.id}`}
            data-depth={heading.depth}
            aria-current={heading.id === activeId ? 'true' : undefined}
          >
            {heading.text}
          </a>
        ))}
      </nav>
    </aside>
  );
}
