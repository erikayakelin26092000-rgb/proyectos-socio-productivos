import { ChevronLeft, ChevronRight, Keyboard, MessageSquareText, ZoomIn, ZoomOut } from 'lucide-react';
import { fontPercentFor } from '../utils/deck';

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

export function Controls({
  currentSlide,
  totalSlides,
  onPrev,
  onNext,
  onJumpToSlide,
  isNotesOpen,
  onToggleNotes,
  fontSizeLevel,
  onIncreaseFontSize,
  onDecreaseFontSize,
}: ControlsProps) {
  return (
    <div className="relative z-20 flex flex-shrink-0 select-none items-center justify-between gap-3 border-t border-slate-800 bg-slate-900 px-3 py-2.5 text-white shadow-lg sm:px-6">
      {/* Left: previous / next */}
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={onPrev}
          disabled={currentSlide === 0}
          aria-label="Lámina anterior"
          className="flex items-center gap-1 rounded-lg border border-slate-700 bg-slate-800 px-3 py-1.5 text-xs font-semibold text-white transition-all hover:bg-slate-700 active:scale-95 disabled:opacity-40 disabled:hover:bg-slate-800 sm:text-sm"
          title="Diapositiva anterior (Flecha Izquierda)"
        >
          <ChevronLeft className="h-4 w-4" />
          <span className="hidden sm:inline">Anterior</span>
        </button>

        <button
          type="button"
          onClick={onNext}
          disabled={currentSlide === totalSlides - 1}
          aria-label="Lámina siguiente"
          className="flex items-center gap-1 rounded-lg bg-gradient-to-r from-amber-400 to-yellow-500 px-3.5 py-1.5 text-xs font-bold text-slate-950 shadow-sm transition-all hover:brightness-110 active:scale-95 disabled:opacity-40 disabled:hover:brightness-100 sm:text-sm"
          title="Siguiente diapositiva (Flecha Derecha o Espacio)"
        >
          <span className="hidden sm:inline">Siguiente</span>
          <ChevronRight className="h-4 w-4" />
        </button>

        <div className="ml-2 flex items-center gap-1 font-mono text-xs text-slate-400">
          <span className="text-sm font-bold text-amber-400">{currentSlide + 1}</span>
          <span>/</span>
          <span>{totalSlides}</span>
        </div>
      </div>

      {/* Center: slide dots */}
      <div className="hidden max-w-[400px] items-center gap-1 overflow-x-auto rounded-full border border-slate-800 bg-slate-950/50 px-1 py-0.5 md:flex">
        {Array.from({ length: totalSlides }).map((_, index) => {
          const isActive = index === currentSlide;
          return (
            <button
              key={index}
              type="button"
              onClick={() => onJumpToSlide(index)}
              aria-label={`Ir a la lámina ${index + 1}`}
              aria-current={isActive ? 'true' : undefined}
              className="group flex h-6 w-6 items-center justify-center rounded-full"
              title={`Ir a Diapositiva ${index + 1}`}
            >
              <span
                className={`block rounded-full transition-all ${
                  isActive
                    ? 'h-2 w-6 bg-amber-400 shadow-[0_0_8px_rgba(255,204,0,0.8)]'
                    : 'h-2 w-2 bg-slate-600 group-hover:bg-slate-400'
                }`}
              />
            </button>
          );
        })}
      </div>

      {/* Right: notes & projector text size */}
      <div className="flex items-center gap-2">
        <div className="hidden items-center gap-1 rounded-md border border-slate-700 bg-slate-800/80 px-2.5 py-1 text-2xs text-slate-400 xl:flex">
          <Keyboard className="h-3.5 w-3.5 text-slate-500" />
          <span>Usa flechas</span>
          <kbd className="rounded bg-slate-900 px-1 py-0.5 text-3xs text-amber-300">←</kbd>
          <kbd className="rounded bg-slate-900 px-1 py-0.5 text-3xs text-amber-300">→</kbd>
        </div>

        <div className="flex items-center overflow-hidden rounded-lg border border-slate-700 bg-slate-800">
          <button
            type="button"
            onClick={onDecreaseFontSize}
            disabled={fontSizeLevel <= -1}
            aria-label="Reducir tamaño de texto"
            className="p-1.5 text-slate-300 transition-colors hover:bg-slate-700 hover:text-white disabled:opacity-40"
            title="Reducir tamaño de texto"
          >
            <ZoomOut className="h-3.5 w-3.5" />
          </button>
          <span className="px-1.5 text-3xs font-bold text-slate-400">A</span>
          <button
            type="button"
            onClick={onIncreaseFontSize}
            disabled={fontSizeLevel >= 2}
            aria-label="Aumentar tamaño de texto"
            className="p-1.5 text-slate-300 transition-colors hover:bg-slate-700 hover:text-white disabled:opacity-40"
            title="Aumentar tamaño de texto (Modo Proyector)"
          >
            <ZoomIn className="h-3.5 w-3.5" />
          </button>
          <span className="sr-only" aria-live="polite">
            Tamaño del texto: {fontPercentFor(fontSizeLevel)}%
          </span>
        </div>

        <button
          type="button"
          onClick={onToggleNotes}
          aria-pressed={isNotesOpen}
          aria-controls="speaker-notes"
          className={`flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition-all ${
            isNotesOpen
              ? 'border-amber-400/40 bg-amber-400/20 text-amber-300 shadow-xs'
              : 'border-slate-700 bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white'
          }`}
          title="Alternar notas del orador (Tecla N)"
        >
          <MessageSquareText className="h-4 w-4 text-amber-400" />
          <span className="hidden sm:inline">Notas</span>
        </button>
      </div>
    </div>
  );
}
