import { Fragment } from 'react';
import { cn } from '../../../lib/cn';
import './segmented.css';

export interface Props {

  name: string;
  label?: string;
  options: Array<{ value: string; label: string }>;
  value?: string;
  className?: string;
}

export default function Segmented({ name, label, options, value, className = '' }: Props) {
const uid = Math.random().toString(36).slice(2, 8);
const current = value ?? options[0]?.value;
  return (
    <><div className={cn(['segmented', className])} role="radiogroup" aria-label={label}>
  {
    options.map((option, index) => (
      <Fragment key={index}>
        <input
          type="radio"
          id={`seg-${uid}-${index}`}
          name={`${name}-${uid}`}
          value={option.value}
          checked={option.value === current}
        />
        <label htmlFor={`seg-${uid}-${index}`}>{option.label}</label>
      </Fragment>
    ))
  }
</div></>
  );
}
