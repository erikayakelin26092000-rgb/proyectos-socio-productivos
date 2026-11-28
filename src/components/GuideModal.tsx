import { useState } from 'react';
import { Check, Copy, FileText, MessageCircle, Printer, Sparkles, X } from 'lucide-react';
import { GOLDEN_TIPS, GUIDE_SECTIONS } from '../data/guideTemplate';
import { INSTITUTION, WHATSAPP_URL } from '../data/institution';
import { copyText } from '../utils/clipboard';
import { Modal } from './ui/Modal';

interface GuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function GuideModal({ isOpen, onClose }: GuideModalProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyAll = async () => {
    let fullText =
      'ESQUEMA ESTRUCTURADO PARA INFORME DE PROYECTO SOCIOPRODUCTIVO (5TO AÑO - MPPE)\n\n';

    GUIDE_SECTIONS.forEach((section) => {
      fullText += `=== ${section.phase.toUpperCase()}: ${section.title.toUpperCase()} ===\n`;
      section.items.forEach((item, index) => {
        fullText += `${index + 1}. ${item.name}: ${item.desc}\n`;
      });
      fullText += '\n';
    });

    fullText += '=== CONSEJOS DE ORO PARA EL ESTUDIANTE ===\n';
    GOLDEN_TIPS.forEach((tip) => {
      fullText += `• ${tip}\n`;
    });

    if (await copyText(fullText)) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} labelledBy="guide-title" className="max-w-3xl">
      {/* Header */}
      <div className="flex items-center justify-between gap-4 bg-gradient-to-r from-blue-900 to-indigo-950 p-4 text-white sm:p-5">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-purple-600 font-black text-white shadow-md">
            <FileText className="h-5 w-5 text-amber-300" />
          </div>
          <div>
            <h1 id="guide-title" className="text-base font-extrabold text-white sm:text-lg">
              Guía y Estructura del Informe Escrito (5to Año)
            </h1>
            <p className="text-xs text-blue-200">
              Pauta canónica para consignación formal del documento de grado
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handlePrint}
            aria-label="Imprimir guía"
            className="flex items-center gap-1 rounded-lg bg-white/10 p-1.5 text-xs text-white transition-colors hover:bg-white/20"
            title="Imprimir guía"
          >
            <Printer className="h-4 w-4" />
            <span className="hidden sm:inline">Imprimir</span>
          </button>
          <button
            type="button"
            onClick={handleCopyAll}
            className="flex items-center gap-1 rounded-lg bg-amber-400 p-1.5 text-xs font-bold text-slate-950 shadow-xs transition-all hover:brightness-110"
            title="Copiar esquema completo"
          >
            {copied ? (
              <Check className="h-4 w-4 text-emerald-950" />
            ) : (
              <Copy className="h-4 w-4" />
            )}
            <span>{copied ? '¡Copiado!' : 'Copiar Esquema'}</span>
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar guía del informe"
            className="rounded-xl bg-white/10 p-1.5 text-white transition-colors hover:bg-white/20"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 space-y-5 overflow-y-auto bg-slate-50 p-4 sm:p-6">
        {/* Institutional data used on the report cover */}
        <div className="rounded-xl border border-blue-200 bg-blue-50 p-4">
          <h2 className="text-xs font-bold uppercase tracking-wide text-blue-900">
            Datos institucionales para la portada
          </h2>
          <dl className="mt-2 grid grid-cols-1 gap-x-4 gap-y-1 text-xs sm:grid-cols-2">
            <div>
              <dt className="text-2xs font-semibold uppercase text-blue-700">Institución</dt>
              <dd className="text-slate-800">{INSTITUTION.name}</dd>
            </div>
            <div>
              <dt className="text-2xs font-semibold uppercase text-blue-700">Localidad</dt>
              <dd className="text-slate-800">{INSTITUTION.location}</dd>
            </div>
            <div>
              <dt className="text-2xs font-semibold uppercase text-blue-700">Tutor</dt>
              <dd className="text-slate-800">{INSTITUTION.tutor}</dd>
            </div>
            <div>
              <dt className="text-2xs font-semibold uppercase text-blue-700">Directora</dt>
              <dd className="text-slate-800">{INSTITUTION.director}</dd>
            </div>
            <div>
              <dt className="text-2xs font-semibold uppercase text-blue-700">
                Docente guía de {INSTITUTION.grade}
              </dt>
              <dd className="text-slate-800">{INSTITUTION.gradeTeacher}</dd>
            </div>
            <div>
              <dt className="text-2xs font-semibold uppercase text-blue-700">Contacto</dt>
              <dd>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Escribir por WhatsApp a ${INSTITUTION.tutor} al ${INSTITUTION.whatsapp.display}`}
                  className="inline-flex items-center gap-1 font-semibold text-emerald-700 hover:text-emerald-800"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  WhatsApp {INSTITUTION.whatsapp.display}
                </a>
              </dd>
            </div>
          </dl>
        </div>

        {GUIDE_SECTIONS.map((section) => (
          <div
            key={section.phase}
            className="space-y-2 rounded-xl border border-slate-200 bg-white p-4 shadow-xs"
          >
            <div className="flex items-center justify-between border-b border-slate-100 pb-1.5">
              <span className="text-xs font-bold uppercase tracking-wide text-blue-700">
                {section.phase}
              </span>
              <span className="text-xs font-extrabold text-slate-900">{section.title}</span>
            </div>
            <div className="grid grid-cols-1 gap-2 pt-1 text-xs sm:grid-cols-2">
              {section.items.map((item) => (
                <div
                  key={item.name}
                  className="space-y-0.5 rounded-lg border border-slate-100 bg-slate-50 p-2.5"
                >
                  <span className="block text-xs font-bold text-slate-800">{item.name}</span>
                  <p className="text-2xs leading-relaxed text-slate-600">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        ))}

        {/* Golden tips */}
        <div className="space-y-2 rounded-xl border border-amber-200 bg-gradient-to-r from-amber-50 to-yellow-50 p-4">
          <span className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-900">
            <Sparkles className="h-3.5 w-3.5 text-amber-600" />
            Recomendaciones Clave para el Equipo Estudiantil
          </span>
          <ul className="space-y-1.5 text-xs text-amber-950">
            {GOLDEN_TIPS.map((tip) => (
              <li key={tip} className="flex items-start gap-1.5">
                <span className="font-bold text-amber-600">•</span>
                <span>{tip}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between border-t border-slate-200 bg-white p-3 text-xs text-slate-500">
        <span>
          Revisa siempre el formato particular suministrado por la coordinación pedagógica de tu
          liceo.
        </span>
        <button
          type="button"
          onClick={onClose}
          className="rounded-lg bg-slate-800 px-4 py-1.5 font-bold text-white transition-colors hover:bg-slate-700"
        >
          Cerrar
        </button>
      </div>
    </Modal>
  );
}
