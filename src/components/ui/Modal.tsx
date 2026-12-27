import { X } from 'lucide-react';
import { useEffect, useRef, type ReactNode } from 'react';

interface Props {
  title: string;
  description: string;
  onClose: () => void;
  children: ReactNode;
}

/** Native modal dialog: the browser provides the focus trap, Escape key and inert background. */
export function Modal({ title, description, onClose, children }: Props) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    const opener = document.activeElement as HTMLElement | null;
    dialog?.showModal();
    return () => {
      dialog?.close();
      opener?.focus({ preventScroll: true });
    };
  }, []);

  return (
    <dialog
      ref={ref}
      className="booking"
      aria-labelledby="modal-title"
      aria-describedby="modal-desc"
      onCancel={(e) => { e.preventDefault(); onClose(); }}
      onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div>
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-line bg-white px-5 py-4 sm:px-8">
          <div>
            <h2 id="modal-title" className="text-xl font-extrabold sm:text-2xl">{title}</h2>
            <p id="modal-desc" className="mt-1 text-sm text-slate-600">{description}</p>
          </div>
          <button type="button" onClick={onClose} aria-label="Close dialog" className="grid size-11 shrink-0 place-items-center rounded-full border border-line hover:bg-slate-100">
            <X aria-hidden className="size-5" />
          </button>
        </div>
        <div className="px-5 py-6 sm:px-8">{children}</div>
      </div>
    </dialog>
  );
}
