import React from 'react';
import { 
  ChevronLeft, ChevronRight, MessageSquareText, 
  ZoomIn, ZoomOut, Keyboard
} from 'lucide-react';

interface ControlsProps {
  currentSlide: number;
  totalSlides: number;
  onPrev: () => void;
  onNext: () => void;
  onJumpToSlide: (index: number) => void;
  isNotesOpen: boolean;
  onToggleNotes: () => void;
  fontSizeLevel: number;
  onIncreaseFontSize: () => void;
  onDecreaseFontSize: () => void;
}

export const Controls: React.FC<ControlsProps> = ({
  currentSlide,
  totalSlides,
  onPrev,
  onNext,
  onJumpToSlide,
  isNotesOpen,
  onToggleNotes,
  fontSizeLevel,
  onIncreaseFontSize,
  onDecreaseFontSize
}) => {
  return (
    <div className="relative flex-shrink-0 z-20 bg-slate-900 border-t border-slate-800 text-white px-3 sm:px-6 py-2.5 flex items-center justify-between gap-3 shadow-lg select-none">
      {/* Left: Previous / Next Nav Buttons */}
      <div className="flex items-center gap-2">
        <button
          onClick={onPrev}
          disabled={currentSlide === 0}
          className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 disabled:opacity-40 disabled:hover:bg-slate-800 text-white text-xs sm:text-sm font-semibold flex items-center gap-1 transition-all border border-slate-700 active:scale-95"
          title="Diapositiva anterior (Flecha Izquierda)"
        >
          <ChevronLeft className="w-4 h-4" />
          <span className="hidden sm:inline">Anterior</span>
        </button>

        <button
          onClick={onNext}
          disabled={currentSlide === totalSlides - 1}
          className="px-3.5 py-1.5 rounded-lg bg-gradient-to-r from-amber-400 to-yellow-500 hover:brightness-110 disabled:opacity-40 disabled:hover:brightness-100 text-slate-950 text-xs sm:text-sm font-bold flex items-center gap-1 transition-all shadow-sm active:scale-95"
          title="Siguiente diapositiva (Flecha Derecha o Espacio)"
        >
          <span className="hidden sm:inline">Siguiente</span>
          <ChevronRight className="w-4 h-4" />
        </button>

        {/* Counter */}
        <div className="flex items-center gap-1 text-xs text-slate-400 font-mono ml-2">
          <span className="text-amber-400 font-bold text-sm">{currentSlide + 1}</span>
          <span>/</span>
          <span>{totalSlides}</span>
        </div>
      </div>

      {/* Center: Slide Dots (hidden on tiny screens) */}
      <div className="hidden md:flex items-center gap-1.5 overflow-x-auto max-w-[400px] px-2 py-1 bg-slate-950/50 rounded-full border border-slate-800">
        {Array.from({ length: totalSlides }).map((_, idx) => (
          <button
            key={idx}
            onClick={() => onJumpToSlide(idx)}
            className={`transition-all rounded-full ${
              idx === currentSlide
                ? 'w-6 h-2 bg-amber-400 shadow-[0_0_8px_rgba(255,204,0,0.8)]'
                : 'w-2 h-2 bg-slate-600 hover:bg-slate-400'
            }`}
            title={`Ir a Diapositiva ${idx + 1}`}
          />
        ))}
      </div>

      {/* Right: Speaker Notes Toggle & Projector Zoom */}
      <div className="flex items-center gap-2">
        {/* Keyboard shortcut hint badge */}
        <div className="hidden xl:flex items-center gap-1 text-[11px] text-slate-400 bg-slate-800/80 px-2.5 py-1 rounded-md border border-slate-700">
          <Keyboard className="w-3.5 h-3.5 text-slate-500" />
          <span>Usa flechas</span>
          <kbd className="bg-slate-900 px-1 py-0.5 rounded text-[10px] text-amber-300">←</kbd>
          <kbd className="bg-slate-900 px-1 py-0.5 rounded text-[10px] text-amber-300">→</kbd>
        </div>

        {/* Projector Text Size Adjusters */}
        <div className="flex items-center bg-slate-800 rounded-lg border border-slate-700 overflow-hidden">
          <button
            onClick={onDecreaseFontSize}
            disabled={fontSizeLevel <= -1}
            className="p-1.5 text-slate-300 hover:text-white disabled:opacity-40 hover:bg-slate-700 transition-colors"
            title="Reducir tamaño de texto"
          >
            <ZoomOut className="w-3.5 h-3.5" />
          </button>
          <span className="text-[10px] px-1.5 font-bold text-slate-400">A</span>
          <button
            onClick={onIncreaseFontSize}
            disabled={fontSizeLevel >= 2}
            className="p-1.5 text-slate-300 hover:text-white disabled:opacity-40 hover:bg-slate-700 transition-colors"
            title="Aumentar tamaño de texto (Modo Proyector)"
          >
            <ZoomIn className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Speaker Notes Toggle Button */}
        <button
          onClick={onToggleNotes}
          className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all border ${
            isNotesOpen
              ? 'bg-amber-400/20 text-amber-300 border-amber-400/40 shadow-xs'
              : 'bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border-slate-700'
          }`}
          title="Alternar notas del orador (Tecla N)"
        >
          <MessageSquareText className="w-4 h-4 text-amber-400" />
          <span className="hidden sm:inline">Notas</span>
        </button>
      </div>
    </div>
  );
};
