export const siteConfig = {
  name: "AV-Tech",
  tagline: "Software, IA y automatización a medida",
  description:
    "AV-Tech es una empresa de desarrollo de software personalizado, inteligencia artificial, consultoría tecnológica y automatización de procesos para negocios que quieren escalar.",
  url: "https://av-tech.com",
  email: "contacto@av-tech.com",
  phone: "+57 316 692 9514",
  location: "Colombia · Remoto LatAm",
  social: {
    linkedin: "https://linkedin.com/company/av-tech",
    github: "https://github.com/av-tech",
    instagram: "https://instagram.com/av-tech",
  },
  whatsapp: [
    { number: "573213129625", display: "+57 321 312 9625" },
    { number: "573166929514", display: "+57 316 692 9514" },
  ],
} as const;

export function whatsappLink(number: string, message = "Hola, quiero solicitar una demo de AV-Tech") {
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export const navLinks = [
  { label: "Inicio", href: "#inicio" },
  { label: "Servicios", href: "#servicios" },
  { label: "Proceso", href: "#proceso" },
  { label: "Nosotros", href: "#nosotros" },
  { label: "FAQ", href: "#faq" },
  { label: "Contacto", href: "#contacto" },
] as const;

export type Service = {
  id: string;
  title: string;
  description: string;
  icon: "code" | "brain" | "chat" | "workflow";
  features: string[];
  technologies: string[];
  deliverables: string[];
};

export const services: Service[] = [
  {
    id: "desarrollo-software",
    title: "Desarrollo de Software Personalizado",
    description:
      "Diseñamos y construimos aplicaciones web, móviles y sistemas a medida, alineados a los procesos reales de tu negocio.",
    icon: "code",
    features: [
      "Aplicaciones web y móviles a medida",
      "Arquitecturas escalables en la nube",
      "APIs, integraciones y microservicios",
      "Mantenimiento y evolución continua",
      "Migración y modernización de sistemas legados",
      "Paneles administrativos y dashboards internos",
    ],
    technologies: [
      "React",
      "Next.js",
      "Node.js",
      "TypeScript",
      "PostgreSQL",
      "AWS",
    ],
    deliverables: [
      "Repositorio con código documentado y pruebas automatizadas",
      "Arquitectura y decisiones técnicas documentadas",
      "Entornos de staging y producción configurados",
    ],
  },
  {
    id: "inteligencia-artificial",
    title: "Inteligencia Artificial",
    description:
      "Integramos IA generativa y modelos de machine learning para automatizar decisiones, generar contenido y potenciar productos.",
    icon: "brain",
    features: [
      "Agentes e integraciones con LLMs",
      "Modelos de machine learning a medida",
      "Análisis y procesamiento de datos",
      "Copilotos y asistentes internos",
      "Automatización de clasificación y extracción de datos",
      "Fine-tuning y evaluación de modelos",
    ],
    technologies: [
      "OpenAI",
      "LangChain",
      "Python",
      "PyTorch",
      "Vector DBs",
      "Hugging Face",
    ],
    deliverables: [
      "Prototipo funcional evaluado con datos reales",
      "Pipeline de datos y monitoreo del modelo en producción",
      "Documentación de límites, costos y métricas de precisión",
    ],
  },
  {
    id: "consultoria",
    title: "Consultoría Tecnológica",
    description:
      "Acompañamos a equipos y líderes técnicos en decisiones de arquitectura, stack tecnológico y estrategia digital.",
    icon: "chat",
    features: [
      "Auditoría de arquitectura y código",
      "Definición de roadmap tecnológico",
      "Selección de stack y proveedores",
      "Acompañamiento a equipos técnicos",
      "Revisión de seguridad y buenas prácticas",
      "Mentoría técnica para equipos internos",
    ],
    technologies: [
      "Arquitectura cloud",
      "DevOps",
      "Seguridad",
      "Escalabilidad",
      "Code review",
      "CI/CD",
    ],
    deliverables: [
      "Informe de auditoría con hallazgos priorizados",
      "Roadmap técnico a 3, 6 y 12 meses",
      "Sesiones de trabajo con el equipo interno",
    ],
  },
  {
    id: "automatizaciones",
    title: "Automatización de Procesos",
    description:
      "Eliminamos tareas manuales y repetitivas conectando tus herramientas y flujos de trabajo de punta a punta.",
    icon: "workflow",
    features: [
      "Automatización de flujos internos",
      "Integración entre plataformas (CRM, ERP, etc.)",
      "Bots y tareas programadas",
      "Reportes y dashboards automáticos",
      "Notificaciones y alertas inteligentes",
      "Eliminación de tareas manuales repetitivas",
    ],
    technologies: [
      "Zapier / Make",
      "APIs REST",
      "Webhooks",
      "Python",
      "n8n",
      "Google Workspace",
    ],
    deliverables: [
      "Mapeo de procesos actuales vs. automatizados",
      "Flujos configurados y probados en producción",
      "Capacitación del equipo para mantenerlos",
    ],
  },
];

export type Industry = {
  name: string;
  description: string;
  icon: "truck" | "heart" | "bank" | "cart" | "factory" | "book";
  useCases: string[];
};

export const industries: Industry[] = [
  {
    name: "Logística y transporte",
    description:
      "Automatización de despachos, rutas y seguimiento de envíos en tiempo real.",
    icon: "truck",
    useCases: [
      "Optimización de rutas con IA",
      "Tracking en tiempo real para clientes",
      "Facturación y despacho automatizados",
    ],
  },
  {
    name: "Salud",
    description:
      "Agendamiento inteligente, historiales digitales y asistentes clínicos con IA.",
    icon: "heart",
    useCases: [
      "Agendamiento y recordatorios automáticos",
      "Historiales clínicos digitales seguros",
      "Asistentes de IA para triage inicial",
    ],
  },
  {
    name: "Fintech y banca",
    description:
      "Plataformas seguras, scoring con IA y cumplimiento normativo.",
    icon: "bank",
    useCases: [
      "Scoring y análisis de riesgo con IA",
      "Detección de fraude en tiempo real",
      "Integraciones con pasarelas de pago",
    ],
  },
  {
    name: "Retail y e-commerce",
    description:
      "Catálogos, recomendaciones con IA y automatización de inventario.",
    icon: "cart",
    useCases: [
      "Recomendaciones personalizadas con IA",
      "Sincronización de inventario multicanal",
      "Automatización de atención al cliente",
    ],
  },
  {
    name: "Manufactura",
    description:
      "Monitoreo de planta, mantenimiento predictivo y reporting automático.",
    icon: "factory",
    useCases: [
      "Mantenimiento predictivo de maquinaria",
      "Dashboards de producción en vivo",
      "Trazabilidad de inventario y calidad",
    ],
  },
  {
    name: "Educación",
    description:
      "Plataformas de aprendizaje, seguimiento de alumnos y contenido adaptativo.",
    icon: "book",
    useCases: [
      "Plataformas de aprendizaje a medida",
      "Seguimiento de progreso por alumno",
      "Contenido adaptativo con IA",
    ],
  },
];

export const processSteps = [
  {
    step: "01",
    title: "Descubrimiento",
    description:
      "Entendemos tu negocio, tus procesos y el problema que queremos resolver antes de escribir una sola línea de código.",
  },
  {
    step: "02",
    title: "Diseño de solución",
    description:
      "Proponemos arquitectura, alcance y plan de trabajo claro, con entregables y tiempos definidos.",
  },
  {
    step: "03",
    title: "Desarrollo iterativo",
    description:
      "Construimos en ciclos cortos, con entregas frecuentes para validar contigo que vamos por el camino correcto.",
  },
  {
    step: "04",
    title: "Lanzamiento y soporte",
    description:
      "Desplegamos, monitoreamos y acompañamos la evolución de la solución una vez en producción.",
  },
] as const;

export const stats = [
  {
    value: 40,
    prefix: "+",
    label: "Proyectos entregados",
    trend: [12, 17, 19, 24, 28, 33, 36, 40],
  },
  {
    value: 15,
    prefix: "+",
    label: "Clientes activos",
    trend: [3, 5, 6, 8, 9, 11, 13, 15],
  },
  { value: 24, suffix: "/7", label: "Monitoreo y soporte" },
  { value: 100, suffix: "%", label: "Soluciones a medida" },
] as const;

export type Principle = {
  title: string;
  description: string;
  icon: "chat" | "eye" | "compass" | "bolt";
};

export const principles: Principle[] = [
  {
    title: "Comunicación directa",
    description:
      "Hablas con quien construye tu producto, sin capas de gestión intermedias.",
    icon: "chat",
  },
  {
    title: "Transparencia total",
    description:
      "Acceso al progreso real del proyecto: repositorio, tableros y avances, sin resúmenes filtrados.",
    icon: "eye",
  },
  {
    title: "Compromiso a largo plazo",
    description:
      "No desaparecemos al entregar. Seguimos disponibles para evolucionar lo que construimos contigo.",
    icon: "compass",
  },
  {
    title: "Foco en el negocio, no solo el código",
    description:
      "Cada decisión técnica se evalúa por el impacto real que tiene en tus resultados, no por moda tecnológica.",
    icon: "bolt",
  },
];

export type TeamDiscipline = {
  label: string;
  icon: "code" | "brain" | "layers" | "compass";
};

export const teamDisciplines: TeamDiscipline[] = [
  { label: "Ingeniería de software", icon: "code" },
  { label: "Inteligencia artificial y datos", icon: "brain" },
  { label: "Cloud y DevOps", icon: "layers" },
  { label: "Producto y estrategia", icon: "compass" },
];

export const missionStatement =
  "Creemos que la mejor tecnología es la que se nota lo menos posible: simplemente hace que tu negocio funcione mejor, más rápido y con menos fricción.";

export type ValueProp = {
  title: string;
  description: string;
  icon: "bolt" | "shield" | "layers" | "compass";
};

export const valueProps: ValueProp[] = [
  {
    title: "Entrega ágil",
    description:
      "Ciclos cortos con resultados visibles desde las primeras semanas, no meses después de firmar el contrato.",
    icon: "bolt",
  },
  {
    title: "Calidad de código",
    description:
      "Arquitectura limpia, pruebas automatizadas y buenas prácticas pensadas para escalar sin reescribir todo en un año.",
    icon: "shield",
  },
  {
    title: "Stack moderno",
    description:
      "Trabajamos con las herramientas más maduras del mercado, elegidas según tu problema, no según la moda.",
    icon: "layers",
  },
  {
    title: "Acompañamiento real",
    description:
      "Un mismo equipo de principio a fin, con comunicación directa y decisiones explicadas, no reportes genéricos.",
    icon: "compass",
  },
];

export const techStack = [
  "TypeScript",
  "React",
  "Next.js",
  "Node.js",
  "Python",
  "PostgreSQL",
  "OpenAI / LLMs",
  "LangChain",
  "Docker",
  "AWS",
  "GCP",
  "Kubernetes",
  "GraphQL",
  "Tailwind CSS",
  "Terraform",
] as const;

export type Faq = {
  question: string;
  answer: string;
};

export const faqs: Faq[] = [
  {
    question: "¿Cuánto tiempo toma desarrollar un proyecto a medida?",
    answer:
      "Depende del alcance, pero la mayoría de los proyectos entregan una primera versión funcional entre 4 y 10 semanas. En la etapa de descubrimiento definimos un cronograma claro con hitos.",
  },
  {
    question: "¿Trabajan con empresas que ya tienen un equipo técnico?",
    answer:
      "Sí. Muchos de nuestros clientes tienen equipo interno y nos integramos como una extensión de ese equipo, ya sea para un proyecto puntual, consultoría de arquitectura o para escalar capacidad temporalmente.",
  },
  {
    question: "¿Qué tipo de soluciones de inteligencia artificial implementan?",
    answer:
      "Desde agentes conversacionales e integraciones con modelos de lenguaje (LLMs), hasta modelos de machine learning a medida para análisis predictivo, clasificación de datos y automatización de decisiones.",
  },
  {
    question: "¿Ofrecen soporte y mantenimiento después del lanzamiento?",
    answer:
      "Sí, todos nuestros proyectos incluyen una etapa de acompañamiento post-lanzamiento y ofrecemos planes de soporte y monitoreo continuo 24/7 para quienes lo necesitan.",
  },
  {
    question: "¿Cómo empezamos a trabajar juntos?",
    answer:
      "Agenda una consultoría inicial sin costo desde el formulario de contacto. En esa primera llamada entendemos tu problema y te proponemos el siguiente paso, con o sin compromiso.",
  },
];
