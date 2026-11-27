import { useEffect, useRef, type ReactNode } from 'react';
import { cn } from '../../utils/cn';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  /** Id of the visible heading that names the dialog. */
  labelledBy: string;
  /** Extra classes for the panel, typically a max-width. */
  className?: string;
  children: ReactNode;
}

/**
 * Thin wrapper over the native <dialog> element opened with showModal().
 * The browser supplies the focus trap, Escape handling, inert background and
 * focus return; no ARIA role, aria-modal, manual trap or Esc handler is added.
 */
export function Modal({ isOpen, onClose, labelledBy, className, children }: ModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  return (
    <dialog ref={dialogRef} className="deck-modal" aria-labelledby={labelledBy} onClose={onClose}>
      <div
        className={cn(
          'flex max-h-[90dvh] w-[calc(100vw-1.5rem)] flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl',
          className,
        )}
      >
        {children}
      </div>
    </dialog>
  );
}
