import './pager-dots.css';

export interface Props {

  /** Badge value shown beside the label. */
  count: number;
  /** Id of the initially active item. */
  active?: number;
  /** Accessible label. */
  label?: string;
}

export default function PagerDots({ count, active = 0, label = 'card position' }: Props) {
  return (
    <><div className="pager-dots" role="group" aria-label={label}>
  {
    Array.from({ length: count }, (_, i) => (
      <button
        key={i}
        type="button"
        className="pager-dot"
        aria-label={`go to card ${i + 1}`}
        aria-current={i === active ? 'true' : undefined}
      />
    ))
  }
</div></>
  );
}
