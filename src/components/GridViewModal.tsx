import { LayoutGrid, X } from 'lucide-react';
import { SLIDES } from '../slides';
import { Modal } from './ui/Modal';

interface GridViewModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentSlide: number;
  onSelectSlide: (index: number) => void;
}

export function GridViewModal({
  isOpen,
  onClose,
  currentSlide,
  onSelectSlide,
}: GridViewModalProps) {
  return (
    <Modal isOpen={isOpen} onClose={onClose} labelledBy="grid-title" className="max-w-5xl">
      {/* Header */}
      <div className="flex items-center justify-between gap-4 border-b border-slate-800 bg-slate-900 p-4 text-white sm:p-5">
        <div className="flex items-center gap-2.5">
          <LayoutGrid className="h-5 w-5 text-amber-400" />
          <div>
            <h1 id="grid-title" className="text-base font-extrabold text-white sm:text-lg">
              Navegador de Diapositivas (Vista Cuadrícula)
            </h1>
            <p className="text-xs text-slate-400">
              Selecciona cualquier lámina para saltar directamente a ella
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar navegador de láminas"
          className="rounded-xl bg-white/10 p-1.5 text-white transition-colors hover:bg-white/20"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Grid of slides */}
      <div className="grid flex-1 grid-cols-2 gap-3 overflow-y-auto bg-slate-100 p-4 sm:grid-cols-3 sm:p-6 lg:grid-cols-4">
        {SLIDES.map((slide, idx) => {
          const isActive = idx === currentSlide;
          return (
            <button
              key={slide.id}
              type="button"
              onClick={() => {
                onSelectSlide(idx);
                onClose();
              }}
              aria-label={`Ir a la lámina ${idx + 1}: ${slide.title}`}
              aria-current={isActive ? 'true' : undefined}
              className={`flex flex-col justify-between rounded-xl border-2 p-3 text-left transition-all ${
                isActive
                  ? 'scale-[1.02] border-amber-400 bg-blue-900 text-white shadow-md ring-2 ring-amber-400/50'
                  : 'border-slate-200 bg-white text-slate-800 hover:border-blue-400 hover:shadow-xs'
              }`}
            >
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <span
                    className={`rounded-full px-2 py-0.5 text-3xs font-black ${
                      isActive ? 'bg-amber-400 text-slate-950' : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    #{slide.slideNumber}
                  </span>
                  <span
                    className={`max-w-[100px] truncate text-3xs font-semibold ${
                      isActive ? 'text-amber-200' : 'text-blue-600'
                    }`}
                  >
                    {slide.category}
                  </span>
                </div>

                <h2 className="line-clamp-2 text-xs font-extrabold leading-snug">{slide.title}</h2>
              </div>

              <div
                className={`mt-2 flex items-center justify-between border-t pt-1.5 text-3xs ${
                  isActive ? 'border-white/15 text-blue-200' : 'border-slate-100 text-slate-400'
                }`}
              >
                <span>{isActive ? '● En pantalla' : 'Clic para ver'}</span>
                <span>Diapo {idx + 1}</span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between border-t border-slate-200 bg-white p-3 text-xs text-slate-500">
        <span>Total: {SLIDES.length} diapositivas completas con notas del orador.</span>
        <button
          type="button"
          onClick={onClose}
          className="rounded-lg bg-slate-800 px-4 py-1.5 font-bold text-white transition-colors hover:bg-slate-700"
        >
          Cerrar
        </button>
      </div>
    </Modal>
  );
}
