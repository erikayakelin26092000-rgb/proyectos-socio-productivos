import type { CSSProperties } from 'react';
import { SLIDES } from '../slides';
import { fontScaleFor } from '../utils/deck';

interface SlideViewerProps {
  currentSlide: number;
  fontSizeLevel: number;
  onNext: () => void;
  onOpenIdeas: () => void;
  onOpenGuide: () => void;
  onOpenQuiz: () => void;
}

export function SlideViewer({
  currentSlide,
  fontSizeLevel,
  onNext,
  onOpenIdeas,
  onOpenGuide,
  onOpenQuiz,
}: SlideViewerProps) {
  const slide = SLIDES[currentSlide];
  const Slide = slide.component;
  const isContentSlide = slide.variant === 'content';

  return (
    <main
      className="deck-stage relative flex flex-1 flex-col overflow-y-auto bg-slate-50/80 p-3 transition-all sm:p-5 md:p-6 lg:p-8"
      style={{ '--deck-scale': fontScaleFor(fontSizeLevel) } as CSSProperties}
    >
      <div className="mx-auto flex min-h-full w-full max-w-6xl flex-col justify-between">
        {/* Slide header (content slides only) */}
        {isContentSlide && (
          <div className="mb-3 flex flex-shrink-0 items-center justify-between gap-3 border-b-2 border-amber-400 pb-2.5 sm:mb-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-amber-400 bg-blue-900 text-sm font-extrabold text-amber-300 shadow-md sm:h-11 sm:w-11 sm:text-base">
                {slide.slideNumber}
              </div>
              <div>
                <span className="block text-3xs font-extrabold uppercase tracking-widest text-rose-600 sm:text-2xs">
                  {slide.category}
                </span>
                <h2 className="text-lg font-extrabold leading-tight text-blue-950 sm:text-xl md:text-2xl">
                  {slide.title}
                </h2>
              </div>
            </div>

            <div className="hidden text-right sm:block">
              <span className="block text-3xs font-semibold uppercase text-slate-400">
                Educación Media · MPPE
              </span>
              <span className="text-xs font-bold text-slate-700">
                Lámina {currentSlide + 1} de {SLIDES.length}
              </span>
            </div>
          </div>
        )}

        {/* Slide body */}
        <div className="flex flex-1 flex-col">
          <Slide
            onNext={onNext}
            onOpenIdeas={onOpenIdeas}
            onOpenGuide={onOpenGuide}
            onOpenQuiz={onOpenQuiz}
          />
        </div>
      </div>
    </main>
  );
}
