import { cn } from '../../../lib/cn';
import './accordion.css';

export interface Props {

  /** Content items rendered by the component. */
  items: Array<{ question: string; answer: string }>;
  /** Name that groups related details panels. */
  name?: string;
  /** Index of the open item, or -1 for none. */
  open?: number;
  /** Extra CSS classes. */
  className?: string;
}

export default function Accordion({ items, name, open = -1, className = '' }: Props) {
  return (
    <><div className={cn(['accordion', className])}>
  {
    items.map((item, index) => (
      <details key={index} className="acc" name={name} open={index === open}>
        <summary>
          <span>{item.question}</span>
          <span className="acc-icon" aria-hidden="true" />
        </summary>
        <div className="acc-body">{item.answer}</div>
      </details>
    ))
  }
</div></>
  );
}
