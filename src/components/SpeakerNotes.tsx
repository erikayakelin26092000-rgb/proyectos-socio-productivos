import { useState } from 'react';
import { Check, Copy, Lightbulb, MessageSquareText, X } from 'lucide-react';
import { copyText } from '../utils/clipboard';

interface SpeakerNotesProps {
  isOpen: boolean;
  onClose: () => void;
  slideNumber: number;
  totalSlides: number;
  note: string;
}

export function SpeakerNotes({
  isOpen,
  onClose,
  slideNumber,
  totalSlides,
  note,
}: SpeakerNotesProps) {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const handleCopy = async () => {
    if (await copyText(note)) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  // Split into readable paragraphs.
  const paragraphs = note
    .split('. ')
    .filter(Boolean)
    .map((paragraph) => paragraph.trim() + (paragraph.endsWith('.') ? '' : '.'));

  return (
    <aside
      id="speaker-notes"
      aria-label="Notas del orador"
      className="relative z-20 max-h-48 flex-shrink-0 overflow-y-auto border-t-2 border-amber-400 bg-slate-900 px-4 py-3 text-slate-200 shadow-2xl sm:px-8"
    >
      {/* Top header */}
      <div className="sticky top-0 mb-2 flex items-center justify-between gap-3 border-b border-slate-800 bg-slate-900/95 pb-1 backdrop-blur-sm">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 animate-ping rounded-full bg-rose-500" />
          <span className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-amber-400">
            <MessageSquareText className="h-3.5 w-3.5" />
            Notas del Orador y Puntos Clave · Lámina {slideNumber} de {totalSlides}
          </span>
          <span className="hidden items-center gap-1 rounded bg-slate-800 px-2 py-0.5 text-2xs text-slate-400 md:inline-flex">
            <Lightbulb className="h-3 w-3 text-amber-400" />
            Guía para el docente o estudiante expositor
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleCopy}
            className="flex items-center gap-1 rounded p-1.5 text-xs text-slate-400 transition-colors hover:bg-slate-800 hover:text-white"
            title="Copiar texto de notas"
          >
            {copied ? (
              <Check className="h-3.5 w-3.5 text-emerald-400" />
            ) : (
              <Copy className="h-3.5 w-3.5" />
            )}
            <span className="hidden text-2xs sm:inline">{copied ? 'Copiado' : 'Copiar'}</span>
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label="Ocultar notas del orador"
            className="rounded p-1 text-slate-400 transition-colors hover:bg-slate-800 hover:text-white"
            title="Ocultar notas (Tecla N)"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="space-y-1.5 text-xs font-normal leading-relaxed text-slate-300 sm:text-sm">
        {paragraphs.map((paragraph, index) => (
          <p key={index} className="flex items-start gap-2">
            <span className="mt-0.5 shrink-0 font-bold text-amber-400">▸</span>
            <span>{paragraph}</span>
          </p>
        ))}
      </div>
    </aside>
  );
}
