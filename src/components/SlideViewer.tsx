import React from 'react';
import { SLIDES_DATA } from '../data/slidesData';
import { Slide1Cover, Slide2QueSon, Slide3MarcoLegal, Slide4Caracteristicas } from './slides/Slide1To4';
import { Slide5Estructura, Slide6Alcances, Slide7Fase1Diagnostico, Slide8Fase2Planificacion } from './slides/Slide5To8';
import { Slide9Fase3Ejecucion, Slide10Fase4Evaluacion, Slide11MomentosMetodologicos, Slide12AreasYEjemplos, Slide13Cierre } from './slides/Slide9To13';

interface SlideViewerProps {
  currentSlide: number;
  onNext: () => void;
  onOpenIdeas: () => void;
  onOpenGuide: () => void;
  onOpenQuiz: () => void;
  fontSizeLevel: number;
}

export const SlideViewer: React.FC<SlideViewerProps> = ({
  currentSlide,
  onNext,
  onOpenIdeas,
  onOpenGuide,
  onOpenQuiz,
  fontSizeLevel
}) => {
  const slide = SLIDES_DATA[currentSlide];

  // Font scale class based on user projector zoom preference (-1, 0, +1, +2)
  const fontScaleClass = 
    fontSizeLevel === -1 ? 'text-[92%]' :
    fontSizeLevel === 1 ? 'text-[105%]' :
    fontSizeLevel === 2 ? 'text-[112%]' : '';

  const renderSlideContent = () => {
    switch (currentSlide) {
      case 0:
        return <Slide1Cover onNext={onNext} onOpenIdeas={onOpenIdeas} onOpenGuide={onOpenGuide} />;
      case 1:
        return <Slide2QueSon />;
      case 2:
        return <Slide3MarcoLegal />;
      case 3:
        return <Slide4Caracteristicas />;
      case 4:
        return <Slide5Estructura onOpenGuide={onOpenGuide} />;
      case 5:
        return <Slide6Alcances />;
      case 6:
        return <Slide7Fase1Diagnostico />;
      case 7:
        return <Slide8Fase2Planificacion />;
      case 8:
        return <Slide9Fase3Ejecucion />;
      case 9:
        return <Slide10Fase4Evaluacion />;
      case 10:
        return <Slide11MomentosMetodologicos />;
      case 11:
        return <Slide12AreasYEjemplos onOpenIdeas={onOpenIdeas} />;
      case 12:
        return <Slide13Cierre onOpenQuiz={onOpenQuiz} onOpenGuide={onOpenGuide} />;
      default:
        return null;
    }
  };

  const isCoverOrClosing = currentSlide === 0 || currentSlide === 12;

  return (
    <main className={`flex-1 relative overflow-y-auto p-3 sm:p-5 md:p-6 lg:p-8 flex flex-col justify-center bg-slate-50/80 transition-all ${fontScaleClass}`}>
      <div className="w-full max-w-6xl mx-auto h-full flex flex-col justify-between">
        {/* Slide Header (for Slides 2 to 12) */}
        {!isCoverOrClosing && (
          <div className="flex-shrink-0 mb-3 sm:mb-4 pb-2.5 border-b-2 border-amber-400 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-blue-900 border-2 border-amber-400 text-amber-300 font-extrabold text-sm sm:text-base flex items-center justify-center shadow-md shrink-0">
                {slide.slideNumber}
              </div>
              <div>
                <span className="text-[10px] sm:text-[11px] font-extrabold uppercase tracking-widest text-rose-600 block">
                  {slide.category}
                </span>
                <h2 className="text-lg sm:text-xl md:text-2xl font-extrabold text-blue-950 leading-tight">
                  {slide.title}
                </h2>
              </div>
            </div>

            <div className="hidden sm:block text-right">
              <span className="text-[10px] text-slate-400 font-semibold block uppercase">
                Educación Media · MPPE
              </span>
              <span className="text-xs font-bold text-slate-700">
                Lámina {currentSlide + 1} de {SLIDES_DATA.length}
              </span>
            </div>
          </div>
        )}

        {/* Slide Body */}
        <div className="flex-1 min-h-0 flex flex-col justify-center">
          {renderSlideContent()}
        </div>
      </div>
    </main>
  );
};
