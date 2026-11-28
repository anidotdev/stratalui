import type { ReactNode } from 'react';

interface Props {
  id: string;
  children: string;
  level?: 2 | 3;
  suffix?: ReactNode;
}

export default function Heading({ id, children, level = 2, suffix }: Props) {
  const Tag = level === 2 ? 'h2' : 'h3';
  return (
    <Tag id={id} className="docs-heading">
      <span>{children}</span>
      {suffix}
      <a className="docs-heading-anchor" href={`#${id}`} aria-label={`Link to ${children}`}>#</a>
    </Tag>
  );
}
