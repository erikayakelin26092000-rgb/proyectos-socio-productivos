import React, { useState } from 'react';
import {
  Award,
  CheckCircle2,
  Clock,
  FileCheck2,
  GraduationCap,
  Lightbulb,
  Search,
  Target,
  Zap,
} from 'lucide-react';
import { FODA, PHASES, SCOPES, type FodaKey } from '../../data/slideContent';
import { Card } from '../ui/Card';
import { PhaseBanner } from '../ui/PhaseBanner';
import { SlideShell } from '../ui/SlideShell';
import type { SlideComponentProps } from './types';

export const Slide5Estructura: React.FC<SlideComponentProps> = ({ onOpenGuide }) => {
  const [activePhaseIndex, setActivePhaseIndex] = useState<number>(0);


  return (
    <SlideShell>
      {/* 4 Phases Timeline Bar */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
        {PHASES.map((ph, idx) => (
          <button
            key={idx}
            type="button"
            aria-pressed={activePhaseIndex === idx}
            onClick={() => setActivePhaseIndex(idx)}
            className={`w-full rounded-xl border-2 p-3 text-left transition-all flex flex-col justify-between ${
              activePhaseIndex === idx 
                ? 'bg-blue-900 text-white border-amber-400 shadow-md scale-[1.02]' 
                : 'bg-white border-slate-200 text-slate-800 hover:border-blue-300'
            }`}
          >
            <div className="flex items-center justify-between mb-1.5">
              <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-black ${
                activePhaseIndex === idx ? 'bg-amber-400 text-slate-950' : 'bg-blue-100 text-blue-900'
              }`}>
                {ph.step}
              </span>
              <span className="text-3xs font-bold opacity-75 uppercase">Fase 0{ph.step}</span>
            </div>
            <h3 className="font-bold text-xs leading-snug">{ph.title}</h3>
            <span className={`text-3xs mt-1 font-medium ${activePhaseIndex === idx ? 'text-amber-200' : 'text-slate-500'}`}>
              {ph.focus}
            </span>
          </button>
        ))}
      </div>

      {/* Selected Phase Highlight Banner */}
      <div className="p-3 rounded-xl bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 flex items-center gap-3">
        <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-black text-sm shrink-0">
          {PHASES[activePhaseIndex].step}
        </div>
        <div>
          <span className="text-xs font-bold text-blue-900 uppercase tracking-wide">
            Enfoque de la Fase {PHASES[activePhaseIndex].step}: {PHASES[activePhaseIndex].title}
          </span>
          <p className="text-xs text-blue-800">{PHASES[activePhaseIndex].action}</p>
        </div>
      </div>

      {/* Two Dimensions Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {/* Formal Document Column */}
        <Card className="p-4 shadow-xs space-y-2">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-sm text-slate-900 flex items-center gap-1.5">
              <FileCheck2 className="w-4 h-4 text-blue-600" />
              Estructura del Informe Escrito
            </h3>
            <span className="text-3xs font-bold px-2 py-0.5 rounded-full bg-blue-100 text-blue-800">
              Formato Académico
            </span>
          </div>
          <p className="text-xs text-slate-500">
            Cada equipo consigna un documento encuadernado o digital que contiene:
          </p>
          <div className="grid grid-cols-2 gap-1.5 text-2xs text-slate-700">
            <span className="bg-slate-50 p-1.5 rounded border border-slate-100">1. Portada oficial MPPE</span>
            <span className="bg-slate-50 p-1.5 rounded border border-slate-100">2. Introducción y Justificación</span>
            <span className="bg-slate-50 p-1.5 rounded border border-slate-100">3. Objetivos Gral. y Específicos</span>
            <span className="bg-slate-50 p-1.5 rounded border border-slate-100">4. Diagnóstico Comunitario (FODA)</span>
            <span className="bg-slate-50 p-1.5 rounded border border-slate-100">5. Plan de Acción y Cronograma</span>
            <span className="bg-slate-50 p-1.5 rounded border border-slate-100">6. Resultados y Conclusiones</span>
            <span className="bg-slate-50 p-1.5 rounded border border-slate-100">7. Acta de Socialización</span>
            <span className="bg-slate-50 p-1.5 rounded border border-slate-100">8. Anexos y Fotos</span>
          </div>
          <button
            onClick={onOpenGuide}
            className="w-full mt-1 text-center py-1.5 text-xs text-blue-700 hover:text-blue-900 font-semibold underline"
          >
            Ver guía detallada y plantilla de capítulos →
          </button>
        </Card>

        {/* Pedagogical Components */}
        <Card className="p-4 shadow-xs space-y-2">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-sm text-slate-900 flex items-center gap-1.5">
              <GraduationCap className="w-4 h-4 text-amber-600" />
              Componentes Pedagógicos
            </h3>
            <span className="text-3xs font-bold px-2 py-0.5 rounded-full bg-amber-100 text-amber-800">
              Saber y Hacer
            </span>
          </div>
          <p className="text-xs text-slate-500">
            Articulación en el aula de clases con el acompañamiento docente:
          </p>
          <ul className="space-y-1.5 text-xs text-slate-700">
            <li className="flex items-start gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
              <span><strong>Momentos metodológicos:</strong> Práctica, teoría, valoración y producción activa.</span>
            </li>
            <li className="flex items-start gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
              <span><strong>Áreas de formación integradas:</strong> Biología, Matemática, Química, GHC y Lengua.</span>
            </li>
            <li className="flex items-start gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
              <span><strong>Estrategias didácticas:</strong> Debates, visitas de campo, talleres prácticos y bitácora.</span>
            </li>
          </ul>
        </Card>
      </div>
    </SlideShell>
  );
};

export const Slide6Alcances: React.FC<SlideComponentProps> = () => {

  return (
    <SlideShell>
      {/* 4 Quadrants Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
        {SCOPES.map((sc, idx) => {
          const IconComponent = sc.icon;
          return (
            <div key={idx} className={`p-4 rounded-xl border-l-4 ${sc.color} bg-white shadow-xs space-y-1.5`}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className={`w-8 h-8 rounded-lg ${sc.iconBg} flex items-center justify-center shrink-0`}>
                    <IconComponent className="w-4 h-4" />
                  </div>
                  <h3 className="font-bold text-sm text-slate-800">{sc.title}</h3>
                </div>
                <span className="text-3xs font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-700">
                  {sc.badge}
                </span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed pl-10">{sc.content}</p>
            </div>
          );
        })}
      </div>

      {/* Alliance Callout Banner */}
      <div className="p-3.5 rounded-xl bg-gradient-to-r from-blue-900 to-indigo-950 text-white flex items-center justify-between shadow-md">
        <div className="space-y-0.5">
          <span className="text-xs font-bold text-amber-300 block uppercase tracking-wide">
            Acompañamiento Permanente en el Territorio
          </span>
          <p className="text-xs text-blue-100">
            El proyecto no se hace en soledad: cuenta con la tutoría de tu docente guía y la articulación con el Consejo Comunal.
          </p>
        </div>
        <div className="hidden sm:block text-right text-xs text-slate-300 font-medium pl-4 shrink-0 border-l border-white/20">
          <span>Duración:</span>
          <span className="block font-bold text-amber-400">Año Escolar Completo</span>
        </div>
      </div>
    </SlideShell>
  );
};

export const Slide7Fase1Diagnostico: React.FC<SlideComponentProps> = () => {
  const [fodaTab, setFodaTab] = useState<FodaKey>('F');


  return (
    <SlideShell>
      <PhaseBanner
        phase={1}
        tone="blue"
        title="Reconocer la realidad del entorno"
        description="El punto de partida de todo buen proyecto: no se inventa desde el pupitre, se diagnostica directamente con la comunidad mediante encuestas y asambleas."
      />

      {/* Interactive SWOT (FODA) Simulator */}
      <Card className="shadow-xs p-3.5 space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
            <Search className="w-3.5 h-3.5 text-blue-600" />
            Herramienta Central: Matriz FODA para Estudiantes
          </span>
          <span className="text-3xs text-slate-400">Haz clic en cada cuadrante:</span>
        </div>

        {/* Quadrant Selector Tabs */}
        <div className="grid grid-cols-4 gap-1.5">
          {(['F', 'O', 'D', 'A'] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              aria-pressed={fodaTab === tab}
              onClick={() => setFodaTab(tab)}
              className={`py-1.5 px-2 rounded-lg font-bold text-xs transition-all ${
                fodaTab === tab
                  ? FODA[tab].color + ' shadow-xs scale-102'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {tab === 'F' && 'Fortalezas'}
              {tab === 'O' && 'Oportunidades'}
              {tab === 'D' && 'Debilidades'}
              {tab === 'A' && 'Amenazas'}
            </button>
          ))}
        </div>

        {/* Tab Content Box */}
        <div className={`p-3 rounded-lg border-2 ${FODA[fodaTab].border} bg-slate-50/70 space-y-1.5 min-h-[90px]`}>
          <h4 className="font-bold text-xs text-slate-800">{FODA[fodaTab].title}</h4>
          <ul className="space-y-1 text-xs text-slate-600">
            {FODA[fodaTab].items.map((item, idx) => (
              <li key={idx} className="flex items-start gap-1.5">
                <span className="text-blue-600 font-bold shrink-0">•</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </Card>

      {/* Actions and Expected Deliverables Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
        <Card className="p-3 space-y-1.5">
          <h4 className="font-bold text-blue-900 flex items-center gap-1">
            <Target className="w-3.5 h-3.5 text-blue-600" /> Acciones Clave en la Fase 1
          </h4>
          <ul className="space-y-1 text-slate-600">
            <li>✓ Conversatorios con vecinos y voceros comunales.</li>
            <li>✓ Aplicación de entrevistas breves y encuestas.</li>
            <li>✓ Observación directa y levantamiento de fotos del problema.</li>
            <li>✓ Jerarquización del problema mediante matriz de impacto.</li>
          </ul>
        </Card>

        <Card className="p-3 space-y-1.5">
          <h4 className="font-bold text-amber-900 flex items-center gap-1">
            <Award className="w-3.5 h-3.5 text-amber-600" /> Productos a Entregar (Capítulo I)
          </h4>
          <ul className="space-y-1 text-slate-600">
            <li>✓ Reseña histórica y geográfica de la comunidad.</li>
            <li>✓ Matriz FODA redactada e interpretada.</li>
            <li>✓ Justificación clara: ¿por qué este proyecto y no otro?</li>
            <li>✓ Identificación de los beneficiarios directos e indirectos.</li>
          </ul>
        </Card>
      </div>
    </SlideShell>
  );
};

export const Slide8Fase2Planificacion: React.FC<SlideComponentProps> = () => {
  return (
    <SlideShell>
      <PhaseBanner
        phase={2}
        tone="amber"
        title="Planificación del Proyecto"
        description="Diseñar la hoja de ruta con precisión milimétrica: objetivos SMART, plan de actividades, cronograma en semanas, roles del equipo y recursos."
      />

      {/* Objective Formula Visual Banner */}
      <div className="p-3 rounded-xl bg-slate-900 text-white shadow-sm space-y-1.5">
        <span className="text-3xs font-bold text-amber-400 uppercase tracking-widest flex items-center gap-1">
          <Lightbulb className="w-3.5 h-3.5" /> La Fórmula Mágica del Objetivo General
        </span>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 text-center text-xs">
          <div className="p-1.5 rounded bg-white/10 border border-white/10">
            <span className="text-amber-300 font-bold block text-2xs">1. Verbo en Infinitivo</span>
            <span className="text-slate-300 text-3xs">Diseñar, Elaborar, Instalar</span>
          </div>
          <div className="p-1.5 rounded bg-white/10 border border-white/10">
            <span className="text-amber-300 font-bold block text-2xs">2. El Qué (Producto)</span>
            <span className="text-slate-300 text-3xs">un huerto agroecológico</span>
          </div>
          <div className="p-1.5 rounded bg-white/10 border border-white/10">
            <span className="text-amber-300 font-bold block text-2xs">3. El Cómo (Estrategia)</span>
            <span className="text-slate-300 text-3xs">mediante canteros reciclados</span>
          </div>
          <div className="p-1.5 rounded bg-white/10 border border-white/10">
            <span className="text-amber-300 font-bold block text-2xs">4. El Para Qué</span>
            <span className="text-slate-300 text-3xs">para abastecer el comedor</span>
          </div>
        </div>
      </div>

      {/* Gantt Timeline Mockup */}
      <Card className="p-3 shadow-xs space-y-2">
        <div className="flex items-center justify-between">
          <span className="font-bold text-xs text-slate-800 flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-blue-600" />
            Ejemplo de Cronograma de Actividades (Gantt)
          </span>
          <span className="text-3xs text-slate-500 font-semibold">1er, 2do y 3er Lapso</span>
        </div>

        <div className="space-y-1.5 text-xs">
          <div className="flex items-center gap-2">
            <span className="w-28 text-2xs font-semibold text-slate-700 truncate">Diagnóstico y FODA</span>
            <div className="flex-1 bg-slate-100 rounded-full h-3 overflow-hidden flex">
              <div className="w-1/4 bg-blue-600 rounded-full" />
            </div>
            <span className="text-3xs text-slate-500 w-16 text-right">Semanas 1-4</span>
          </div>

          <div className="flex items-center gap-2">
            <span className="w-28 text-2xs font-semibold text-slate-700 truncate">Plan de Acción y Recurso</span>
            <div className="flex-1 bg-slate-100 rounded-full h-3 overflow-hidden flex">
              <div className="w-1/4" />
              <div className="w-1/4 bg-amber-500 rounded-full" />
            </div>
            <span className="text-3xs text-slate-500 w-16 text-right">Semanas 5-8</span>
          </div>

          <div className="flex items-center gap-2">
            <span className="w-28 text-2xs font-semibold text-slate-700 truncate">Ejecución y Producción</span>
            <div className="flex-1 bg-slate-100 rounded-full h-3 overflow-hidden flex">
              <div className="w-2/4" />
              <div className="w-1/4 bg-rose-500 rounded-full" />
            </div>
            <span className="text-3xs text-slate-500 w-16 text-right">Semanas 9-16</span>
          </div>

          <div className="flex items-center gap-2">
            <span className="w-28 text-2xs font-semibold text-slate-700 truncate">Evaluación y Socialización</span>
            <div className="flex-1 bg-slate-100 rounded-full h-3 overflow-hidden flex">
              <div className="w-3/4" />
              <div className="w-1/4 bg-emerald-500 rounded-full" />
            </div>
            <span className="text-3xs text-slate-500 w-16 text-right">Semanas 17-20</span>
          </div>
        </div>
      </Card>

      {/* Operational Checklist */}
      <div className="p-2.5 rounded-lg bg-slate-100 flex items-center justify-between text-xs text-slate-700">
        <div className="flex items-center gap-2">
          <Zap className="w-4 h-4 text-amber-500 shrink-0" />
          <span><strong>Regla de oro:</strong> Cada miembro del equipo debe tener una tarea y responsabilidad específica.</span>
        </div>
        <span className="text-2xs text-slate-500 font-semibold hidden sm:inline">Capítulo II</span>
      </div>
    </SlideShell>
  );
};
