import React from 'react';
import { X, LayoutGrid } from 'lucide-react';
import { SLIDES_DATA } from '../data/slidesData';

interface GridViewModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentSlide: number;
  onSelectSlide: (index: number) => void;
}

export const GridViewModal: React.FC<GridViewModalProps> = ({
  isOpen,
  onClose,
  currentSlide,
  onSelectSlide
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-y-auto animate-fadeIn">
      <div className="bg-white rounded-2xl max-w-5xl w-full max-h-[90vh] flex flex-col shadow-2xl border border-slate-200 overflow-hidden">
        {/* Header */}
        <div className="bg-slate-900 text-white p-4 sm:p-5 flex items-center justify-between gap-4 border-b border-slate-800">
          <div className="flex items-center gap-2.5">
            <LayoutGrid className="w-5 h-5 text-amber-400" />
            <div>
              <h3 className="text-base sm:text-lg font-extrabold text-white">
                Navegador de Diapositivas (Vista Cuadrícula)
              </h3>
              <p className="text-xs text-slate-400">
                Selecciona cualquier lámina para saltar directamente a ella
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Grid of 13 Slides */}
        <div className="p-4 sm:p-6 overflow-y-auto grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 bg-slate-100 flex-1">
          {SLIDES_DATA.map((slide, idx) => {
            const isActive = idx === currentSlide;
            return (
              <div
                key={slide.id}
                onClick={() => {
                  onSelectSlide(idx);
                  onClose();
                }}
                className={`p-3 rounded-xl border-2 transition-all cursor-pointer flex flex-col justify-between group ${
                  isActive
                    ? 'bg-blue-900 text-white border-amber-400 shadow-md ring-2 ring-amber-400/50 scale-[1.02]'
                    : 'bg-white border-slate-200 text-slate-800 hover:border-blue-400 hover:shadow-xs'
                }`}
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className={`text-[10px] font-black px-2 py-0.5 rounded-full ${
                      isActive ? 'bg-amber-400 text-slate-950' : 'bg-slate-100 text-slate-600'
                    }`}>
                      #{slide.slideNumber}
                    </span>
                    <span className={`text-[10px] font-semibold truncate max-w-[100px] ${
                      isActive ? 'text-amber-200' : 'text-blue-600'
                    }`}>
                      {slide.category}
                    </span>
                  </div>

                  <h4 className="font-extrabold text-xs line-clamp-2 leading-snug group-hover:text-blue-600 transition-colors">
                    {slide.title}
                  </h4>
                </div>

                <div className={`mt-2 pt-1.5 border-t text-[10px] flex items-center justify-between ${
                  isActive ? 'border-white/15 text-blue-200' : 'border-slate-100 text-slate-400'
                }`}>
                  <span>{isActive ? '● En pantalla' : 'Clic para ver'}</span>
                  <span>Diapo {idx + 1}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div className="p-3 bg-white border-t border-slate-200 flex items-center justify-between text-xs text-slate-500">
          <span>Total: 13 diapositivas completas con notas del orador.</span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-lg bg-slate-800 text-white font-bold hover:bg-slate-700 transition-colors"
          >
            Cerrar
          </button>
        </div>
      </div>
    </div>
  );
};
