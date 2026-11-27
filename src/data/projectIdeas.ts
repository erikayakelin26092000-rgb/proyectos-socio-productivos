export interface ProjectIdea {
  id: string;
  area: string;
  icon: string;
  title: string;
  problem: string;
  product: string;
  subjects: string[];
  impact: string;
  estimatedWeeks: number;
  difficulty: 'Accesible' | 'Moderado' | 'Avanzado';
}

export const PROJECT_AREAS = [
  { id: 'agro', name: 'Agroalimentaria', icon: 'Sprout', color: 'from-emerald-500 to-green-600', badge: 'Soberanía Alimentaria' },
  { id: 'salud', name: 'Salud y Ambiente', icon: 'HeartPulse', color: 'from-cyan-500 to-blue-600', badge: 'Calidad de Vida' },
  { id: 'tecno', name: 'Tecnológica', icon: 'Cpu', color: 'from-indigo-500 to-violet-600', badge: 'Soberanía Tecnológica' },
  { id: 'artesanal', name: 'Artesanal y Cultural', icon: 'Palette', color: 'from-amber-500 to-orange-600', badge: 'Identidad y Patrimonio' },
  { id: 'socioeco', name: 'Socioeconómica', icon: 'Coins', color: 'from-yellow-500 to-amber-600', badge: 'Economía Comunal' },
  { id: 'comunitaria', name: 'Social y Comunitaria', icon: 'Users', color: 'from-rose-500 to-red-600', badge: 'Vida en Común' },
];

export const PROJECT_IDEAS: ProjectIdea[] = [
  {
    id: 'p1',
    area: 'Agroalimentaria',
    icon: 'Sprout',
    title: 'Huerto Escolar Agroecológico de Plantas Medicinales y Hortalizas',
    problem: 'Espacios ociosos en el liceo y necesidad de condimentos e infusiones naturales en el comedor escolar.',
    product: 'Canteros productivos con orégano, albahaca, cilantro y plantas medicinales deshidratadas envasadas artesanalmente.',
    subjects: ['Biología', 'Química', 'Ciencias de la Tierra', 'Matemática'],
    impact: 'Abastecimiento de condimentos frescos para 200 almuerzos semanales y botiquín verde.',
    estimatedWeeks: 16,
    difficulty: 'Accesible'
  },
  {
    id: 'p2',
    area: 'Agroalimentaria',
    icon: 'UtensilsCrossed',
    title: 'Elaboración Artesanal de Harinas Alternativas (Yuca y Plátano)',
    problem: 'Altos costos de harinas comerciales de trigo en la comunidad y pérdida de cosechas locales de plátano/yuca.',
    product: 'Paquetes de 500g de harina nutritiva libre de gluten con recetario tradicional ilustrado.',
    subjects: ['Química de Alimentos', 'GHC', 'Castellano', 'Matemática'],
    impact: 'Alternativa alimentaria sana para familias con celiaquía y meriendas escolares.',
    estimatedWeeks: 12,
    difficulty: 'Moderado'
  },
  {
    id: 'p3',
    area: 'Salud y Ambiente',
    icon: 'Recycle',
    title: 'Planta de Compostaje Escolar y Reducción de Desechos Orgánicos',
    problem: 'Acumulación de restos de comida en el comedor y hojas secas quemadas que contaminan el aire.',
    product: 'Abono orgánico tipo compost y humus de lombriz empacado en bolsas biodegradables.',
    subjects: ['Biología', 'Ecología', 'Química', 'Física'],
    impact: 'Reducción del 60% de desechos sólidos orgánicos del liceo y fertilizante gratuito para los jardines.',
    estimatedWeeks: 14,
    difficulty: 'Accesible'
  },
  {
    id: 'p4',
    area: 'Salud y Ambiente',
    icon: 'Droplet',
    title: 'Filtro Casero de Bioarena para Purificación de Aguas de Lluvia',
    problem: 'Interrupciones en el suministro continuo de agua potable para lavado de manos y limpieza en el plantel.',
    product: 'Sistema modular de captación y biofiltro de arena, grava y carbón activado con guía de mantenimiento.',
    subjects: ['Química', 'Física', 'Ciencias de la Tierra'],
    impact: 'Agua segura para higiene de baños y riego en períodos secos para 400 estudiantes.',
    estimatedWeeks: 18,
    difficulty: 'Avanzado'
  },
  {
    id: 'p5',
    area: 'Tecnológica',
    icon: 'Laptop',
    title: 'Recuperación de Computadoras y Centro Comunitario de Software Libre (Canaima)',
    problem: 'Equipos Canaima y computadoras del laboratorio del liceo desconfiguradas o en desuso.',
    product: 'Taller de servicio técnico estudiantil, instalación de Canaima GNU/Linux y manual básico de usuario.',
    subjects: ['Informática', 'Física', 'Inglés Técnico', 'Matemática'],
    impact: '25 computadoras reactivadas para tareas escolares de estudiantes de primaria y bachillerato.',
    estimatedWeeks: 16,
    difficulty: 'Moderado'
  },
  {
    id: 'p6',
    area: 'Tecnológica',
    icon: 'Sun',
    title: 'Estación de Carga Solar para Teléfonos y Linternas en Espacio Comunitario',
    problem: 'Cortes eléctricos repentinos que dejan incomunicados a los vecinos y sin luz para estudiar de noche.',
    product: 'Módulo solar fotovoltaico de 50W con tomas USB múltiples y batería recargable instalada en el consejo comunal.',
    subjects: ['Física (Circuitos y Energía)', 'Matemática', 'Dibujo Técnico'],
    impact: 'Punto de recarga de emergencia para 30 familias del sector.',
    estimatedWeeks: 20,
    difficulty: 'Avanzado'
  },
  {
    id: 'p7',
    area: 'Artesanal y Cultural',
    icon: 'BookOpen',
    title: 'Rescate de la Memoria Histórica y Tradiciones del Barrio en Podcast y Fanzine',
    problem: 'Desconocimiento de los orígenes de la comunidad por parte de los jóvenes y pérdida de relatos de los abuelos.',
    product: 'Fanzine impreso ilustrado y serie de 4 episodios en audio digital transmitidos por radio comunitaria.',
    subjects: ['GHC (Geografía, Historia y Ciudadanía)', 'Castellano', 'Arte y Patrimonio'],
    impact: 'Archivo oral comunitario entregado a la biblioteca comunal y escuela primaria.',
    estimatedWeeks: 12,
    difficulty: 'Accesible'
  },
  {
    id: 'p8',
    area: 'Socioeconómica',
    icon: 'Store',
    title: 'Banco Escolar de Trueque de Uniformes, Libros y Útiles Escolares',
    problem: 'Dificultades económicas en familias para renovar camisas, pantalones y textos escolares al inicio de año.',
    product: 'Reglamento, inventario digitalizado y jornadas semestrales de intercambio solidario de uniformes y útiles.',
    subjects: ['Matemática Financiera', 'GHC', 'Orientación y Convivencia'],
    impact: 'Más de 120 estudiantes beneficiados con uniformes y libros reutilizados en buen estado.',
    estimatedWeeks: 10,
    difficulty: 'Accesible'
  },
  {
    id: 'p9',
    area: 'Social y Comunitaria',
    icon: 'HeartHandshake',
    title: 'Brigada Estudiantil de Alfabetización Digital para Adultos Mayores',
    problem: 'Abuelos y adultos mayores con dificultades para consultar pensiones en línea, trámites de salud y mensajería.',
    product: 'Guía práctica en letras grandes y talleres semanales personalizados de uso de smartphone y banca en línea.',
    subjects: ['Castellano', 'Orientación y Convivencia', 'GHC', 'Informática'],
    impact: '35 adultos mayores del punto y círculo del liceo alfabetizados digitalmente.',
    estimatedWeeks: 12,
    difficulty: 'Accesible'
  }
];
