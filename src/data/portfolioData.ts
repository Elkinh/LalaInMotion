import {
  ServiceCardB2B,
  ServiceCardB2C,
  ReelItem,
  AcademicCredential,
  Testimonial,
  ClassScheduleItem,
} from '../types';

import heroSplitImg from '../assets/images/lala_hero_split_1785338811390.jpg';
import portraitImg from '../assets/images/lala_about_portrait_1785346977059.jpg';
import b2bSstImg from '../assets/images/b2b_sst_sketch_1785338838365.jpg';
import b2cDanceLabImg from '../assets/images/b2c_dance_lab_1785338849724.jpg';

export const ASSETS = {
  heroSplit: heroSplitImg,
  portrait: portraitImg,
  b2bSst: b2bSstImg,
  b2cDanceLab: b2cDanceLabImg,
  b2bYoga: 'https://images.unsplash.com/photo-1545205597-3d9d02c29597?auto=format&fit=crop&w=1200&q=80',
  b2bDirection: 'https://images.unsplash.com/photo-1508997449629-303059a039c0?auto=format&fit=crop&w=1200&q=80',
  b2cYoga: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=1200&q=80',
  b2cCoaching: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=1200&q=80',
  videoCorporateThumb: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1000&q=80',
  videoScenicThumb: 'https://images.unsplash.com/photo-1508807526345-15e9b5f4eaff?auto=format&fit=crop&w=1000&q=80',
  videoYogaThumb: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=1000&q=80',
};

export const B2B_SERVICES: ServiceCardB2B[] = [
  {
    id: 'sst-sketches',
    title: 'Aprendizaje Didáctico en SST (Sketches)',
    category: 'Seguridad y Salud en el Trabajo',
    tagline: 'Teatro aplicado que transforma normas en hábitos vivos y memorables',
    description:
      'Intervenciones escénicas itinerantes y sketches pedagógicos diseñados para concientizar sobre el autocuidado, riesgo psicosocial, pausas activas dramatizadas y ergonomía física en puestos de trabajo.',
    features: [
      'Representaciones teatrales de situaciones reales de riesgo laboral',
      'Pausas activas lúdicas e interactivas de 15 a 20 minutos',
      'Alta retención de protocolos SST mediante el humor y la emoción',
      'Adaptación 100% personalizada al reglamento y cultura de la empresa',
    ],
    impactMetric: '-45% Incidencia de fatiga muscular postural',
    iconName: 'Theater',
    bgGradient: 'from-[#F5EBE1] to-[#EFE3D3]',
    recommendedFor: 'Comités Paritarios (COPASST), Directores de Gestión Humana y SST',
    ctaText: 'Solicitar Ficha Técnica SST',
    technicalDetails: {
      duration: 'Sesiones de 20 min a workshops de 2 horas',
      modality: 'Presencial en sedes / plantas / oficinas',
      teamSize: 'Desde 10 hasta +500 colaboradores',
      deliverables: [
        'Guion personalizado con casos de la empresa',
        'Elenco profesional de artes escénicas',
        'Informe de impacto y participación grupal',
      ],
    },
  },
  {
    id: 'bienestar-yoga',
    title: 'Bienestar Corporativo (Yoga)',
    category: 'Salud Somática & Manejo del Estrés',
    tagline: 'Regulación del sistema nervioso y movimiento en silla/tapete para oficinas',
    description:
      'Programas de yoga empresarial, alineación postural y respiración guiada (Pranayama) estructurados para mitigar el síndrome de Burnout, liberar tensión cervical y potenciar el enfoque mental.',
    features: [
      'Yoga postural para la columna y síndrome del túnel carpiano',
      'Técnicas de respiración rápida antes de presentaciones o reuniones de alto estrés',
      'Modalidades en silla de oficina (Desk Yoga) sin necesidad de cambio de vestuario',
      'Sesiones semanales o eventos de semana de la salud',
    ],
    impactMetric: '+88% Sensación de calma y vitalidad reportada',
    iconName: 'HeartPulse',
    bgGradient: 'from-[#F5EBE1] to-[#E8DDD0]',
    recommendedFor: 'Equipos corporativos, tech hubs, ejecutivos y semanas de bienestar',
    ctaText: 'Diseñar Plan de Yoga Empresarial',
    technicalDetails: {
      duration: '30 a 60 minutos por sesión',
      modality: 'Presencial en sala o Virtual vía Teams/Zoom',
      teamSize: 'Grupos reducidos o masivos',
      deliverables: [
        'Guía digital de pausas somáticas para el escritorio',
        'Rutinas adaptadas a todo nivel de movilidad',
        'Música somática y ambientación sensorial',
      ],
    },
  },
  {
    id: 'creacion-direccion',
    title: 'Creación y Dirección Escénica',
    category: 'Eventos & Team Building Artístico',
    tagline: 'Montajes a medida, lanzamientos de marca e integración mediante el cuerpo',
    description:
      'Concepto, coreografía y dirección artística para convención de ventas, celebraciones corporativas, flashmobs estratégicos y experiencias inmersivas que consolidan la identidad de marca.',
    features: [
      'Dirección artística completa para eventos anuales y premiaciones',
      'Experiencias de Team Building a través de la danza y la percusión corporal',
      'Lanzamientos creativos de producto con narrativa escénica viva',
      'Entrenamiento expresivo para voceros corporativos en escenarios',
    ],
    impactMetric: 'Experiencias de alto impacto y cohesión',
    iconName: 'Sparkles',
    bgGradient: 'from-[#EFE3D3] to-[#E5D7C5]',
    recommendedFor: 'Áreas de Comunicaciones, Eventos Institucionales y Marketing',
    ctaText: 'Cotizar Proyecto Escénico',
    technicalDetails: {
      duration: 'Proyectos desde 2 semanas de montaje hasta evento final',
      modality: 'Presencial / Teatros / Salones de eventos',
      teamSize: 'Equipos ejecutivos o elenco completo',
      deliverables: [
        'Dramaturgia y concepto creativo exclusivo',
        'Diseño de vestuario, música y utilería escénica',
        'Ensayo técnico y ejecución en vivo de excelencia',
      ],
    },
  },
];

export const B2C_SERVICES: ServiceCardB2C[] = [
  {
    id: 'yoga-consciente',
    title: 'Yoga y Movimiento Consciente',
    category: 'Práctica Somática & Bienestar',
    tagline: 'Estructura biomecánica, fluidez Vinyasa y presencia meditativa',
    description:
      'Explora una práctica integral que une la alineación somática precisa con la respiración fluida. Ideal para liberar tensiones acumuladas, cultivar movilidad articular activa y habitar un estado de serenidad equilibrada.',
    highlights: [
      'Vinyasa Flow consciente y alineación somática',
      'Anatomía viva aplicada al estiramiento saludable',
      'Pranayama y meditación para calmar la mente',
      'Espacio seguro para todos los niveles de experiencia',
    ],
    imageUrl: ASSETS.b2cYoga,
    scheduleBadge: 'Martes & Jueves | Presencial & Online',
    ctaText: 'Ver Horarios y Agendar',
    classDetails: {
      level: 'Apto para principiantes e intermedios',
      modality: 'Presencial (Estudio) / Online en vivo',
      duration: '75 minutos por clase',
      location: 'Sede Chapinero / Modalidad Virtual',
      objectives: [
        'Flexibilidad funcional de columna y caderas',
        'Comprensión del movimiento biomecánico',
        'Autorregulación emocional a través de la respiración',
      ],
    },
  },
  {
    id: 'laboratorio-danza',
    title: 'Laboratorio de Danza (Urbano & Contemporáneo)',
    category: 'Entrenamiento & Creación Física',
    tagline: 'Fluidez de piso, velocidad urbana e improvisación escénica',
    description:
      'Un laboratorio de investigación corporal que fusiona el rigor del floorwork contemporáneo con la energía vibrante y la musicalidad de las danzas urbanas. Entrena tu potencia física y expande tu lenguaje propio.',
    highlights: [
      'Técnica de trabajo de suelo (floorwork) suave y eficiente',
      'Musicalidad y rítmicas complejas de danza urbana',
      'Pautas de improvisación y composición coreográfica',
      'Desarrollo de resistencia, elasticidad y dinamismo',
    ],
    imageUrl: ASSETS.b2cDanceLab,
    scheduleBadge: 'Sábados Intensivos | Nivel Mixto & Avanzado',
    ctaText: 'Reservar mi Cupo en el Lab',
    classDetails: {
      level: 'Nivel Mixto (Con o sin experiencia previa)',
      modality: 'Presencial en estudio de danza con piso de madera amortiguado',
      duration: '2 horas de entrenamiento e investigación',
      location: 'Estudio Central de Artes Escénicas',
      objectives: [
        'Dominio de entradas y salidas del piso sin impacto',
        'Conexión con el centro corporal y el tono muscular',
        'Expresión artística genuina sin estereotipos',
      ],
    },
  },
  {
    id: 'coaching-escenico',
    title: 'Coaching Escénico',
    category: 'Acompañamiento Personalizado 1 a 1',
    tagline: 'Presencia, voz corporal y preparación para auditorios y audiciones',
    description:
      'Mentoría personalizada dirigida a bailarines, actores, docentes, oradores y profesionales que buscan dominar su presencia escénica, superar el bloqueo físico y comunicar con autoridad magnética.',
    highlights: [
      'Diagnóstico de lenguaje corporal y proyección espacial',
      'Manejo del pánico escénico mediante autorregulación corporal',
      'Preparación de monólogos, solos de danza o conferencias de alto valor',
      'Uso consciente de la voz en movimiento',
    ],
    imageUrl: ASSETS.b2cCoaching,
    scheduleBadge: 'Sesiones 1 a 1 | Agenda Personalizada',
    ctaText: 'Agendar Diagnóstico 1 a 1',
    classDetails: {
      level: 'Personalizado según metas individuales',
      modality: 'Presencial / Híbrido',
      duration: 'Sesiones individuales de 60 o 90 minutos',
      location: 'Sede Privada o Modalidad Online',
      objectives: [
        'Seguridad y presencia ante cualquier audiencia',
        'Sintonía fina entre palabra, gesto y postura',
        'Limpieza de muletillas corporales y tensión innecesaria',
      ],
    },
  },
];

export const PORTFOLIO_REELS: ReelItem[] = [
  {
    id: 'reel-sst',
    title: 'Carrete Corporativo (SST)',
    category: 'b2b',
    typeLabel: 'Casos Corporativos & Teatro SST',
    duration: '2:15 min',
    thumbnailUrl: ASSETS.b2bSst,
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-group-of-people-working-out-in-a-gym-42868-large.mp4',
    description:
      'Compilado de intervenciones teatrales itinerantes y pausas activas somáticas en empresas del sector financiero, tecnológico e industrial.',
    keyHighlights: [
      'Sketches dramáticos sobre postura frente a pantallas',
      'Dinámicas de risoterapia e integración en plantas industriales',
      'Testimonios de directores de talento humano',
    ],
  },
  {
    id: 'reel-escenico',
    title: 'Reel Escénico y Danza',
    category: 'escena',
    typeLabel: 'Obras & Dirección de Movimiento',
    duration: '3:05 min',
    thumbnailUrl: ASSETS.b2cDanceLab,
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-female-dancer-performing-a-routine-on-stage-41525-large.mp4',
    description:
      'Extractos de obras de danza contemporánea, duetos, solos de formato íntimo y festivales universitarios y profesionales.',
    keyHighlights: [
      'Solo de danza contemporánea galardonado',
      'Dirección de ensamble de 14 bailarines',
      'Exploración de piso y luz tenue en foro teatral',
    ],
  },
  {
    id: 'reel-yoga',
    title: 'Cápsula de Yoga',
    category: 'b2c',
    typeLabel: 'Movimiento Somático & Pranayama',
    duration: '1:45 min',
    thumbnailUrl: ASSETS.b2cYoga,
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-woman-doing-yoga-stretches-on-a-mat-41589-large.mp4',
    description:
      'Muestra de sesiones guiadas de yoga somático, alineación postural y técnicas de respiración consciente en espacios naturales y estudios.',
    keyHighlights: [
      'Guiado de Vinyasa en ritmo pausado',
      'Micro-ajustes posturales en estudiantes',
      'Espacio de meditación sonora con cuencos',
    ],
  },
];

export const ACADEMIC_CREDENTIALS: AcademicCredential[] = [
  {
    title: 'Maestra en Artes Escénicas',
    institution: 'Pontificia Universidad Javeriana',
    type: 'Pregrado Universitario de Alto Rigor',
    description:
      'Formación integral en actuación, dramaturgia, dirección de movimiento y pedagogía escénica. Énfasis en el cuerpo como principal herramienta de transmisión artística y social.',
    skills: ['Dirección Escénica', 'Dramaturgia Aplicada', 'Pedagogía Corporal', 'Creación de Obras'],
    year: 'Graduada con Honores',
  },
  {
    title: 'Certificación Internacional Yoga 200h (RYT 200)',
    institution: 'Yoga Alliance Accredited School',
    type: 'Certificación Profesional Internacional',
    description:
      'Especialización en Hatha Vinyasa Yoga, biomecánica funcional de la columna, filosofía oriental y conducción de prácticas somáticas seguras e incluyentes.',
    skills: ['Vinyasa Flow', 'Pranayama & Meditación', 'Alineación Biomecánica', 'Anatomía Funcional'],
    year: 'Certificada RYT-200',
  },
  {
    title: 'Experta en Teatro Aplicado para SST',
    institution: 'Instituto de Formación Somática & Laboral',
    type: 'Especialización Pedagógica Empresarial',
    description:
      'Desarrollo de metodologías lúdico-teatrales para la prevención de riesgos laborales, sensibilización en COPASST, prevención de lesiones osteomusculares y clima organizacional.',
    skills: ['Teatro Forum', 'Riesgo Psicosocial', 'Ergonomía Lúdica', 'Facilitación de Grupos'],
    year: '10+ Años de Experiencia',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'test-1',
    quote:
      'Las pausas activas dramatizadas de Lala revolucionaron nuestra semana de la salud. Los colaboradores no solo se rieron, sino que incorporaron los estiramientos de forma permanente.',
    author: 'Dra. Carolina Mendoza',
    role: 'Gerente de SST & Bienestar',
    companyOrContext: 'Empresa Multinacional de Tecnología',
    category: 'empresas',
  },
  {
    id: 'test-2',
    quote:
      'El laboratorio de danza con Lala es el espacio más revelador para mi cuerpo. Su enfoque en el trabajo de suelo sin dolor me devolvió la libertad de moverme con potencia.',
    author: 'Mateo Restrepo',
    role: 'Bailarín & Alumno del Lab',
    companyOrContext: 'Comunidad LalaInMotion',
    category: 'personas',
  },
  {
    id: 'test-3',
    quote:
      'El coaching escénico 1 a 1 transformó mi preparación para mi conferencia TEDx. Pasé del pánico postural a adueñarme por completo del escenario con serenidad.',
    author: 'Valeria Cárdenas',
    role: 'Consultora & Conferencista',
    companyOrContext: 'Coaching Escénico 1 a 1',
    category: 'personas',
  },
];

export const CLASS_SCHEDULES: ClassScheduleItem[] = [
  {
    id: 'sch-1',
    className: 'Yoga y Movimiento Consciente',
    day: 'Martes',
    time: '7:00 AM - 8:15 AM',
    mode: 'Presencial',
    spotsAvailable: 4,
    location: 'Estudio Chapinero Sede Norte',
  },
  {
    id: 'sch-2',
    className: 'Yoga y Movimiento Consciente',
    day: 'Jueves',
    time: '6:30 PM - 7:45 PM',
    mode: 'Híbrido',
    spotsAvailable: 6,
    location: 'Estudio Chapinero & Zoom en vivo',
  },
  {
    id: 'sch-3',
    className: 'Laboratorio de Danza (Urbano & Contemporáneo)',
    day: 'Sábados',
    time: '10:00 AM - 12:00 PM',
    mode: 'Presencial',
    spotsAvailable: 3,
    location: 'Estudio Central de Danza',
  },
  {
    id: 'sch-4',
    className: 'Coaching Escénico 1 a 1',
    day: 'Lunes a Viernes',
    time: 'Horario a convenir',
    mode: 'Presencial',
    spotsAvailable: 2,
    location: 'Sede Privada / Modalidad Online',
  },
];

export const WHATSAPP_PHONE = '573007558222'; // Target phone number for WhatsApp redirect (+57 300 755 8222)
