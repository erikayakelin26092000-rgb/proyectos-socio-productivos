import React, { useState } from 'react';
import { 
  Sparkles, Award, GraduationCap, Users, Layers, 
  BookOpen, Scale, CheckCircle2,
  TrendingUp, Globe, Compass, ShieldCheck,
  Play, FileText
} from 'lucide-react';

interface SlideProps {
  onNext?: () => void;
  onOpenIdeas?: () => void;
  onOpenGuide?: () => void;
}

export const Slide1Cover: React.FC<SlideProps> = ({ onNext, onOpenIdeas, onOpenGuide }) => {
  return (
    <div className="relative h-full flex flex-col justify-between overflow-hidden rounded-2xl bg-gradient-to-br from-slate-900 via-blue-950 to-indigo-950 text-white p-6 md:p-10 shadow-2xl border border-blue-800/40">
      {/* Background glow and subtle patterns */}
      <div className="absolute -top-32 -right-32 w-96 h-96 bg-amber-400/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-red-600/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(#ffffff0a_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none opacity-40" />

      {/* Top Banner Tag */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-400/15 border border-amber-400/30 text-amber-300 text-xs md:text-sm font-semibold tracking-wider uppercase backdrop-blur-md">
          <Sparkles className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
          Educación Media General y Técnica · MPPE
        </div>
        <div className="flex items-center gap-2 text-xs text-blue-200/80 bg-white/5 px-3 py-1.5 rounded-full border border-white/10 backdrop-blur-sm">
          <GraduationCap className="w-3.5 h-3.5 text-amber-300" />
          <span>5to Año de Bachillerato</span>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 my-auto items-center py-4">
        <div className="lg:col-span-7 space-y-4">
          <div className="space-y-2">
            <span className="inline-block text-amber-400 font-bold text-xs md:text-sm tracking-widest uppercase">
              Orientación Pedagógica Institucional
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-none">
              Proyectos <br className="hidden sm:inline" />
              <span className="bg-gradient-to-r from-amber-300 via-yellow-400 to-amber-500 bg-clip-text text-transparent">
                Socioproductivos
              </span>
            </h1>
          </div>

          <p className="text-base sm:text-lg text-blue-100/90 max-w-xl font-normal leading-relaxed">
            Una estrategia pedagógica transformadora para la formación integral del nuevo republicano y republicana. 
            Aprende haciendo y transforma tu comunidad.
          </p>

          <div className="pt-2 flex flex-wrap gap-3">
            <button
              onClick={onNext}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-amber-400 to-yellow-500 text-slate-950 font-bold text-sm shadow-lg shadow-amber-400/20 hover:brightness-110 active:scale-95 transition-all"
            >
              <Play className="w-4 h-4 fill-current" />
              Comenzar Presentación
            </button>
            <button
              onClick={onOpenIdeas}
              className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-white/10 hover:bg-white/15 text-white font-medium text-sm border border-white/15 backdrop-blur-md transition-all"
            >
              <Sparkles className="w-4 h-4 text-amber-300" />
              Generador de Ideas
            </button>
            <button
              onClick={onOpenGuide}
              className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-blue-600/30 hover:bg-blue-600/50 text-blue-200 hover:text-white font-medium text-sm border border-blue-400/30 backdrop-blur-md transition-all"
            >
              <FileText className="w-4 h-4 text-blue-300" />
              Estructura del Informe
            </button>
          </div>
        </div>

        {/* Right Hero Image Card */}
        <div className="lg:col-span-5">
          <div className="relative rounded-2xl overflow-hidden shadow-2xl border-2 border-amber-400/30 group">
            <img 
              src="/images/hero-psp.jpg" 
              alt="Estudiantes trabajando en proyectos socioproductivos" 
              className="w-full h-56 sm:h-64 lg:h-72 object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/30 to-transparent" />
            <div className="absolute bottom-3 left-3 right-3 p-3 rounded-xl bg-slate-900/80 backdrop-blur-md border border-white/10 text-xs">
              <p className="font-semibold text-amber-300 flex items-center gap-1.5">
                <Award className="w-3.5 h-3.5" /> Requisito de Grado Obligatorio
              </p>
              <p className="text-slate-300 mt-0.5 text-[11px] leading-tight">
                Exigido por el MPPE para optar al título de Bachiller o Bachillera de la República.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Badges */}
      <div className="relative z-10 pt-4 border-t border-blue-800/40 grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
        <div className="p-2.5 rounded-xl bg-white/5 border border-white/10">
          <span className="block text-amber-300 font-extrabold text-lg leading-tight">4 Fases</span>
          <span className="text-[11px] text-blue-200">Metodológicas</span>
        </div>
        <div className="p-2.5 rounded-xl bg-white/5 border border-white/10">
          <span className="block text-amber-300 font-extrabold text-lg leading-tight">1 Año</span>
          <span className="text-[11px] text-blue-200">Escolar Completo</span>
        </div>
        <div className="p-2.5 rounded-xl bg-white/5 border border-white/10">
          <span className="block text-amber-300 font-extrabold text-lg leading-tight">3 Actores</span>
          <span className="text-[11px] text-blue-200">Liceo, Alumno y Comuna</span>
        </div>
        <div className="p-2.5 rounded-xl bg-white/5 border border-white/10">
          <span className="block text-amber-300 font-extrabold text-lg leading-tight">100%</span>
          <span className="text-[11px] text-blue-200">Impacto Comunitario</span>
        </div>
      </div>
    </div>
  );
};

export const Slide2QueSon: React.FC<SlideProps> = () => {
  const [selectedPillar, setSelectedPillar] = useState<number>(0);

  const pillars = [
    {
      title: "Carácter Integrador",
      tag: "Conecta Saberes",
      color: "border-blue-500 bg-blue-50/70 text-blue-900",
      accent: "text-blue-600 bg-blue-100",
      desc: "Articula conocimientos científicos, matemáticos, históricos y del lenguaje en torno a la solución de un problema real.",
      example: "Ej: Un huerto escolar une Biología (plantas), Química (abonos orgánicos) y Matemática (medidas y costos)."
    },
    {
      title: "Carácter Productivo",
      tag: "Genera Valor Tangible",
      color: "border-amber-500 bg-amber-50/70 text-amber-900",
      accent: "text-amber-600 bg-amber-100",
      desc: "No es solo teoría: genera un bien útil (alimento, artefacto), un servicio (taller, reparación) o un proceso social comprobable.",
      example: "Ej: Elaboración de jabones ecológicos, software de biblioteca o biofertilizante embotellado."
    },
    {
      title: "Carácter Comunitario",
      tag: "Nace de la Gente",
      color: "border-rose-500 bg-rose-50/70 text-rose-900",
      accent: "text-rose-600 bg-rose-100",
      desc: "Surge del diagnóstico participativo con los vecinos, el Consejo Comunal o la comunidad educativa del plantel.",
      example: "Ej: No es lo que se te ocurra en casa, sino lo que tu comunidad realmente necesita y prioriza."
    }
  ];

  return (
    <div className="h-full flex flex-col justify-between space-y-4">
      {/* Definition Quote Card */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-blue-900 via-indigo-900 to-blue-950 text-white p-5 md:p-6 shadow-md border-l-8 border-amber-400">
        <div className="absolute right-4 -bottom-6 text-white/5 font-serif text-9xl pointer-events-none select-none">“</div>
        <div className="relative z-10 space-y-2">
          <span className="inline-flex items-center gap-1.5 text-amber-300 font-bold text-xs uppercase tracking-wider">
            <BookOpen className="w-3.5 h-3.5" /> Definición Pedagógica MPPE
          </span>
          <p className="text-base sm:text-lg md:text-xl font-medium leading-relaxed italic text-blue-50">
            «Son estrategias pedagógicas integradoras que vinculan los aprendizajes escolares con las necesidades y potencialidades de la comunidad, mediante la planificación y ejecución de acciones productivas que aportan soluciones concretas.»
          </p>
        </div>
      </div>

      {/* Visual Contrast: Traditional vs Socioproductive */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 bg-slate-100/80 p-3 rounded-xl border border-slate-200 text-xs sm:text-sm">
        <div className="flex items-start gap-2.5 p-2.5 rounded-lg bg-white shadow-xs border-l-4 border-slate-400">
          <div className="w-6 h-6 rounded-full bg-slate-100 text-slate-500 flex items-center justify-center font-bold text-xs shrink-0">✕</div>
          <div>
            <span className="font-bold text-slate-700 block">Investigación Tradicional de Aula:</span>
            <p className="text-slate-500 text-xs">Monografía que queda archivada en una carpeta, sin impacto ni beneficio para nadie fuera del aula.</p>
          </div>
        </div>
        <div className="flex items-start gap-2.5 p-2.5 rounded-lg bg-emerald-50/80 shadow-xs border-l-4 border-emerald-500">
          <div className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-xs shrink-0">✓</div>
          <div>
            <span className="font-bold text-emerald-900 block">Proyecto Socioproductivo (PSP):</span>
            <p className="text-emerald-700 text-xs">Transformación real: el saber se convierte en un producto o servicio que mejora la vida de las personas.</p>
          </div>
        </div>
      </div>

      {/* 3 Pillars Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {pillars.map((p, idx) => (
          <div
            key={idx}
            onClick={() => setSelectedPillar(idx)}
            className={`cursor-pointer rounded-xl p-4 border-2 transition-all duration-200 flex flex-col justify-between ${
              selectedPillar === idx ? `${p.color} shadow-md scale-[1.01]` : 'bg-white border-slate-200 hover:border-slate-300'
            }`}
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${p.accent}`}>
                  {p.tag}
                </span>
                <span className="text-xs font-black text-slate-400">0{idx + 1}</span>
              </div>
              <h4 className="font-bold text-sm text-slate-900">{p.title}</h4>
              <p className="text-xs text-slate-600 leading-relaxed">{p.desc}</p>
            </div>
            <div className="mt-3 pt-2 border-t border-slate-200/60 text-[11px] font-medium text-slate-700 italic">
              {p.example}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export const Slide3MarcoLegal: React.FC<SlideProps> = () => {
  const laws = [
    {
      name: "Ley Orgánica de Educación (LOE)",
      year: "2009",
      badge: "Base Jurídica Fundamental",
      color: "border-blue-600 bg-blue-50/50",
      iconColor: "text-blue-600",
      content: "Establece la educación como derecho humano y deber social fundamental. Orienta la formación integral, crítica y el principio del 'trabajo liberador' vinculado a la comunidad."
    },
    {
      name: "Lineamientos Oficiales MPPE",
      year: "Vigentes",
      badge: "Norma de Bachillerato",
      color: "border-amber-500 bg-amber-50/50",
      iconColor: "text-amber-600",
      content: "Regulan la elaboración, acompañamiento tutorial y socialización de los Proyectos Socioproductivos como requisito sine qua non para el título de Bachiller."
    },
    {
      name: "Currículo Nacional Bolivariano",
      year: "2007",
      badge: "Ejes Integradores",
      color: "border-emerald-600 bg-emerald-50/50",
      iconColor: "text-emerald-600",
      content: "Define los 6 ejes transversales: Ambiente y salud integral, Interculturalidad, Derechos Humanos, Tecnologías de la Información, Trabajo liberador y Soberanía nacional."
    },
    {
      name: "Resoluciones Ministeriales Periódicas",
      year: "Anual",
      badge: "Año Escolar en Curso",
      color: "border-rose-600 bg-rose-50/50",
      iconColor: "text-rose-600",
      content: "Establecen las pautas específicas de evaluación continua, lapsos de entrega y comisiones técnicas evaluadoras en cada Liceo Bolivariano del país."
    }
  ];

  return (
    <div className="h-full flex flex-col justify-between space-y-4">
      {/* Intro Box */}
      <div className="bg-slate-900 text-white p-4 rounded-xl flex items-center gap-3 shadow-sm border border-slate-800">
        <Scale className="w-8 h-8 text-amber-400 shrink-0" />
        <div>
          <h4 className="font-bold text-sm text-amber-300">Respaldo Jurídico de la República Bolivariana de Venezuela</h4>
          <p className="text-xs text-slate-300">
            Los proyectos socioproductivos están consagrados por ley para garantizar que cada bachiller egrese con competencias prácticas y conciencia social.
          </p>
        </div>
      </div>

      {/* Law Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {laws.map((law, idx) => (
          <div key={idx} className={`rounded-xl p-3.5 border-l-4 ${law.color} bg-white shadow-xs space-y-1.5`}>
            <div className="flex items-center justify-between">
              <span className="font-bold text-xs text-slate-800">{law.name}</span>
              <span className="text-[11px] font-black px-2 py-0.5 rounded-full bg-slate-100 text-slate-700">
                {law.year}
              </span>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">{law.content}</p>
          </div>
        ))}
      </div>

      {/* Six Integrator Axes Pills */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-3 rounded-xl border border-blue-200/60">
        <span className="text-[11px] font-bold text-blue-900 block mb-1.5 uppercase tracking-wider">
          6 Ejes Integradores del Currículo que debe tocar tu proyecto:
        </span>
        <div className="flex flex-wrap gap-1.5">
          {['Ambiente y Salud', 'Interculturalidad', 'Derechos Humanos y Paz', 'Tecnologías y Comunicación', 'Trabajo Liberador', 'Soberanía y Defensa'].map((eje, i) => (
            <span key={i} className="px-2.5 py-1 rounded-lg bg-white text-blue-800 text-[11px] font-semibold shadow-xs border border-blue-200">
              ✦ {eje}
            </span>
          ))}
        </div>
      </div>

      {/* Warning Tip */}
      <div className="p-2.5 rounded-lg bg-amber-50 border border-amber-300 flex items-center gap-2 text-xs text-amber-900">
        <ShieldCheck className="w-4 h-4 text-amber-600 shrink-0" />
        <span><strong>Consejo para el equipo:</strong> Consulta con tu docente guía la circular interna o resolución específica vigente para el año en curso en tu zona educativa.</span>
      </div>
    </div>
  );
};

export const Slide4Caracteristicas: React.FC<SlideProps> = () => {
  const principles = [
    { title: "Participativos", desc: "Involucran a estudiantes, docentes, familias y vecinos de la comunidad.", icon: Users, color: "text-blue-600 bg-blue-100" },
    { title: "Contextualizados", desc: "Responden a la realidad física, cultural y productiva del entorno escolar.", icon: Compass, color: "text-emerald-600 bg-emerald-100" },
    { title: "Transformadores", desc: "Generan mejoras verificables en la calidad de vida comunitaria.", icon: TrendingUp, color: "text-purple-600 bg-purple-100" },
    { title: "Productivos", desc: "Crean un bien tangible o servicio concreto con valor de uso social.", icon: Award, color: "text-amber-600 bg-amber-100" },
    { title: "Integradores", desc: "Unen varias materias escolares en un mismo objetivo práctico.", icon: Layers, color: "text-indigo-600 bg-indigo-100" },
    { title: "Flexibles", desc: "Se ajustan a los ritmos, recursos e imprevistos del grupo escolar.", icon: CheckCircle2, color: "text-rose-600 bg-rose-100" },
    { title: "Evaluables", desc: "Autoevaluación, coevaluación en equipo y heteroevaluación docente.", icon: Scale, color: "text-cyan-600 bg-cyan-100" },
    { title: "Socializadores", desc: "Los resultados se comparten en asamblea pública o feria comunal.", icon: Globe, color: "text-green-600 bg-green-100" }
  ];

  return (
    <div className="h-full flex flex-col justify-between space-y-4">
      {/* 8 Principles Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5">
        {principles.map((pr, idx) => {
          const IconComponent = pr.icon;
          return (
            <div key={idx} className="p-2.5 rounded-xl bg-white border border-slate-200 hover:border-blue-400 hover:shadow-xs transition-all space-y-1">
              <div className="flex items-center gap-2">
                <div className={`w-7 h-7 rounded-lg ${pr.color} flex items-center justify-center shrink-0`}>
                  <IconComponent className="w-3.5 h-3.5" />
                </div>
                <h4 className="font-bold text-xs text-slate-800">{pr.title}</h4>
              </div>
              <p className="text-[11px] text-slate-500 leading-tight">{pr.desc}</p>
            </div>
          );
        })}
      </div>

      {/* 4 Quantifiable Numbers Banner */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-gradient-to-r from-slate-900 to-blue-950 p-4 rounded-xl text-white shadow-md">
        <div className="text-center border-r border-white/10 last:border-0">
          <span className="block text-2xl md:text-3xl font-black text-amber-400">4</span>
          <span className="text-[11px] text-blue-200 font-semibold uppercase tracking-wider">Fases Clave</span>
          <span className="block text-[10px] text-slate-400">Diagnóstico a Socialización</span>
        </div>
        <div className="text-center border-r border-white/10 last:border-0">
          <span className="block text-2xl md:text-3xl font-black text-amber-400">5</span>
          <span className="text-[11px] text-blue-200 font-semibold uppercase tracking-wider">Momentos</span>
          <span className="block text-[10px] text-slate-400">Práctica, Teoría, Valor...</span>
        </div>
        <div className="text-center border-r border-white/10 last:border-0">
          <span className="block text-2xl md:text-3xl font-black text-amber-400">3</span>
          <span className="text-[11px] text-blue-200 font-semibold uppercase tracking-wider">Actores</span>
          <span className="block text-[10px] text-slate-400">Estudiante, Profe, Pueblo</span>
        </div>
        <div className="text-center last:border-0">
          <span className="block text-2xl md:text-3xl font-black text-amber-400">1</span>
          <span className="text-[11px] text-blue-200 font-semibold uppercase tracking-wider">Año Escolar</span>
          <span className="block text-[10px] text-slate-400">Acompañamiento continuo</span>
        </div>
      </div>

      {/* Bottom Summary Bar */}
      <div className="p-3 rounded-xl bg-blue-50 border border-blue-200 text-xs text-blue-900 flex items-center justify-between">
        <span className="font-semibold">¿Por qué importa esto para ti como estudiante?</span>
        <span className="text-blue-700 text-[11px]">Porque desarrollas liderazgo, empatía y habilidades técnicas reales.</span>
      </div>
    </div>
  );
};
