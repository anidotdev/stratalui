import './pager-dots.css';

export interface Props {

  count: number;
  active?: number;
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
