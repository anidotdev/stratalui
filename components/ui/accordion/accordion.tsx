import { cn } from '../../../lib/cn';
import './accordion.css';

export interface Props {

  /** Content items rendered by the component. */
  items: Array<{ question: string; answer: string }>;
  /** Form field name. */
  name?: string;
  /** Controls whether the component is open. */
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
