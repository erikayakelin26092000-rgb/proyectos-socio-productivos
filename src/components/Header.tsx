import React, { useState, useEffect } from 'react';
import { 
  Sparkles, HelpCircle, FileText, Grid, 
  Maximize2, Minimize2, Volume2, VolumeX,
  Clock, RotateCcw
} from 'lucide-react';

interface HeaderProps {
  currentSlide: number;
  totalSlides: number;
  onOpenIdeas: () => void;
  onOpenQuiz: () => void;
  onOpenGuide: () => void;
  onToggleGrid: () => void;
  isGridOpen: boolean;
  soundEnabled: boolean;
  onToggleSound: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentSlide,
  totalSlides,
  onOpenIdeas,
  onOpenQuiz,
  onOpenGuide,
  onToggleGrid,
  soundEnabled,
  onToggleSound
}) => {
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const [isTimerRunning, setIsTimerRunning] = useState(true);

  // Timer counter
  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    if (isTimerRunning) {
      interval = setInterval(() => {
        setSeconds((prev) => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isTimerRunning]);

  const formatTime = (totalSec: number) => {
    const mins = Math.floor(totalSec / 60);
    const secs = totalSec % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const resetTimer = (e: React.MouseEvent) => {
    e.stopPropagation();
    setSeconds(0);
  };

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
      setIsFullscreen(true);
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen().catch(() => {});
        setIsFullscreen(false);
      }
    }
  };

  useEffect(() => {
    const handleFsChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener('fullscreenchange', handleFsChange);
    return () => document.removeEventListener('fullscreenchange', handleFsChange);
  }, []);

  return (
    <header className="relative flex-shrink-0 z-30 select-none shadow-md">
      {/* Animated Venezuelan Tricolor Top Line */}
      <div className="h-1.5 w-full bg-gradient-to-r from-yellow-400 via-blue-700 to-red-600 flex">
        <div className="h-full w-1/3 bg-[#FFCC00] shadow-[0_0_12px_rgba(255,204,0,0.8)]" />
        <div className="h-full w-1/3 bg-[#00247D]" />
        <div className="h-full w-1/3 bg-[#CF142B]" />
      </div>

      {/* Main Header Bar */}
      <div className="bg-slate-900 border-b border-slate-800 text-white px-3 sm:px-6 py-2.5 flex items-center justify-between gap-3">
        {/* Left: Project & Country Branding */}
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-700 to-indigo-900 flex items-center justify-center border border-amber-400/40 text-amber-300 font-black text-xs shadow-inner">
            PSP
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-extrabold text-xs sm:text-sm tracking-wide text-white uppercase">
                Proyectos Socioproductivos
              </span>
              <span className="hidden md:inline-block px-1.5 py-0.5 rounded text-[10px] font-bold bg-amber-400/20 text-amber-300 border border-amber-400/30">
                MPPE
              </span>
            </div>
            <p className="text-[11px] text-slate-400 hidden sm:block">
              Educación Media · República Bolivariana de Venezuela
            </p>
          </div>
        </div>

        {/* Center: Slide indicator & Timer */}
        <div className="hidden lg:flex items-center gap-4 text-xs bg-slate-800/80 px-3 py-1 rounded-full border border-slate-700">
          <div className="flex items-center gap-1.5 text-slate-300">
            <span className="text-amber-400 font-bold">{currentSlide + 1}</span>
            <span className="text-slate-500">/</span>
            <span>{totalSlides}</span>
          </div>

          <div className="h-3 w-px bg-slate-700" />

          {/* Presentation Timer */}
          <div 
            onClick={() => setIsTimerRunning(!isTimerRunning)} 
            className="flex items-center gap-1.5 cursor-pointer text-slate-300 hover:text-white"
            title="Temporizador de presentación (Clic para pausar/reanudar)"
          >
            <Clock className={`w-3.5 h-3.5 ${isTimerRunning ? 'text-emerald-400' : 'text-amber-400'}`} />
            <span className="font-mono">{formatTime(seconds)}</span>
            <button 
              onClick={resetTimer} 
              className="text-slate-500 hover:text-slate-300 ml-0.5"
              title="Reiniciar cronómetro"
            >
              <RotateCcw className="w-3 h-3" />
            </button>
          </div>
        </div>

        {/* Right: Quick Tools Buttons */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          {/* Idea Generator Trigger */}
          <button
            onClick={onOpenIdeas}
            className="px-2.5 py-1.5 rounded-lg bg-amber-400/10 hover:bg-amber-400/20 border border-amber-400/30 text-amber-300 text-xs font-semibold flex items-center gap-1.5 transition-all"
            title="Generador de ideas de proyectos"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Ideas de Proyecto</span>
          </button>

          {/* Quiz Trigger */}
          <button
            onClick={onOpenQuiz}
            className="px-2.5 py-1.5 rounded-lg bg-blue-500/10 hover:bg-blue-500/20 border border-blue-400/30 text-blue-300 text-xs font-semibold flex items-center gap-1.5 transition-all"
            title="Trivia y Quiz para Estudiantes"
          >
            <HelpCircle className="w-3.5 h-3.5" />
            <span className="hidden md:inline">Trivia PSP</span>
          </button>

          {/* Guide Template Trigger */}
          <button
            onClick={onOpenGuide}
            className="px-2.5 py-1.5 rounded-lg bg-purple-500/10 hover:bg-purple-500/20 border border-purple-400/30 text-purple-300 text-xs font-semibold flex items-center gap-1.5 transition-all"
            title="Guía del Informe Escrito"
          >
            <FileText className="w-3.5 h-3.5" />
            <span className="hidden lg:inline">Estructura</span>
          </button>

          {/* Grid Overview Toggle */}
          <button
            onClick={onToggleGrid}
            className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-all border border-slate-700"
            title="Ver todas las diapositivas en cuadrícula"
          >
            <Grid className="w-4 h-4" />
          </button>

          {/* Sound Toggle */}
          <button
            onClick={onToggleSound}
            className={`p-1.5 rounded-lg transition-all border ${
              soundEnabled 
                ? 'bg-slate-800 text-amber-400 border-slate-700' 
                : 'bg-slate-800/50 text-slate-500 border-slate-800'
            }`}
            title={soundEnabled ? "Efectos de sonido activados" : "Sonido silenciado"}
          >
            {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </button>

          {/* Fullscreen Toggle */}
          <button
            onClick={toggleFullscreen}
            className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-all border border-slate-700"
            title={isFullscreen ? "Salir de pantalla completa" : "Pantalla completa"}
          >
            {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>
        </div>
      </div>
    </header>
  );
};
