import React, { useState } from 'react';
import { X, FileText, Copy, Check, Printer, Sparkles } from 'lucide-react';
import { GUIDE_SECTIONS, GOLDEN_TIPS } from '../data/guideTemplate';

interface GuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const GuideModal: React.FC<GuideModalProps> = ({ isOpen, onClose }) => {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const handleCopyAll = () => {
    let fullText = `ESQUEMA ESTRUCTURADO PARA INFORME DE PROYECTO SOCIOPRODUCTIVO (5TO AÑO - MPPE)\n\n`;

    GUIDE_SECTIONS.forEach((sec) => {
      fullText += `=== ${sec.phase.toUpperCase()}: ${sec.title.toUpperCase()} ===\n`;
      sec.items.forEach((item, idx) => {
        fullText += `${idx + 1}. ${item.name}: ${item.desc}\n`;
      });
      fullText += `\n`;
    });

    fullText += `=== CONSEJOS DE ORO PARA EL ESTUDIANTE ===\n`;
    GOLDEN_TIPS.forEach((tip) => {
      fullText += `• ${tip}\n`;
    });

    navigator.clipboard.writeText(fullText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-y-auto animate-fadeIn">
      <div className="bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] flex flex-col shadow-2xl border border-slate-200 overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-900 to-indigo-950 text-white p-4 sm:p-5 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-purple-600 text-white flex items-center justify-center font-black shadow-md shrink-0">
              <FileText className="w-5 h-5 text-amber-300" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-extrabold text-white">
                Guía y Estructura del Informe Escrito (5to Año)
              </h3>
              <p className="text-xs text-blue-200">
                Pauta canónica para consignación formal del documento de grado
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors text-xs flex items-center gap-1"
              title="Imprimir guía"
            >
              <Printer className="w-4 h-4" />
              <span className="hidden sm:inline">Imprimir</span>
            </button>
            <button
              onClick={handleCopyAll}
              className="p-1.5 rounded-lg bg-amber-400 text-slate-950 font-bold hover:brightness-110 transition-all text-xs flex items-center gap-1 shadow-xs"
              title="Copiar esquema completo"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-950" /> : <Copy className="w-4 h-4" />}
              <span>{copied ? '¡Copiado!' : 'Copiar Esquema'}</span>
            </button>
            <button
              onClick={onClose}
              className="p-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-5 flex-1 bg-slate-50">
          {GUIDE_SECTIONS.map((sec, idx) => (
            <div key={idx} className="bg-white rounded-xl border border-slate-200 p-4 shadow-xs space-y-2">
              <div className="flex items-center justify-between border-b border-slate-100 pb-1.5">
                <span className="text-xs font-bold text-blue-700 uppercase tracking-wide">
                  {sec.phase}
                </span>
                <span className="text-xs font-extrabold text-slate-900">{sec.title}</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1 text-xs">
                {sec.items.map((item, iIdx) => (
                  <div key={iIdx} className="p-2.5 rounded-lg bg-slate-50 border border-slate-100 space-y-0.5">
                    <span className="font-bold text-slate-800 block text-xs">{item.name}</span>
                    <p className="text-slate-600 text-[11px] leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}

          {/* Golden Tips */}
          <div className="p-4 rounded-xl bg-gradient-to-r from-amber-50 to-yellow-50 border border-amber-200 space-y-2">
            <span className="text-xs font-bold text-amber-900 uppercase tracking-wider flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-amber-600" />
              Recomendaciones Clave para el Equipo Estudiantil
            </span>
            <ul className="space-y-1.5 text-xs text-amber-950">
              {GOLDEN_TIPS.map((tip, tIdx) => (
                <li key={tIdx} className="flex items-start gap-1.5">
                  <span className="text-amber-600 font-bold">•</span>
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Footer */}
        <div className="p-3 bg-white border-t border-slate-200 flex items-center justify-between text-xs text-slate-500">
          <span>Revisa siempre el formato particular suministrado por la coordinación pedagógica de tu liceo.</span>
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
