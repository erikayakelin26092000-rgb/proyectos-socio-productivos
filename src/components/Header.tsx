import { useEffect, useState } from 'react';
import {
  Clock,
  FileText,
  Grid,
  HelpCircle,
  Maximize2,
  Minimize2,
  RotateCcw,
  Sparkles,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { INSTITUTION } from '../data/institution';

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

export function Header({
  currentSlide,
  totalSlides,
  onOpenIdeas,
  onOpenQuiz,
  onOpenGuide,
  onToggleGrid,
  isGridOpen,
  soundEnabled,
  onToggleSound,
}: HeaderProps) {
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const [isTimerRunning, setIsTimerRunning] = useState(true);

  // Presentation timer
  useEffect(() => {
    if (!isTimerRunning) return;
    const interval = setInterval(() => setSeconds((previous) => previous + 1), 1000);
    return () => clearInterval(interval);
  }, [isTimerRunning]);

  const formatTime = (totalSeconds: number) => {
    const minutes = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // The fullscreenchange listener below keeps the button in sync.
    }
  };

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, []);

  return (
    <header className="relative z-30 flex-shrink-0 select-none shadow-md">
      {/* Animated Venezuelan tricolor top line */}
      <div className="flex h-1.5 w-full bg-gradient-to-r from-yellow-400 via-blue-700 to-red-600" aria-hidden="true">
        <div className="h-full w-1/3 bg-[#FFCC00] shadow-[0_0_12px_rgba(255,204,0,0.8)]" />
        <div className="h-full w-1/3 bg-[#00247D]" />
        <div className="h-full w-1/3 bg-[#CF142B]" />
      </div>

      {/* Main header bar */}
      <div className="flex items-center justify-between gap-3 border-b border-slate-800 bg-slate-900 px-3 py-2.5 text-white sm:px-6">
        {/* Left: project & country branding */}
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-amber-400/40 bg-gradient-to-br from-blue-700 to-indigo-900 text-xs font-black text-amber-300 shadow-inner">
            PSP
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-xs font-extrabold uppercase tracking-wide text-white sm:text-sm">
                Proyectos Socioproductivos
              </span>
              <span className="hidden rounded border border-amber-400/30 bg-amber-400/20 px-1.5 py-0.5 text-3xs font-bold text-amber-300 md:inline-block">
                MPPE
              </span>
            </div>
            <p className="hidden text-2xs text-slate-400 sm:block" title={INSTITUTION.location}>
              {INSTITUTION.name} · {INSTITUTION.grade}
            </p>
          </div>
        </div>

        {/* Center: slide indicator & timer */}
        <div className="hidden items-center gap-4 rounded-full border border-slate-700 bg-slate-800/80 px-3 py-1 text-xs lg:flex">
          <div className="flex items-center gap-1.5 text-slate-300">
            <span className="font-bold text-amber-400">{currentSlide + 1}</span>
            <span className="text-slate-500">/</span>
            <span>{totalSlides}</span>
          </div>

          <div className="h-3 w-px bg-slate-700" aria-hidden="true" />

          <div className="flex items-center gap-1.5 text-slate-300">
            <button
              type="button"
              onClick={() => setIsTimerRunning((running) => !running)}
              aria-label={
                isTimerRunning ? 'Pausar temporizador de presentación' : 'Reanudar temporizador de presentación'
              }
              title="Temporizador de presentación (Clic para pausar/reanudar)"
              className="flex items-center gap-1.5 hover:text-white"
            >
              <Clock
                className={`h-3.5 w-3.5 ${isTimerRunning ? 'text-emerald-400' : 'text-amber-400'}`}
              />
              <span className="font-mono">{formatTime(seconds)}</span>
            </button>
            <button
              type="button"
              onClick={() => setSeconds(0)}
              aria-label="Reiniciar temporizador"
              title="Reiniciar cronómetro"
              className="ml-0.5 text-slate-500 hover:text-slate-300"
            >
              <RotateCcw className="h-3 w-3" />
            </button>
          </div>
        </div>

        {/* Right: quick tools */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={onOpenIdeas}
            aria-haspopup="dialog"
            aria-label="Ideas de proyecto"
            className="flex items-center gap-1.5 rounded-lg border border-amber-400/30 bg-amber-400/10 px-2.5 py-1.5 text-xs font-semibold text-amber-300 transition-all hover:bg-amber-400/20"
            title="Generador de ideas de proyectos"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Ideas de Proyecto</span>
          </button>

          <button
            type="button"
            onClick={onOpenQuiz}
            aria-haspopup="dialog"
            aria-label="Trivia PSP"
            className="flex items-center gap-1.5 rounded-lg border border-blue-400/30 bg-blue-500/10 px-2.5 py-1.5 text-xs font-semibold text-blue-300 transition-all hover:bg-blue-500/20"
            title="Trivia y Quiz para Estudiantes"
          >
            <HelpCircle className="h-3.5 w-3.5" />
            <span className="hidden md:inline">Trivia PSP</span>
          </button>

          <button
            type="button"
            onClick={onOpenGuide}
            aria-haspopup="dialog"
            aria-label="Estructura del informe"
            className="flex items-center gap-1.5 rounded-lg border border-purple-400/30 bg-purple-500/10 px-2.5 py-1.5 text-xs font-semibold text-purple-300 transition-all hover:bg-purple-500/20"
            title="Guía del Informe Escrito"
          >
            <FileText className="h-3.5 w-3.5" />
            <span className="hidden lg:inline">Estructura</span>
          </button>

          <button
            type="button"
            onClick={onToggleGrid}
            aria-haspopup="dialog"
            aria-expanded={isGridOpen}
            aria-label="Vista de cuadrícula de diapositivas"
            className="rounded-lg border border-slate-700 bg-slate-800 p-1.5 text-slate-300 transition-all hover:bg-slate-700 hover:text-white"
            title="Ver todas las diapositivas en cuadrícula"
          >
            <Grid className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={onToggleSound}
            aria-pressed={soundEnabled}
            aria-label={soundEnabled ? 'Silenciar efectos de sonido' : 'Activar efectos de sonido'}
            className={`rounded-lg border p-1.5 transition-all ${
              soundEnabled
                ? 'border-slate-700 bg-slate-800 text-amber-400'
                : 'border-slate-800 bg-slate-800/50 text-slate-500'
            }`}
            title={soundEnabled ? 'Efectos de sonido activados' : 'Sonido silenciado'}
          >
            {soundEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={toggleFullscreen}
            aria-label={isFullscreen ? 'Salir de pantalla completa' : 'Pantalla completa'}
            className="rounded-lg border border-slate-700 bg-slate-800 p-1.5 text-slate-300 transition-all hover:bg-slate-700 hover:text-white"
            title={isFullscreen ? 'Salir de pantalla completa' : 'Pantalla completa'}
          >
            {isFullscreen ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
          </button>
        </div>
      </div>
    </header>
  );
}
