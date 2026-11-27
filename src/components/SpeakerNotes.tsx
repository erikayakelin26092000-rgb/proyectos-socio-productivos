import React, { useState } from 'react';
import { MessageSquareText, X, Copy, Check, Lightbulb } from 'lucide-react';

interface SpeakerNotesProps {
  isOpen: boolean;
  onClose: () => void;
  slideNumber: number;
  totalSlides: number;
  note: string;
}

export const SpeakerNotes: React.FC<SpeakerNotesProps> = ({
  isOpen,
  onClose,
  slideNumber,
  totalSlides,
  note
}) => {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const handleCopy = () => {
    navigator.clipboard.writeText(note);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Split into readable paragraphs
  const paragraphs = note.split('. ').filter(Boolean).map(p => p.trim() + (p.endsWith('.') ? '' : '.'));

  return (
    <div className="relative flex-shrink-0 z-20 bg-slate-900 border-t-2 border-amber-400 text-slate-200 px-4 sm:px-8 py-3 max-h-48 overflow-y-auto shadow-2xl transition-all animate-fadeIn">
      {/* Top Header */}
      <div className="flex items-center justify-between gap-3 mb-2 sticky top-0 bg-slate-900/95 backdrop-blur-sm pb-1 border-b border-slate-800">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping" />
          <span className="text-amber-400 font-extrabold text-xs uppercase tracking-wider flex items-center gap-1.5">
            <MessageSquareText className="w-3.5 h-3.5" />
            Notas del Orador y Puntos Clave · Lámina {slideNumber} de {totalSlides}
          </span>
          <span className="hidden md:inline-flex items-center gap-1 text-[11px] text-slate-400 bg-slate-800 px-2 py-0.5 rounded">
            <Lightbulb className="w-3 h-3 text-amber-400" />
            Guía para el docente o estudiante expositor
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleCopy}
            className="p-1.5 rounded hover:bg-slate-800 text-slate-400 hover:text-white transition-colors text-xs flex items-center gap-1"
            title="Copiar texto de notas"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            <span className="hidden sm:inline text-[11px]">{copied ? 'Copiado' : 'Copiar'}</span>
          </button>
          <button
            onClick={onClose}
            className="p-1 rounded hover:bg-slate-800 text-slate-400 hover:text-white transition-colors"
            title="Ocultar notas (Tecla N)"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Content Text */}
      <div className="text-xs sm:text-sm text-slate-300 space-y-1.5 leading-relaxed font-normal">
        {paragraphs.map((p, idx) => (
          <p key={idx} className="flex items-start gap-2">
            <span className="text-amber-400 font-bold shrink-0 mt-0.5">▸</span>
            <span>{p}</span>
          </p>
        ))}
      </div>
    </div>
  );
};
