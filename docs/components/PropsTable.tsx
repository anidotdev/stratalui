import type { PropRow } from '../lib/registry';

interface Props {
  rows: PropRow[];
}

export default function PropsTable({ rows }: Props) {
  if (!rows.length) return <p className="docs-empty">This component takes no named props.</p>;
  return (
    <div className="docs-table-scroll">
      <table className="docs-table">
        <thead>
          <tr>
            <th scope="col">Prop</th>
            <th scope="col">Type</th>
            <th scope="col">Default</th>
            <th scope="col">Description</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.name}>
              <td><code>{row.name}{row.required ? ' *' : ''}</code></td>
              <td><code>{row.type}</code></td>
              <td>{row.default ? <code>{row.default}</code> : <span className="docs-dash">—</span>}</td>
              <td>
                {row.deprecated && <span className="docs-deprecated">deprecated: {row.deprecated}</span>}
                {row.description}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
