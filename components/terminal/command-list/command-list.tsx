import './command-list.css';

export interface Props {

  items: Array<{ command: string; description?: string; href?: string }>;
  label?: string;
}

export default function CommandList({ items, label = 'commands' }: Props) {
  return (
    <><nav className="command-list" aria-label={label}>
  {
    items.map((item) =>
      item.href ? (
        <a key={item.command} href={item.href} className="command-row">
          <span className="cmd">{item.command}</span>
          {item.description && <span className="desc">{item.description}</span>}
        </a>
      ) : (
        <button key={item.command} type="button" className="command-row">
          <span className="cmd">{item.command}</span>
          {item.description && <span className="desc">{item.description}</span>}
        </button>
      ),
    )
  }
</nav></>
  );
}
