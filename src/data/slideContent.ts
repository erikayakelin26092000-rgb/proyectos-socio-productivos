import {
  Award,
  Briefcase,
  CheckCircle2,
  Compass,
  Globe,
  GraduationCap,
  HeartHandshake,
  Layers,
  Scale,
  TrendingUp,
  Users,
  type LucideIcon,
} from 'lucide-react';

/**
 * Educational content for the slides. It lives outside the components so the
 * presentation layer can be reordered or restyled without touching the copy.
 */

export interface Pillar {
  title: string;
  tag: string;
  color: string;
  accent: string;
  desc: string;
  example: string;
}

export interface Law {
  name: string;
  year: string;
  content: string;
  color: string;
}

export interface Principle {
  title: string;
  desc: string;
  icon: LucideIcon;
  color: string;
}

export interface Phase {
  step: number;
  title: string;
  focus: string;
  action: string;
}

export interface Scope {
  title: string;
  badge: string;
  icon: LucideIcon;
  color: string;
  iconBg: string;
  content: string;
}

export type FodaKey = 'F' | 'O' | 'D' | 'A';

export interface FodaBlock {
  title: string;
  color: string;
  border: string;
  items: string[];
}

export interface Moment {
  code: string;
  title: string;
  subtitle: string;
  color: string;
  accent: string;
  desc: string;
  example: string;
}

export const PILLARS: Pillar[] = [
  {
    title: 'Carácter Integrador',
    tag: 'Conecta Saberes',
    color: 'border-blue-500 bg-blue-50/70 text-blue-900',
    accent: 'text-blue-600 bg-blue-100',
    desc: 'Articula conocimientos científicos, matemáticos, históricos y del lenguaje en torno a la solución de un problema real.',
    example:
      'Ej: Un huerto escolar une Biología (plantas), Química (abonos orgánicos) y Matemática (medidas y costos).',
  },
  {
    title: 'Carácter Productivo',
    tag: 'Genera Valor Tangible',
    color: 'border-amber-500 bg-amber-50/70 text-amber-900',
    accent: 'text-amber-600 bg-amber-100',
    desc: 'No es solo teoría: genera un bien útil (alimento, artefacto), un servicio (taller, reparación) o un proceso social comprobable.',
    example: 'Ej: Elaboración de jabones ecológicos, software de biblioteca o biofertilizante embotellado.',
  },
  {
    title: 'Carácter Comunitario',
    tag: 'Nace de la Gente',
    color: 'border-rose-500 bg-rose-50/70 text-rose-900',
    accent: 'text-rose-600 bg-rose-100',
    desc: 'Surge del diagnóstico participativo con los vecinos, el Consejo Comunal o la comunidad educativa del plantel.',
    example:
      'Ej: No es lo que se te ocurra en casa, sino lo que tu comunidad realmente necesita y prioriza.',
  },
];

export const LAWS: Law[] = [
  {
    name: 'Ley Orgánica de Educación (LOE)',
    year: '2009',
    color: 'border-blue-600 bg-blue-50/50',
    content:
      "Establece la educación como derecho humano y deber social fundamental. Orienta la formación integral, crítica y el principio del 'trabajo liberador' vinculado a la comunidad.",
  },
  {
    name: 'Lineamientos Oficiales MPPE',
    year: 'Vigentes',
    color: 'border-amber-500 bg-amber-50/50',
    content:
      'Regulan la elaboración, acompañamiento tutorial y socialización de los Proyectos Socioproductivos como requisito sine qua non para el título de Bachiller.',
  },
  {
    name: 'Currículo Nacional Bolivariano',
    year: '2007',
    color: 'border-emerald-600 bg-emerald-50/50',
    content:
      'Define los 6 ejes transversales: Ambiente y salud integral, Interculturalidad, Derechos Humanos, Tecnologías de la Información, Trabajo liberador y Soberanía nacional.',
  },
  {
    name: 'Resoluciones Ministeriales Periódicas',
    year: 'Anual',
    color: 'border-rose-600 bg-rose-50/50',
    content:
      'Establecen las pautas específicas de evaluación continua, lapsos de entrega y comisiones técnicas evaluadoras en cada Liceo Bolivariano del país.',
  },
];

export const PRINCIPLES: Principle[] = [
  {
    title: 'Participativos',
    desc: 'Involucran a estudiantes, docentes, familias y vecinos de la comunidad.',
    icon: Users,
    color: 'text-blue-600 bg-blue-100',
  },
  {
    title: 'Contextualizados',
    desc: 'Responden a la realidad física, cultural y productiva del entorno escolar.',
    icon: Compass,
    color: 'text-emerald-600 bg-emerald-100',
  },
  {
    title: 'Transformadores',
    desc: 'Generan mejoras verificables en la calidad de vida comunitaria.',
    icon: TrendingUp,
    color: 'text-purple-600 bg-purple-100',
  },
  {
    title: 'Productivos',
    desc: 'Crean un bien tangible o servicio concreto con valor de uso social.',
    icon: Award,
    color: 'text-amber-600 bg-amber-100',
  },
  {
    title: 'Integradores',
    desc: 'Unen varias materias escolares en un mismo objetivo práctico.',
    icon: Layers,
    color: 'text-indigo-600 bg-indigo-100',
  },
  {
    title: 'Flexibles',
    desc: 'Se ajustan a los ritmos, recursos e imprevistos del grupo escolar.',
    icon: CheckCircle2,
    color: 'text-rose-600 bg-rose-100',
  },
  {
    title: 'Evaluables',
    desc: 'Autoevaluación, coevaluación en equipo y heteroevaluación docente.',
    icon: Scale,
    color: 'text-cyan-600 bg-cyan-100',
  },
  {
    title: 'Socializadores',
    desc: 'Los resultados se comparten en asamblea pública o feria comunal.',
    icon: Globe,
    color: 'text-green-600 bg-green-100',
  },
];

export const PHASES: Phase[] = [
  {
    step: 1,
    title: 'Diagnóstico Participativo',
    focus: '¿Qué pasa en la comunidad?',
    action: 'Asambleas, encuestas, FODA y jerarquización del problema prioritario.',
  },
  {
    step: 2,
    title: 'Planificación',
    focus: '¿Cómo lo vamos a resolver?',
    action: 'Objetivos (SMART), plan de acción, cronograma de actividades y presupuesto.',
  },
  {
    step: 3,
    title: 'Ejecución y Producción',
    focus: '¡Manos a la obra!',
    action: 'Fabricación del bien, prestación del servicio, bitácora y registro fotográfico.',
  },
  {
    step: 4,
    title: 'Evaluación y Socialización',
    focus: '¿Qué logramos y aprendimos?',
    action:
      'Autoevaluación, coevaluación y entrega comunal en acto público con acta firmada.',
  },
];

export const SCOPES: Scope[] = [
  {
    title: 'Alcance Formativo',
    badge: 'Desarrollo Personal',
    icon: GraduationCap,
    color: 'border-rose-500 bg-rose-50/50 text-rose-900',
    iconBg: 'bg-rose-100 text-rose-700',
    content:
      'Desarrolla pensamiento crítico, oratoria, liderazgo, capacidad de resolver problemas reales, trabajo cooperativo y valores de solidaridad y empatía.',
  },
  {
    title: 'Alcance Comunitario',
    badge: 'Bienestar Colectivo',
    icon: HeartHandshake,
    color: 'border-amber-500 bg-amber-50/50 text-amber-900',
    iconBg: 'bg-amber-100 text-amber-700',
    content:
      'Aporta soluciones palpables a problemas de salud, ambiente, alimentación, servicios, cultura o tecnología en el territorio del liceo y su punto y círculo.',
  },
  {
    title: 'Alcance Productivo',
    badge: 'Economía Comunal',
    icon: Briefcase,
    color: 'border-blue-500 bg-blue-50/50 text-blue-900',
    iconBg: 'bg-blue-100 text-blue-700',
    content:
      'Crea bienes tangibles (hortalizas, abono, jabones, fanzines) o servicios (alfabetización digital, reparación) que generan valor social y soberanía.',
  },
  {
    title: 'Alcance Evaluativo',
    badge: 'Requisito de Grado',
    icon: Award,
    color: 'border-emerald-500 bg-emerald-50/50 text-emerald-900',
    iconBg: 'bg-emerald-100 text-emerald-700',
    content:
      'Es indispensable para optar al título de Bachiller. Evalúa el proceso continuo, la calidad del producto final y la defensa en la socialización.',
  },
];

export const FODA: Record<FodaKey, FodaBlock> = {
  F: {
    title: 'Fortalezas (Internas del Liceo y Estudiantes)',
    color: 'bg-emerald-500 text-white',
    border: 'border-emerald-500',
    items: [
      'Estudiantes motivados con talentos en ciencias, dibujo, oratoria o computación.',
      'Docentes especialistas con disposición a asesorar técnicamente.',
      'Espacios físicos disponibles en el liceo (patios, canteros, salones o talleres).',
    ],
  },
  O: {
    title: 'Oportunidades (Externas de la Comunidad)',
    color: 'bg-blue-500 text-white',
    border: 'border-blue-500',
    items: [
      'Consejo Comunal activo dispuesto a apoyar con cartas aval y espacios.',
      'Presencia de bodegas, ambulatorios o abuelos con saberes ancestrales.',
      'Necesidad urgente y evidente que nadie ha atendido aún en la zona.',
    ],
  },
  D: {
    title: 'Debilidades (Internas del Equipo)',
    color: 'bg-amber-500 text-white',
    border: 'border-amber-500',
    items: [
      'Falta de presupuesto inicial para compra de materiales costosos.',
      'Poco conocimiento técnico previo en ciertas herramientas (requiere capacitación).',
      'Dificultades de coordinación de horarios entre los compañeros de equipo.',
    ],
  },
  A: {
    title: 'Amenazas (Externas del Entorno)',
    color: 'bg-rose-500 text-white',
    border: 'border-rose-500',
    items: [
      'Interrupciones de servicios públicos (agua, electricidad, transporte).',
      'Clima extremo (lluvias intensas o sequía para proyectos agrícolas).',
      'Riesgos de seguridad en horarios nocturnos en el vecindario.',
    ],
  },
};

export const MOMENTS: Moment[] = [
  {
    code: 'P',
    title: 'Práctica',
    subtitle: 'Aprender Haciendo',
    color: 'border-blue-500 bg-blue-50 text-blue-900',
    accent: 'bg-blue-600 text-white',
    desc: 'El estudiante no empieza con definiciones abstractas: actúa sobre la realidad concreta. Observa la comunidad, mide el terreno, dialoga con los vecinos y experimenta.',
    example:
      'Ej: Salir con el docente a medir el pH del agua o entrevistar a los vecinos sobre sus necesidades.',
  },
  {
    code: 'T',
    title: 'Teoría',
    subtitle: 'Saber por qué Ocurre',
    color: 'border-amber-500 bg-amber-50 text-amber-900',
    accent: 'bg-amber-500 text-white',
    desc: 'Investiga y conecta lo observado con las asignaturas del liceo: leyes de la Física, procesos químicos, ecosistemas biológicos, historia local y cálculos matemáticos.',
    example:
      'Ej: Explicar mediante la fotosíntesis y el ciclo del nitrógeno por qué las plantas crecen con el compostaje.',
  },
  {
    code: 'V',
    title: 'Valoración',
    subtitle: 'Reflexión Ética y Crítica',
    color: 'border-purple-500 bg-purple-50 text-purple-900',
    accent: 'bg-purple-600 text-white',
    desc: 'El equipo juzga el impacto ético y social: ¿es justo?, ¿a quién beneficia?, ¿cuida el ambiente?, ¿fomenta la soberanía nacional o la dependencia?',
    example:
      'Ej: Cuestionar el uso de pesticidas tóxicos frente a biopreparados ecológicos hechos en casa.',
  },
  {
    code: 'Pr',
    title: 'Producción',
    subtitle: 'Creación Tangible',
    color: 'border-emerald-500 bg-emerald-50 text-emerald-900',
    accent: 'bg-emerald-600 text-white',
    desc: 'El resultado palpable y útil: el bien terminado, el sistema instalado, el software programado, el libro publicado o la jornada comunitaria realizada.',
    example:
      'Ej: Cosecha de 15kg de hortalizas o 50 paquetes de abono orgánico listos para distribución.',
  },
];

export const GOLDEN_RULES: string[] = [
  'Elegir un problema real que entusiasme genuinamente al equipo.',
  'Trabajar de forma cooperativa sin dejar la carga a un solo compañero.',
  'Llevar la bitácora al día con firmas y fotografías semanales.',
  'Vincular la teoría de las materias con la práctica comunitaria.',
  'Rendir cuentas públicas con honestidad y amor a la comunidad.',
  'Verificar en el liceo la resolución y cronograma ministerial vigente.',
];
