import type { SlideComponent } from './components/slides/types';
import {
  Slide1Cover,
  Slide2QueSon,
  Slide3MarcoLegal,
  Slide4Caracteristicas,
} from './components/slides/Slide1To4';
import {
  Slide5Estructura,
  Slide6Alcances,
  Slide7Fase1Diagnostico,
  Slide8Fase2Planificacion,
} from './components/slides/Slide5To8';
import {
  Slide9Fase3Ejecucion,
  Slide10Fase4Evaluacion,
  Slide11MomentosMetodologicos,
  Slide12AreasYEjemplos,
  Slide13Cierre,
} from './components/slides/Slide9To13';
import { INSTITUTION } from './data/institution';

export type SlideVariant = 'cover' | 'content' | 'closing';

export interface SlideDefinition {
  id: number;
  /** Zero-padded number shown inside the slide, e.g. "00". */
  slideNumber: string;
  category: string;
  title: string;
  speakerNote: string;
  variant: SlideVariant;
  component: SlideComponent;
}

/**
 * The single source of truth for the deck: order, metadata, speaker notes and
 * the component that renders each slide. Add or reorder slides here only.
 */
export const SLIDES: SlideDefinition[] = [
  {
    id: 1,
    slideNumber: '00',
    category: 'Presentación Académica',
    title: 'Proyectos Socioproductivos',
    variant: 'cover',
    component: Slide1Cover,
    speakerNote: `Bienvenida. Saludar al grupo, presentarse como tutor del proyecto (${INSTITUTION.tutor}) y agradecer el acompañamiento de la directora ${INSTITUTION.director} y del docente guía de ${INSTITUTION.grade} ${INSTITUTION.gradeTeacher}. Explicar que esta presentación tiene como finalidad orientar a los y las estudiantes de quinto año sobre los Proyectos Socioproductivos, requisito exigido por el Ministerio del Poder Popular para la Educación para optar al título de Bachiller o Bachillera. Indicar que la presentación tiene trece diapositivas y durará aproximadamente veinte minutos. Invitar a tomar notas y a hacer preguntas al final.`,
  },
  {
    id: 2,
    slideNumber: '01',
    category: 'Definición y Concepto',
    title: '¿Qué son los Proyectos Socioproductivos?',
    variant: 'content',
    component: Slide2QueSon,
    speakerNote:
      'Iniciar preguntando al grupo: ¿han escuchado hablar de los proyectos socioproductivos? ¿Saben en qué consisten? Tras escuchar respuestas, leer la definición destacada: son estrategias pedagógicas integradoras que vinculan los aprendizajes escolares con las necesidades y potencialidades de la comunidad. Subrayar las tres características esenciales: integrador (porque conecta distintas áreas del saber), productivo (porque genera un bien o servicio concreto) y comunitario (porque nace del diagnóstico con la gente). Aclarar que a diferencia de un trabajo de investigación tradicional, aquí el estudiante produce algo útil para otros.',
  },
  {
    id: 3,
    slideNumber: '02',
    category: 'Fundamentación',
    title: 'Marco Legal y Normativo',
    variant: 'content',
    component: Slide3MarcoLegal,
    speakerNote:
      "Recalcar que los proyectos socioproductivos no son una invención del plantel: están respaldados por el marco jurídico venezolano. La Ley Orgánica de Educación de dos mil nueve es la base principal, junto con los lineamientos del Ministerio del Poder Popular para la Educación y el Currículo Nacional Bolivariano. Mencionar que el MPPE emite resoluciones periódicas que regulan la organización del año escolar y los criterios de evaluación. IMPORTANTE: advertir a los estudiantes que deben verificar en su institución cuál es la resolución ministerial vigente para el año escolar en curso, ya que estos instrumentos se actualizan. La nota al pie de la tabla lo recuerda.",
  },
  {
    id: 4,
    slideNumber: '03',
    category: 'Principios Guía',
    title: 'Características y Principios',
    variant: 'content',
    component: Slide4Caracteristicas,
    speakerNote:
      "Repasar las ocho características leyendo cada una y pidiendo a los estudiantes que den ejemplos concretos. Detenerse en 'evaluables': explicar que el proyecto no termina con la entrega del producto, sino que incluye autoevaluación (el estudiante reflexiona sobre su desempeño), coevaluación (entre compañeros y con el docente) y heteroevaluación (del docente y de la comunidad). En la fila de estadísticas destacar que son cuatro fases, cinco momentos metodológicos si se incluye el afectivo-social, tres actores principales (estudiante, docente, comunidad) y un año escolar de duración. Esto da la magnitud del compromiso.",
  },
  {
    id: 5,
    slideNumber: '04',
    category: 'Organización',
    title: '¿Cómo están estructurados?',
    variant: 'content',
    component: Slide5Estructura,
    speakerNote:
      'Explicar que la estructura del proyecto tiene dos dimensiones. Primero, las cuatro fases temporales que se ven en la línea de tiempo: diagnóstico, planificación, ejecución y evaluación con socialización. Son consecutivas pero no rígidas: pueden retroalimentarse. Segundo, los componentes formales del documento escrito que el estudiante debe consignar: portada, introducción, justificación, objetivos, diagnóstico, plan de acción, cronograma, resultados, evaluación, conclusiones y anexos. Aclarar que la institución suele entregar una guía con el formato específico. Y los componentes pedagógicos incluyen los momentos metodológicos que se verán más adelante.',
  },
  {
    id: 6,
    slideNumber: '05',
    category: 'Propósitos y Metas',
    title: 'Alcances del Proyecto',
    variant: 'content',
    component: Slide6Alcances,
    speakerNote:
      'Subrayar que el alcance del proyecto se mide en dos dimensiones: el impacto en la comunidad y el aprendizaje del estudiante. Leer los cuatro alcances: formativo (competencias desarrolladas), comunitario (solución aportada), productivo (bienes o servicios generados) y evaluativo (requisito para el título de bachiller). Insistir en que NO se trata de cumplir un trámite, sino de generar un cambio real, por pequeño que sea. Mencionar que el proyecto se ejecuta durante todo el año escolar y requiere acompañamiento del docente guía y articulación con el Consejo Comunal u otras organizaciones del territorio.',
  },
  {
    id: 7,
    slideNumber: '06',
    category: 'Fase 1 del Proyecto',
    title: 'Diagnóstico Participativo Integral',
    variant: 'content',
    component: Slide7Fase1Diagnostico,
    speakerNote:
      'Profundizar en la primera fase. El diagnóstico participativo integral es el punto de partida y el más importante: si el diagnóstico es deficiente, todo el proyecto será débil. Explicar que se trata de reconocer la realidad del entorno junto con la comunidad, no desde el escritorio. Mencionar los instrumentos: encuestas, entrevistas, observación directa, conversatorios y asambleas. Recomendar el uso de una matriz FODA. Los productos esperados son la caracterización del contexto, el listado priorizado de problemas, la justificación del proyecto seleccionado y la definición preliminar del alcance y beneficiarios. Pedir a los estudiantes que piensen en un problema de su comunidad.',
  },
  {
    id: 8,
    slideNumber: '07',
    category: 'Fase 2 del Proyecto',
    title: 'Planificación del Proyecto',
    variant: 'content',
    component: Slide8Fase2Planificacion,
    speakerNote:
      'La planificación es organizar el camino a recorrer. Una vez identificado el problema en la fase anterior, aquí se define el objetivo general (qué se quiere lograr en términos amplios), los objetivos específicos (pasos concretos), las metas verificables y el plan de actividades. Es fundamental elaborar un cronograma realista, distribuir responsabilidades entre los estudiantes y prever los recursos humanos, materiales y financieros necesarios. Recomendar establecer alianzas estratégicas con el Consejo Comunal, instituciones públicas u organizaciones locales. Definir también los indicadores de logro y los criterios de evaluación: ¿cómo sabremos si logramos el objetivo?',
  },
  {
    id: 9,
    slideNumber: '08',
    category: 'Fase 3 del Proyecto',
    title: 'Ejecución y Producción',
    variant: 'content',
    component: Slide9Fase3Ejecucion,
    speakerNote:
      'La ejecución es la fase central y la más visible: aquí se transforma el plan en realidad. Se ponen en práctica las actividades y se elabora el bien o servicio socioproductivo. Subrayar la importancia del trabajo cooperativo entre estudiantes, docentes y comunidad. Recomendar llevar una bitácora o cuaderno de campo donde se registre cada avance, con fotografías y evidencias. Advertir los cuidados importantes: seguir el cronograma con flexibilidad ante imprevistos, garantizar la seguridad de los participantes, documentar todo y mantener comunicación permanente con el docente guía. Sin evidencia documental, la evaluación posterior será difícil.',
  },
  {
    id: 10,
    slideNumber: '09',
    category: 'Fase 4 del Proyecto',
    title: 'Evaluación y Socialización',
    variant: 'content',
    component: Slide10Fase4Evaluacion,
    speakerNote:
      'La cuarta fase cierra el ciclo. Tiene dos componentes: evaluación y socialización. La evaluación es integral: autoevaluación (cada estudiante valora su desempeño), coevaluación (entre pares y con el docente) y heteroevaluación (del docente y de la comunidad). Se evalúa el proceso, el producto, el impacto en la comunidad y los aprendizajes alcanzados. La socialización es el acto público de cierre: se entregan los productos a la comunidad, se presentan los resultados y se rinde cuentas. Este acto es obligatorio y muy significativo, porque devuelve a la comunidad lo que ella misma ayudó a construir. Sin socialización, el proyecto queda incompleto.',
  },
  {
    id: 11,
    slideNumber: '10',
    category: 'Metodología Pedagógica',
    title: 'Momentos Metodológicos',
    variant: 'content',
    component: Slide11MomentosMetodologicos,
    speakerNote:
      'Explicar que dentro de cada fase del proyecto, la actividad pedagógica del estudiante se organiza en cuatro momentos metodológicos. PRÁCTICA: el estudiante actúa sobre la realidad, observa, indaga, ejecuta acciones concretas. TEORÍA: reflexiona, conceptualiza y relaciona los hechos con los contenidos de las áreas del saber. VALORACIÓN: evalúa críticamente qué se logró, qué faltó, qué se aprendió. PRODUCCIÓN: genera el bien, servicio o propuesta concreta. Algunos lineamientos incorporan un quinto momento, el afectivo-social, que atiende los vínculos humanos que se construyen durante el proyecto. Estos momentos no son rígidos ni lineales: se intercalan y retroalimentan.',
  },
  {
    id: 12,
    slideNumber: '11',
    category: 'Áreas de Aplicación',
    title: 'Áreas y Ejemplos de Proyectos',
    variant: 'content',
    component: Slide12AreasYEjemplos,
    speakerNote:
      'Mostrar que los proyectos pueden surgir de cualquier área. Recorrer las seis áreas: agroalimentaria (huertos, conservas, granjas), salud y ambiente (campañas, reciclaje, saneamiento), tecnológica (mantenimiento, software libre, radio comunal, energía solar), artesanal y cultural (artesanías, rescate de tradiciones, multimedia), socioeconómica (cooperativas, ferias, bancos comunal-escolares) y social comunitaria (mejoramiento de espacios, apoyo a adultos mayores, alfabetización digital). Invitar a los estudiantes a pensar en cuál de estas áreas se ajusta mejor a las necesidades de su comunidad y a sus propios intereses. Recordar que la elección debe surgir del diagnóstico participativo, no de la preferencia personal.',
  },
  {
    id: 13,
    slideNumber: '12',
    category: 'Cierre y Compromiso',
    title: '¡Manos a la obra!',
    variant: 'closing',
    component: Slide13Cierre,
    speakerNote:
      'Cerrar la presentación con un mensaje motivador: el proyecto socioproductivo no es solo un requisito, es una oportunidad para transformar tu comunidad mientras aprendes. Recapitular las seis recomendaciones clave: elegir un problema real y significativo, trabajar cooperativamente, documentar cada fase con evidencias, vincular el proyecto con los contenidos de las asignaturas, socializar los resultados con la comunidad y verificar la resolución ministerial vigente. Agradecer la atención y abrir el espacio para preguntas, dudas o comentarios. Recordar al grupo que el docente guía es su principal aliado durante todo el proceso.',
  },
];
