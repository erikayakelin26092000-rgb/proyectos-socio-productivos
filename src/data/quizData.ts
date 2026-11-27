export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    question: "¿Cuál es la diferencia fundamental entre un Proyecto Socioproductivo y un trabajo de investigación tradicional?",
    options: [
      "El socioproductivo sólo se entrega en digital sin imprimir",
      "El socioproductivo genera un bien, servicio o práctica tangible útil para la comunidad",
      "El socioproductivo no requiere diagnóstico ni evaluación del docente",
      "El socioproductivo dura únicamente una semana de clases"
    ],
    correctIndex: 1,
    explanation: "¡Correcto! A diferencia de una monografía que queda en papel, el Proyecto Socioproductivo (PSP) transforma el saber en un producto o servicio real con impacto social."
  },
  {
    id: 2,
    question: "¿En qué orden se desarrollan las 4 fases de todo Proyecto Socioproductivo?",
    options: [
      "Ejecución → Planificación → Diagnóstico → Socialización",
      "Planificación → Socialización → Diagnóstico → Evaluación",
      "Diagnóstico Participativo → Planificación → Ejecución y Producción → Evaluación y Socialización",
      "Evaluación → Diagnóstico → Ejecución → Justificación"
    ],
    correctIndex: 2,
    explanation: "¡Excelente! Primero se diagnostica la realidad (Fase 1), luego se planifica (Fase 2), se ejecuta y produce (Fase 3), y finalmente se evalúa y socializa con la comunidad (Fase 4)."
  },
  {
    id: 3,
    question: "¿Qué herramienta clave se utiliza en la Fase 1 para analizar fortalezas, debilidades, oportunidades y amenazas?",
    options: [
      "Matriz FODA (o DAFO)",
      "Diagrama de Gantt exclusivamente",
      "Boletín de calificaciones trimestral",
      "Tabla periódica de los elementos"
    ],
    correctIndex: 0,
    explanation: "¡Muy bien! La Matriz FODA permite a los estudiantes y a la comunidad identificar factores internos (Fortalezas y Debilidades) y externos (Oportunidades y Amenazas) para fundamentar el proyecto."
  },
  {
    id: 4,
    question: "¿Qué tipos de evaluación se articulan obligatoriamente en un Proyecto Socioproductivo?",
    options: [
      "Solo el examen escrito final del profesor",
      "Autoevaluación, Coevaluación y Heteroevaluación",
      "Solo la opinión del director del plantel",
      "Ninguna, todos aprueban automáticamente por inscribirse"
    ],
    correctIndex: 1,
    explanation: "¡Brillante! El estudiante se evalúa a sí mismo (autoevaluación), evalúa con sus compañeros de equipo (coevaluación) y recibe la valoración del docente guía y la comunidad (heteroevaluación)."
  }
];
