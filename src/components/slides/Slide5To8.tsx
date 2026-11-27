import React, { useState } from 'react';
import { 
  FileCheck2, CheckCircle2, Clock, 
  Search, Target, Award, HeartHandshake,
  GraduationCap, Briefcase, Zap,
  Lightbulb
} from 'lucide-react';

interface SlideProps {
  onNext?: () => void;
  onOpenIdeas?: () => void;
  onOpenGuide?: () => void;
}

export const Slide5Estructura: React.FC<SlideProps> = ({ onOpenGuide }) => {
  const [activePhaseIndex, setActivePhaseIndex] = useState<number>(0);

  const phases = [
    {
      step: 1,
      title: "Diagnóstico Participativo",
      focus: "¿Qué pasa en la comunidad?",
      action: "Asambleas, encuestas, FODA y jerarquización del problema prioritario."
    },
    {
      step: 2,
      title: "Planificación",
      focus: "¿Cómo lo vamos a resolver?",
      action: "Objetivos (SMART), plan de acción, cronograma de actividades y presupuesto."
    },
    {
      step: 3,
      title: "Ejecución y Producción",
      focus: "¡Manos a la obra!",
      action: "Fabricación del bien, prestación del servicio, bitácora y registro fotográfico."
    },
    {
      step: 4,
      title: "Evaluación y Socialización",
      focus: "¿Qué logramos y aprendimos?",
      action: "Autoevaluación, coevaluación y entrega comunal en acto público con acta firmada."
    }
  ];

  return (
    <div className="h-full flex flex-col justify-between space-y-4">
      {/* 4 Phases Timeline Bar */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
        {phases.map((ph, idx) => (
          <div
            key={idx}
            onClick={() => setActivePhaseIndex(idx)}
            className={`p-3 rounded-xl border-2 transition-all cursor-pointer flex flex-col justify-between ${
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
              <span className="text-[10px] font-bold opacity-75 uppercase">Fase 0{ph.step}</span>
            </div>
            <h4 className="font-bold text-xs leading-snug">{ph.title}</h4>
            <span className={`text-[10px] mt-1 font-medium ${activePhaseIndex === idx ? 'text-amber-200' : 'text-slate-500'}`}>
              {ph.focus}
            </span>
          </div>
        ))}
      </div>

      {/* Selected Phase Highlight Banner */}
      <div className="p-3 rounded-xl bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 flex items-center gap-3">
        <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-black text-sm shrink-0">
          {phases[activePhaseIndex].step}
        </div>
        <div>
          <span className="text-xs font-bold text-blue-900 uppercase tracking-wide">
            Enfoque de la Fase {phases[activePhaseIndex].step}: {phases[activePhaseIndex].title}
          </span>
          <p className="text-xs text-blue-800">{phases[activePhaseIndex].action}</p>
        </div>
      </div>

      {/* Two Dimensions Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {/* Formal Document Column */}
        <div className="p-4 rounded-xl bg-white border border-slate-200 shadow-xs space-y-2">
          <div className="flex items-center justify-between">
            <h4 className="font-bold text-sm text-slate-900 flex items-center gap-1.5">
              <FileCheck2 className="w-4 h-4 text-blue-600" />
              Estructura del Informe Escrito
            </h4>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-100 text-blue-800">
              Formato Académico
            </span>
          </div>
          <p className="text-xs text-slate-500">
            Cada equipo consigna un documento encuadernado o digital que contiene:
          </p>
          <div className="grid grid-cols-2 gap-1.5 text-[11px] text-slate-700">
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
        </div>

        {/* Pedagogical Components */}
        <div className="p-4 rounded-xl bg-white border border-slate-200 shadow-xs space-y-2">
          <div className="flex items-center justify-between">
            <h4 className="font-bold text-sm text-slate-900 flex items-center gap-1.5">
              <GraduationCap className="w-4 h-4 text-amber-600" />
              Componentes Pedagógicos
            </h4>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-100 text-amber-800">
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
        </div>
      </div>
    </div>
  );
};

export const Slide6Alcances: React.FC<SlideProps> = () => {
  const scopes = [
    {
      title: "Alcance Formativo",
      badge: "Desarrollo Personal",
      icon: GraduationCap,
      color: "border-rose-500 bg-rose-50/50 text-rose-900",
      iconBg: "bg-rose-100 text-rose-700",
      content: "Desarrolla pensamiento crítico, oratoria, liderazgo, capacidad de resolver problemas reales, trabajo cooperativo y valores de solidaridad y empatía."
    },
    {
      title: "Alcance Comunitario",
      badge: "Bienestar Colectivo",
      icon: HeartHandshake,
      color: "border-amber-500 bg-amber-50/50 text-amber-900",
      iconBg: "bg-amber-100 text-amber-700",
      content: "Aporta soluciones palpables a problemas de salud, ambiente, alimentación, servicios, cultura o tecnología en el territorio del liceo y su punto y círculo."
    },
    {
      title: "Alcance Productivo",
      badge: "Economía Comunal",
      icon: Briefcase,
      color: "border-blue-500 bg-blue-50/50 text-blue-900",
      iconBg: "bg-blue-100 text-blue-700",
      content: "Crea bienes tangibles (hortalizas, abono, jabones, fanzines) o servicios (alfabetización digital, reparación) que generan valor social y soberanía."
    },
    {
      title: "Alcance Evaluativo",
      badge: "Requisito de Grado",
      icon: Award,
      color: "border-emerald-500 bg-emerald-50/50 text-emerald-900",
      iconBg: "bg-emerald-100 text-emerald-700",
      content: "Es indispensable para optar al título de Bachiller. Evalúa el proceso continuo, la calidad del producto final y la defensa en la socialización."
    }
  ];

  return (
    <div className="h-full flex flex-col justify-between space-y-4">
      {/* 4 Quadrants Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
        {scopes.map((sc, idx) => {
          const IconComponent = sc.icon;
          return (
            <div key={idx} className={`p-4 rounded-xl border-l-4 ${sc.color} bg-white shadow-xs space-y-1.5`}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className={`w-8 h-8 rounded-lg ${sc.iconBg} flex items-center justify-center shrink-0`}>
                    <IconComponent className="w-4 h-4" />
                  </div>
                  <h4 className="font-bold text-sm text-slate-800">{sc.title}</h4>
                </div>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-700">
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
    </div>
  );
};

export const Slide7Fase1Diagnostico: React.FC<SlideProps> = () => {
  const [fodaTab, setFodaTab] = useState<'F' | 'O' | 'D' | 'A'>('F');

  const fodaData = {
    F: {
      title: "Fortalezas (Internas del Liceo y Estudiantes)",
      color: "bg-emerald-500 text-white",
      border: "border-emerald-500",
      items: [
        "Estudiantes motivados con talentos en ciencias, dibujo, oratoria o computación.",
        "Docentes especialistas con disposición a asesorar técnicamente.",
        "Espacios físicos disponibles en el liceo (patios, canteros, salones o talleres)."
      ]
    },
    O: {
      title: "Oportunidades (Externas de la Comunidad)",
      color: "bg-blue-500 text-white",
      border: "border-blue-500",
      items: [
        "Consejo Comunal activo dispuesto a apoyar con cartas aval y espacios.",
        "Presencia de bodegas, ambulatorios o abuelos con saberes ancestrales.",
        "Necesidad urgente y evidente que nadie ha atendido aún en la zona."
      ]
    },
    D: {
      title: "Debilidades (Internas del Equipo)",
      color: "bg-amber-500 text-white",
      border: "border-amber-500",
      items: [
        "Falta de presupuesto inicial para compra de materiales costosos.",
        "Poco conocimiento técnico previo en ciertas herramientas (requiere capacitación).",
        "Dificultades de coordinación de horarios entre los compañeros de equipo."
      ]
    },
    A: {
      title: "Amenazas (Externas del Entorno)",
      color: "bg-rose-500 text-white",
      border: "border-rose-500",
      items: [
        "Interrupciones de servicios públicos (agua, electricidad, transporte).",
        "Clima extremo (lluvias intensas o sequía para proyectos agrícolas).",
        "Riesgos de seguridad en horarios nocturnos en el vecindario."
      ]
    }
  };

  return (
    <div className="h-full flex flex-col justify-between space-y-4">
      {/* Phase Badge & Description */}
      <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-xl border border-blue-200">
        <div className="w-12 h-12 rounded-xl bg-blue-600 text-white flex flex-col items-center justify-center font-black shrink-0 shadow-sm">
          <span className="text-xs leading-none">FASE</span>
          <span className="text-xl leading-none">01</span>
        </div>
        <div>
          <h4 className="font-bold text-sm text-blue-900">Reconocer la realidad del entorno</h4>
          <p className="text-xs text-blue-800">
            El punto de partida de todo buen proyecto: no se inventa desde el pupitre, se diagnostica directamente con la comunidad mediante encuestas y asambleas.
          </p>
        </div>
      </div>

      {/* Interactive SWOT (FODA) Simulator */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-xs p-3.5 space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
            <Search className="w-3.5 h-3.5 text-blue-600" />
            Herramienta Central: Matriz FODA para Estudiantes
          </span>
          <span className="text-[10px] text-slate-400">Haz clic en cada cuadrante:</span>
        </div>

        {/* Quadrant Selector Tabs */}
        <div className="grid grid-cols-4 gap-1.5">
          {(['F', 'O', 'D', 'A'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setFodaTab(tab)}
              className={`py-1.5 px-2 rounded-lg font-bold text-xs transition-all ${
                fodaTab === tab
                  ? fodaData[tab].color + ' shadow-xs scale-102'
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
        <div className={`p-3 rounded-lg border-2 ${fodaData[fodaTab].border} bg-slate-50/70 space-y-1.5 min-h-[90px]`}>
          <h5 className="font-bold text-xs text-slate-800">{fodaData[fodaTab].title}</h5>
          <ul className="space-y-1 text-xs text-slate-600">
            {fodaData[fodaTab].items.map((item, idx) => (
              <li key={idx} className="flex items-start gap-1.5">
                <span className="text-blue-600 font-bold shrink-0">•</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Actions and Expected Deliverables Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
        <div className="p-3 rounded-xl bg-white border border-slate-200 space-y-1.5">
          <h5 className="font-bold text-blue-900 flex items-center gap-1">
            <Target className="w-3.5 h-3.5 text-blue-600" /> Acciones Clave en la Fase 1
          </h5>
          <ul className="space-y-1 text-slate-600">
            <li>✓ Conversatorios con vecinos y voceros comunales.</li>
            <li>✓ Aplicación de entrevistas breves y encuestas.</li>
            <li>✓ Observación directa y levantamiento de fotos del problema.</li>
            <li>✓ Jerarquización del problema mediante matriz de impacto.</li>
          </ul>
        </div>

        <div className="p-3 rounded-xl bg-white border border-slate-200 space-y-1.5">
          <h5 className="font-bold text-amber-900 flex items-center gap-1">
            <Award className="w-3.5 h-3.5 text-amber-600" /> Productos a Entregar (Capítulo I)
          </h5>
          <ul className="space-y-1 text-slate-600">
            <li>✓ Reseña histórica y geográfica de la comunidad.</li>
            <li>✓ Matriz FODA redactada e interpretada.</li>
            <li>✓ Justificación clara: ¿por qué este proyecto y no otro?</li>
            <li>✓ Identificación de los beneficiarios directos e indirectos.</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export const Slide8Fase2Planificacion: React.FC<SlideProps> = () => {
  return (
    <div className="h-full flex flex-col justify-between space-y-4">
      {/* Header Banner */}
      <div className="flex items-center gap-3 p-3 bg-amber-50 rounded-xl border border-amber-200">
        <div className="w-12 h-12 rounded-xl bg-amber-500 text-white flex flex-col items-center justify-center font-black shrink-0 shadow-sm">
          <span className="text-xs leading-none">FASE</span>
          <span className="text-xl leading-none">02</span>
        </div>
        <div>
          <h4 className="font-bold text-sm text-amber-900">Planificación del Proyecto</h4>
          <p className="text-xs text-amber-800">
            Diseñar la hoja de ruta con precisión milimétrica: objetivos SMART, plan de actividades, cronograma en semanas, roles del equipo y recursos.
          </p>
        </div>
      </div>

      {/* Objective Formula Visual Banner */}
      <div className="p-3 rounded-xl bg-slate-900 text-white shadow-sm space-y-1.5">
        <span className="text-[10px] font-bold text-amber-400 uppercase tracking-widest flex items-center gap-1">
          <Lightbulb className="w-3.5 h-3.5" /> La Fórmula Mágica del Objetivo General
        </span>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 text-center text-xs">
          <div className="p-1.5 rounded bg-white/10 border border-white/10">
            <span className="text-amber-300 font-bold block text-[11px]">1. Verbo en Infinitivo</span>
            <span className="text-slate-300 text-[10px]">Diseñar, Elaborar, Instalar</span>
          </div>
          <div className="p-1.5 rounded bg-white/10 border border-white/10">
            <span className="text-amber-300 font-bold block text-[11px]">2. El Qué (Producto)</span>
            <span className="text-slate-300 text-[10px]">un huerto agroecológico</span>
          </div>
          <div className="p-1.5 rounded bg-white/10 border border-white/10">
            <span className="text-amber-300 font-bold block text-[11px]">3. El Cómo (Estrategia)</span>
            <span className="text-slate-300 text-[10px]">mediante canteros reciclados</span>
          </div>
          <div className="p-1.5 rounded bg-white/10 border border-white/10">
            <span className="text-amber-300 font-bold block text-[11px]">4. El Para Qué</span>
            <span className="text-slate-300 text-[10px]">para abastecer el comedor</span>
          </div>
        </div>
      </div>

      {/* Gantt Timeline Mockup */}
      <div className="bg-white rounded-xl border border-slate-200 p-3 shadow-xs space-y-2">
        <div className="flex items-center justify-between">
          <span className="font-bold text-xs text-slate-800 flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-blue-600" />
            Ejemplo de Cronograma de Actividades (Gantt)
          </span>
          <span className="text-[10px] text-slate-500 font-semibold">1er, 2do y 3er Lapso</span>
        </div>

        <div className="space-y-1.5 text-xs">
          <div className="flex items-center gap-2">
            <span className="w-28 text-[11px] font-semibold text-slate-700 truncate">Diagnóstico y FODA</span>
            <div className="flex-1 bg-slate-100 rounded-full h-3 overflow-hidden flex">
              <div className="w-1/4 bg-blue-600 rounded-full" />
            </div>
            <span className="text-[10px] text-slate-500 w-16 text-right">Semanas 1-4</span>
          </div>

          <div className="flex items-center gap-2">
            <span className="w-28 text-[11px] font-semibold text-slate-700 truncate">Plan de Acción y Recurso</span>
            <div className="flex-1 bg-slate-100 rounded-full h-3 overflow-hidden flex">
              <div className="w-1/4" />
              <div className="w-1/4 bg-amber-500 rounded-full" />
            </div>
            <span className="text-[10px] text-slate-500 w-16 text-right">Semanas 5-8</span>
          </div>

          <div className="flex items-center gap-2">
            <span className="w-28 text-[11px] font-semibold text-slate-700 truncate">Ejecución y Producción</span>
            <div className="flex-1 bg-slate-100 rounded-full h-3 overflow-hidden flex">
              <div className="w-2/4" />
              <div className="w-1/4 bg-rose-500 rounded-full" />
            </div>
            <span className="text-[10px] text-slate-500 w-16 text-right">Semanas 9-16</span>
          </div>

          <div className="flex items-center gap-2">
            <span className="w-28 text-[11px] font-semibold text-slate-700 truncate">Evaluación y Socialización</span>
            <div className="flex-1 bg-slate-100 rounded-full h-3 overflow-hidden flex">
              <div className="w-3/4" />
              <div className="w-1/4 bg-emerald-500 rounded-full" />
            </div>
            <span className="text-[10px] text-slate-500 w-16 text-right">Semanas 17-20</span>
          </div>
        </div>
      </div>

      {/* Operational Checklist */}
      <div className="p-2.5 rounded-lg bg-slate-100 flex items-center justify-between text-xs text-slate-700">
        <div className="flex items-center gap-2">
          <Zap className="w-4 h-4 text-amber-500 shrink-0" />
          <span><strong>Regla de oro:</strong> Cada miembro del equipo debe tener una tarea y responsabilidad específica.</span>
        </div>
        <span className="text-[11px] text-slate-500 font-semibold hidden sm:inline">Capítulo II</span>
      </div>
    </div>
  );
};
