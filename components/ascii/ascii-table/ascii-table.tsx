import { cn } from '../../../lib/cn';

export interface Props {

  /** Table column headings. */
  headers: string[];
  /** Table data rows. */
  rows: Array<Array<string | number>>;
  /** Table caption. */
  caption: string;
  /** Column indices shown as numbers. */
  numeric?: number[];
  /** Column index shown in the accent color. */
  signal?: number;
  /** Extra CSS classes. */
  className?: string;
}

export default function AsciiTable({ headers, rows, caption, numeric = [], signal, className = '' }: Props) {
  return (
    <><div className={cn(['ascii-table-wrap', className])}>
  <table className="ascii-table">
    <caption className="sr-only">{caption}</caption>
    <thead>
      <tr>
        {
          headers.map((header, i) => (
            <th key={i} scope="col" className={numeric.includes(i) ? 'num' : undefined}>
              {header}
            </th>
          ))
        }
      </tr>
    </thead>
    <tbody>
      {
        rows.map((row) => (
          <tr key={row[0]}>
            {row.map((cell, i) => (
              <td key={i} className={cn([numeric.includes(i) && 'num', signal === i && 'signal'])}>{cell}</td>
            ))}
          </tr>
        ))
      }
    </tbody>
  </table>
</div></>
  );
}
