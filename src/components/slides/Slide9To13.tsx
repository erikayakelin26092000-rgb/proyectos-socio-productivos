import React, { useState } from 'react';
import { 
  Camera, FileSpreadsheet, ShieldAlert, Users, 
  Award, CheckCircle2, Megaphone, HelpCircle, 
  Sparkles, RefreshCw, Layers, 
  PartyPopper, FileText, MessageCircle
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { PROJECT_AREAS } from '../../data/projectIdeas';
import { GOLDEN_RULES, MOMENTS } from '../../data/slideContent';
import { INSTITUTION, WHATSAPP_URL } from '../../data/institution';
import successImage from '../../assets/presentation-success.webp';
import { Card } from '../ui/Card';
import { PhaseBanner } from '../ui/PhaseBanner';
import { SlideShell } from '../ui/SlideShell';
import type { SlideComponentProps } from './types';


export const Slide9Fase3Ejecucion: React.FC<SlideComponentProps> = () => {
  return (
    <SlideShell>
      <PhaseBanner
        phase={3}
        tone="rose"
        title="Ejecución y Producción"
        description="¡Transformar el papel en realidad tangible! Es el corazón del proyecto: fabricar el producto o brindar el servicio con rigor, orden y trabajo en equipo."
      />

      {/* Field Diary & Evidence Showcase */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
        {/* Field Diary / Bitácora */}
        <Card className="p-4 shadow-xs space-y-2">
          <div className="flex items-center justify-between">
            <h4 className="font-bold text-xs text-slate-800 flex items-center gap-1.5">
              <FileSpreadsheet className="w-4 h-4 text-blue-600" />
              La Bitácora de Campo (Tu Escudo de Evidencias)
            </h4>
            <span className="text-3xs font-bold px-2 py-0.5 rounded-full bg-blue-100 text-blue-800">Obligatorio</span>
          </div>
          <p className="text-xs text-slate-600 leading-relaxed">
            Un cuaderno o registro digital fechado donde anotas cada jornada de trabajo:
          </p>
          <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200 space-y-1 text-xs text-slate-700 font-mono">
            <div><span className="text-blue-600 font-bold">Fecha:</span> 14 de Noviembre</div>
            <div><span className="text-blue-600 font-bold">Actividad:</span> Mezcla de compost y desinfección de semilleros.</div>
            <div><span className="text-blue-600 font-bold">Participantes:</span> Ana, Carlos, Pedro y Sra. Rosa (Vocera).</div>
            <div><span className="text-blue-600 font-bold">Firma tutor:</span> ✓ Validado por Prof. Martínez</div>
          </div>
        </Card>

        {/* Photo Evidence Guidelines */}
        <Card className="p-4 shadow-xs space-y-2">
          <div className="flex items-center justify-between">
            <h4 className="font-bold text-xs text-slate-800 flex items-center gap-1.5">
              <Camera className="w-4 h-4 text-amber-600" />
              Registro Fotográfico Sistemático
            </h4>
            <span className="text-3xs font-bold px-2 py-0.5 rounded-full bg-amber-100 text-amber-800">Calidad</span>
          </div>
          <p className="text-xs text-slate-600 leading-relaxed">
            Las fotos no son 'selfies' casuales: son el testimonio de tu trabajo comunitario.
          </p>
          <ul className="space-y-1.5 text-xs text-slate-600">
            <li className="flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
              <span>Foto del "Antes" (el problema sin resolver) y del "Después" (el resultado).</span>
            </li>
            <li className="flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
              <span>Fotos del proceso de elaboración donde aparezca el equipo trabajando.</span>
            </li>
            <li className="flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
              <span>Fotos de reuniones con la comunidad y el docente guía.</span>
            </li>
          </ul>
        </Card>
      </div>

      {/* Safety & Teamwork Warning */}
      <div className="p-3 rounded-xl bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-300 flex items-start gap-3 text-xs text-amber-950">
        <ShieldAlert className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
        <div className="space-y-0.5">
          <span className="font-bold">Normas de Seguridad y Ética en la Ejecución:</span>
          <p className="text-amber-900">
            Garantiza siempre la seguridad del equipo al usar herramientas, manipular sustancias o trabajar fuera del liceo. Informa a tus representantes y cuenta con la autorización formal del docente guía.
          </p>
        </div>
      </div>
    </SlideShell>
  );
};

export const Slide10Fase4Evaluacion: React.FC<SlideComponentProps> = () => {
  return (
    <SlideShell>
      <PhaseBanner
        phase={4}
        tone="purple"
        title="Evaluación Integral y Socialización Comunal"
        description="Valorar el aprendizaje, rendir cuentas con transparencia y celebrar la entrega formal del bien o servicio ante la comunidad escolar y territorial."
      />

      {/* Tripartite Evaluation Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <Card className="p-3.5 shadow-xs space-y-1.5 border-t-4 border-t-blue-500">
          <div className="flex items-center justify-between">
            <span className="font-bold text-xs text-blue-900">1. Autoevaluación</span>
            <Users className="w-3.5 h-3.5 text-blue-500" />
          </div>
          <p className="text-xs text-slate-600 leading-relaxed">
            Cada estudiante reflexiona honestamente sobre su propio desempeño, puntualidad, aportes y compromiso con el equipo.
          </p>
        </Card>

        <Card className="p-3.5 shadow-xs space-y-1.5 border-t-4 border-t-amber-500">
          <div className="flex items-center justify-between">
            <span className="font-bold text-xs text-amber-900">2. Coevaluación</span>
            <Award className="w-3.5 h-3.5 text-amber-500" />
          </div>
          <p className="text-xs text-slate-600 leading-relaxed">
            Valoración fraterna y constructiva entre los compañeros de equipo sobre el trabajo colaborativo y la superación de obstáculos.
          </p>
        </Card>

        <Card className="p-3.5 shadow-xs space-y-1.5 border-t-4 border-t-rose-500">
          <div className="flex items-center justify-between">
            <span className="font-bold text-xs text-rose-900">3. Heteroevaluación</span>
            <Megaphone className="w-3.5 h-3.5 text-rose-500" />
          </div>
          <p className="text-xs text-slate-600 leading-relaxed">
            Calificación del docente guía, jurado institucional y opinión de los voceros comunales que recibieron el beneficio.
          </p>
        </Card>
      </div>

      {/* The Socialization Ceremony Banner */}
      <div className="p-4 rounded-xl bg-gradient-to-r from-slate-900 to-blue-950 text-white shadow-md space-y-2">
        <div className="flex items-center justify-between">
          <h4 className="font-bold text-sm text-amber-300 flex items-center gap-1.5">
            <Sparkles className="w-4 h-4" /> El Acto Público de Socialización
          </h4>
          <span className="text-3xs bg-amber-400/20 text-amber-300 px-2 py-0.5 rounded-full border border-amber-400/30">
            Momento Cumbre
          </span>
        </div>
        <p className="text-xs text-blue-100 leading-relaxed">
          No es una defensa de tesis a puertas cerradas: es una feria o asamblea donde los bachilleres exponen sus stands, presentan el producto terminado, proyectan sus fotos y entregan el <strong>Acta de Donación y Socialización</strong> firmada por la comunidad.
        </p>
      </div>
    </SlideShell>
  );
};

export const Slide11MomentosMetodologicos: React.FC<SlideComponentProps> = () => {
  const [activeMoment, setActiveMoment] = useState<number>(0);


  return (
    <SlideShell>
      {/* 4 Interactive Moment Tabs */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
        {MOMENTS.map((m, idx) => (
          <button
            key={idx}
            type="button"
            aria-pressed={activeMoment === idx}
            onClick={() => setActiveMoment(idx)}
            className={`w-full rounded-xl border-2 p-3 text-left transition-all flex flex-col justify-between ${
              activeMoment === idx
                ? `${m.color} shadow-md scale-[1.02]`
                : 'bg-white border-slate-200 text-slate-800 hover:border-slate-300'
            }`}
          >
            <div className="flex items-center justify-between mb-1">
              <span className={`w-8 h-8 rounded-lg flex items-center justify-center font-black text-sm ${m.accent}`}>
                {m.code}
              </span>
              <span className="text-3xs font-bold text-slate-400">Paso 0{idx + 1}</span>
            </div>
            <h3 className="font-bold text-xs">{m.title}</h3>
            <span className="text-3xs opacity-80">{m.subtitle}</span>
          </button>
        ))}
      </div>

      {/* Active Moment Detailed Card */}
      <Card className="p-4 shadow-sm space-y-3">
        <div className="flex items-center justify-between border-b border-slate-100 pb-2">
          <div className="flex items-center gap-2">
            <span className={`px-2 py-0.5 rounded font-black text-xs ${MOMENTS[activeMoment].accent}`}>
              {MOMENTS[activeMoment].code}
            </span>
            <h3 className="font-bold text-sm text-slate-900">
              Momento: {MOMENTS[activeMoment].title} ({MOMENTS[activeMoment].subtitle})
            </h3>
          </div>
          <span className="text-2xs text-blue-600 font-semibold flex items-center gap-1">
            <RefreshCw className="w-3.5 h-3.5 animate-spin" /> Ciclo Dialéctico Continuo
          </span>
        </div>

        <p className="text-xs text-slate-700 leading-relaxed">
          {MOMENTS[activeMoment].desc}
        </p>

        <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200 text-xs font-medium text-slate-800 italic">
          💡 {MOMENTS[activeMoment].example}
        </div>
      </Card>

      {/* 5th Moment Callout: Afectivo-Social */}
      <div className="p-3 rounded-xl bg-gradient-to-r from-rose-50 to-pink-50 border border-rose-200 flex items-center gap-3">
        <div className="w-8 h-8 rounded-full bg-rose-500 text-white flex items-center justify-center font-bold text-sm shrink-0">
          ♥
        </div>
        <div>
          <span className="text-xs font-bold text-rose-900 block">
            El 5to Momento: Dimensión Afectiva y Convivencial
          </span>
          <p className="text-xs text-rose-800">
            Ningún proyecto se sostiene sin fraternidad. Los vínculos humanos, el respeto mutuo y la alegría compartida son el pegamento pedagógico del equipo.
          </p>
        </div>
      </div>
    </SlideShell>
  );
};

export const Slide12AreasYEjemplos: React.FC<SlideComponentProps> = ({ onOpenIdeas }) => {
  return (
    <SlideShell>
      {/* Top Bar with Action Button */}
      <div className="flex flex-wrap items-center justify-between gap-2 p-2.5 bg-slate-100 rounded-xl">
        <div className="flex items-center gap-2 text-xs font-semibold text-slate-800">
          <Layers className="w-4 h-4 text-blue-600" />
          <span>6 Áreas de Acción para Estudiantes de Educación Media:</span>
        </div>
        <button
          onClick={onOpenIdeas}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-xs transition-all active:scale-95"
        >
          <Sparkles className="w-3.5 h-3.5 text-amber-300" />
          Abrir Generador de Ideas de Proyecto
        </button>
      </div>

      {/* 6 Areas Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-2.5">
        {PROJECT_AREAS.map((ar, idx) => (
          <div key={idx} className="p-3 rounded-xl bg-white border border-slate-200 hover:border-blue-400 hover:shadow-xs transition-all space-y-1">
            <div className="flex items-center justify-between">
              <span className="text-3xs font-bold px-1.5 py-0.5 rounded bg-slate-100 text-slate-600">
                0{idx + 1}
              </span>
              <span className="text-3xs font-bold text-blue-600">{ar.badge}</span>
            </div>
            <h3 className="font-bold text-xs text-slate-900">{ar.name}</h3>
            <p className="text-2xs text-slate-500 leading-tight">
              {ar.description}
            </p>
          </div>
        ))}
      </div>

      {/* Bottom Advice */}
      <div className="p-3 rounded-xl bg-blue-50 border border-blue-200 flex items-center justify-between text-xs text-blue-900">
        <span className="font-medium">
          ¿No sabes cuál elegir? Recuerda: no es lo que tú prefieras en abstracto, sino lo que tu <strong>diagnóstico comunitario</strong> demuestre como prioridad.
        </span>
      </div>
    </SlideShell>
  );
};

export const Slide13Cierre: React.FC<SlideComponentProps> = ({ onOpenQuiz, onOpenGuide }) => {
  const [checkedRules, setCheckedRules] = useState<number[]>([0, 1]);

  const toggleRule = (idx: number) => {
    setCheckedRules((prev) => 
      prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]
    );
  };

  const handleConfetti = () => {
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 }
    });
  };


  return (
    <div className="relative min-h-full flex flex-col justify-between overflow-hidden rounded-2xl bg-gradient-to-br from-slate-900 via-blue-950 to-indigo-950 text-white p-6 md:p-8 shadow-2xl border border-blue-800/40">
      {/* Background glow */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-amber-400/10 rounded-full blur-3xl pointer-events-none" />

      {/* Header */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <PartyPopper className="w-5 h-5 text-amber-400" />
          <h2 className="text-xl md:text-2xl font-extrabold text-white">
            ¡Manos a la obra, futuros Bachilleres!
          </h2>
        </div>
        <span className="text-xs text-amber-300 font-semibold">
          República Bolivariana de Venezuela · MPPE
        </span>
      </div>

      {/* Main Grid: Checklist & Photo */}
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 my-auto items-center py-2">
        {/* Golden Rules Checklist */}
        <div className="lg:col-span-7 space-y-3">
          <span className="text-xs font-bold text-amber-400 uppercase tracking-widest block">
            Tus 6 Mandamientos de Oro para el Éxito del Proyecto:
          </span>
          <div className="space-y-1.5">
            {GOLDEN_RULES.map((rule, idx) => {
              const isChecked = checkedRules.includes(idx);
              return (
                <button
                  key={idx}
                  type="button"
                  aria-pressed={isChecked}
                  onClick={() => toggleRule(idx)}
                  className={`flex w-full items-center gap-2.5 rounded-xl border p-2 text-left transition-all text-xs ${
                    isChecked 
                      ? 'bg-amber-400/10 border-amber-400/40 text-amber-100' 
                      : 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10'
                  }`}
                >
                  <div className={`w-4 h-4 rounded-md flex items-center justify-center shrink-0 text-3xs font-bold ${
                    isChecked ? 'bg-amber-400 text-slate-950' : 'border border-slate-500'
                  }`}>
                    {isChecked ? '✓' : ''}
                  </div>
                  <span className={isChecked ? 'line-through opacity-85' : ''}>{rule}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Celebration Card */}
        <div className="lg:col-span-5 space-y-3">
          <div className="relative rounded-xl overflow-hidden border border-amber-400/30 shadow-lg">
            <img 
              src={successImage} 
              alt="Celebración del proyecto socioproductivo" 
              className="w-full h-44 object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent flex items-end p-3">
              <p className="text-xs font-semibold text-amber-200">
                Tu proyecto es tu huella imborrable en el liceo y en tu patria.
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <button
              onClick={handleConfetti}
              className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-amber-400 to-yellow-500 text-slate-950 font-bold text-xs shadow-md shadow-amber-400/20 hover:brightness-110 active:scale-95 transition-all flex items-center justify-center gap-2"
            >
              <PartyPopper className="w-4 h-4" />
              ¡Lanzar Confeti de Celebración!
            </button>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={onOpenQuiz}
                className="py-2 px-3 rounded-lg bg-blue-600/30 hover:bg-blue-600/50 text-blue-200 text-xs font-semibold border border-blue-400/30 transition-all flex items-center justify-center gap-1.5"
              >
                <HelpCircle className="w-3.5 h-3.5" /> Trivia de Repaso
              </button>
              <button
                onClick={onOpenGuide}
                className="py-2 px-3 rounded-lg bg-white/10 hover:bg-white/15 text-white text-xs font-semibold border border-white/15 transition-all flex items-center justify-center gap-1.5"
              >
                <FileText className="w-3.5 h-3.5" /> Guía de Informe
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Institutional credits */}
      <div className="relative z-10 mt-3 grid grid-cols-1 gap-2 rounded-xl border border-white/10 bg-white/5 p-3 text-2xs sm:grid-cols-3">
        <div>
          <p className="font-bold text-amber-300">{INSTITUTION.name}</p>
          <p className="text-blue-200/80">{INSTITUTION.location}</p>
        </div>
        <div className="sm:border-x sm:border-white/10 sm:px-3">
          <p>
            <span className="text-slate-400">Tutor:</span> {INSTITUTION.tutor}
          </p>
          <p>
            <span className="text-slate-400">Directora:</span> {INSTITUTION.director}
          </p>
          <p>
            <span className="text-slate-400">Docente guía:</span> {INSTITUTION.gradeTeacher}
          </p>
        </div>
        <div className="flex flex-col justify-center sm:items-end">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Escribir por WhatsApp a ${INSTITUTION.tutor} al ${INSTITUTION.whatsapp.display}`}
            className="inline-flex items-center gap-1.5 font-semibold text-emerald-300 transition-colors hover:text-emerald-200"
          >
            <MessageCircle className="h-3.5 w-3.5" />
            WhatsApp: {INSTITUTION.whatsapp.display}
          </a>
          <span className="text-slate-400">Contacto del tutor</span>
        </div>
      </div>

      {/* Footer Meta */}
      <div className="relative z-10 pt-2 border-t border-white/10 text-center text-2xs text-blue-200/80 flex items-center justify-between">
        <span>Ministerio del Poder Popular para la Educación</span>
        <span>Requisito para optar al título de Bachiller o Bachillera</span>
      </div>
    </div>
  );
};
