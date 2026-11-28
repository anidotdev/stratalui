import type { ReactNode } from 'react';
import { cn } from '../../../lib/cn';
import { useDialog } from '../../../hooks/use-dialog';
import './modal.css';
import Icon from '../icon/icon.tsx';

export interface Props {

  id: string;
  title: string;
  note?: string;
  className?: string;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  children?: ReactNode;
  footer?: ReactNode;
}

export default function Modal({ id, title, note, className = '', open, onOpenChange, children, footer }: Props) {
  const { ref, close } = useDialog(id, open, onOpenChange);
  return (
    <dialog ref={ref} id={id} className={cn(['modal', className])} aria-labelledby={`${id}-title`}>
  <div className="modal-head">
    <div>
      <h2 className="modal-title" id={`${id}-title`}>{title}</h2>
      {note && <p className="modal-note">{note}</p>}
    </div>
    <button type="button" className="modal-close" aria-label="close dialog" onClick={close}>
      <Icon name="close" size={16} />
    </button>
  </div>
  <div className="modal-body">
    {children}
  </div>
  <div className="modal-foot" onClick={(event) => {
    if ((event.target as HTMLElement).closest('button')) close();
  }}>
    {footer ?? <button type="button" className="btn btn-secondary" onClick={close}>close</button>}
  </div>
</dialog>
  );
}
