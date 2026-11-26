import type { ReactNode } from 'react';
import { X } from 'lucide-react';

type ModalProps = {
  open: boolean;
  onClose: () => void;
  title: ReactNode;
  subtitle?: string;
  children: ReactNode;
};

export function Modal({ open, onClose, title, subtitle, children }: ModalProps) {
  if (!open) return null;
  return (
    <div
      className="fixed inset-0 z-[70] flex items-start justify-center overflow-y-auto bg-forest-950/80 backdrop-blur-sm px-4 py-8 sm:py-12"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl rounded-2xl card-surface shadow-2xl shadow-black/50 my-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 rounded-t-2xl border-b border-line bg-forest-800/95 backdrop-blur px-6 sm:px-8 py-5">
          <div>
            <h3 className="text-xl sm:text-2xl font-bold text-ink leading-snug">{title}</h3>
            {subtitle && <p className="mt-1 font-mono text-xs uppercase tracking-widest text-emerald2-400">{subtitle}</p>}
          </div>
          <button
            onClick={onClose}
            aria-label="Close case study"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-line text-ink-soft
              transition-colors hover:bg-forest-600 hover:text-ink focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald2-500"
          >
            <X size={18} />
          </button>
        </div>
        <div className="px-6 sm:px-8 py-6 sm:py-8">{children}</div>
      </div>
    </div>
  );
}
