// Todo el texto del sitio vive aquí: para cambiar un dato no hace falta
// tocar los componentes.

export const site = {
  name: "ML Global Consultores",
  legalName: "ML Global Consultores SAS",
  tagline: "Consultoría contable, financiera y operativa",
  description:
    "Firma boutique de consultoría contable, financiera y operativa para emprendedores, pymes y personas naturales en Colombia. Revisoría fiscal, auditoría, outsourcing contable, saneamiento de finanzas y transformación de procesos con metodologías ágiles.",
  url: "https://mlglobalconsultores.com",
  location: "Colombia",
} as const;

// PENDIENTE: completar antes de publicar. Mientras estén vacíos, el botón
// correspondiente no se muestra en la sección de contacto.
export const contact = {
  email: "", // p. ej. "contacto@mlglobalconsultores.com"
  whatsapp: "", // solo dígitos con indicativo, p. ej. "573001234567"
  whatsappDisplay: "", // p. ej. "+57 300 123 4567"
  linkedin: "",
};

export function whatsappLink(message: string) {
  return `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const navLinks = [
  { label: "Nosotras", href: "#nosotras" },
  { label: "Servicios", href: "#servicios" },
  { label: "Empresas", href: "#empresas" },
  { label: "Cómo trabajamos", href: "#metodo" },
  { label: "Fundadoras", href: "#fundadoras" },
] as const;

export const valueProposition = {
  kicker: "No somos solo contadoras",
  title: "Somos la socia que te organiza la casa por dentro.",
  body: "Te ponemos al día con la DIAN, te ordenamos la operación que te está costando plata y te enseñamos a manejar tus deudas para que puedas crecer.",
  promises: [
    {
      title: "Al día con la DIAN",
      text: "Contabilidad, impuestos y revisoría en regla, sin sanciones ni sorpresas.",
    },
    {
      title: "Operación en orden",
      text: "Encontramos los procesos que te cuestan plata y los rediseñamos.",
    },
    {
      title: "Deudas bajo control",
      text: "Una estrategia clara para sanear créditos y volver a crecer.",
    },
  ],
};

export const mission =
  "Brindamos soluciones integrales en consultoría contable, financiera y operativa, que permiten a emprendedores, pymes y personas naturales organizar sus finanzas, cumplir con la normativa y transformar sus procesos con metodologías ágiles. Garantizamos transparencia, cumplimiento legal y decisiones financieras inteligentes para el crecimiento sostenible de nuestros clientes.";

export const vision =
  "Para 2029, ser la firma de consultoría boutique de referencia para pymes y emprendimientos en crecimiento, reconocida por integrar la revisoría y auditoría tradicional con transformación operativa y digital, bajo metodologías ágiles, y por sanear financieramente a más de 200 empresas y personas.";

export const generalObjective =
  "Formalizar, organizar y hacer rentable la operación financiera y operativa de nuestros clientes, a través de servicios contables certificados, consultoría operativa y asesoría financiera especializada, con una estructura sólida, ética y escalable.";

export type ServiceGroup = {
  id: string;
  label: string;
  title: string;
  intro: string;
  items: { name: string; text: string }[];
};

export const serviceGroups: ServiceGroup[] = [
  {
    id: "contables",
    label: "A",
    title: "Servicios contables y financieros",
    intro: "La base: cuentas claras, firmadas y en regla.",
    items: [
      {
        name: "Revisoría fiscal",
        text: "Dictamen y control permanente con rigor técnico y firma responsable.",
      },
      {
        name: "Auditorías internas y externas",
        text: "Revisión independiente de cifras, controles y cumplimiento.",
      },
      {
        name: "Outsourcing contable completo",
        text: "Llevamos tu contabilidad, impuestos y reportes de principio a fin.",
      },
      {
        name: "Saneamiento y organización de finanzas",
        text: "Ponemos al día lo atrasado y dejamos un orden que se sostiene.",
      },
      {
        name: "Cesión de activos",
        text: "Acompañamiento contable y financiero en la transferencia de activos.",
      },
    ],
  },
  {
    id: "consultoria",
    label: "B",
    title: "Consultoría integral",
    intro: "Mirar la operación completa, no solo los libros.",
    items: [
      {
        name: "Diagnóstico y estudios iniciales de empresa",
        text: "Una fotografía honesta de cómo está tu negocio hoy y qué priorizar.",
      },
      {
        name: "Verificación y rediseño de procesos operativos",
        text: "Detectamos reprocesos y fugas de dinero y rediseñamos el flujo.",
      },
      {
        name: "Metodologías ágiles para gestión de proyectos",
        text: "Implementamos Scrum en tu equipo para entregar por ciclos cortos y medibles.",
      },
    ],
  },
  {
    id: "asesorias",
    label: "C",
    title: "Asesorías especializadas",
    intro: "Para personas y dueños de negocio que quieren respirar.",
    items: [
      {
        name: "Asesoría financiera personal",
        text: "Presupuesto, flujo de caja y decisiones de dinero con criterio profesional.",
      },
      {
        name: "Estrategia para créditos y deudas",
        text: "Un plan para sanear, renegociar y priorizar obligaciones financieras.",
      },
    ],
  },
];

export type Pillar = {
  number: string;
  title: string;
  audience: string;
  items: string[];
};

export const pillars: Pillar[] = [
  {
    number: "01",
    title: "Transformación financiera y estrategia",
    audience: "Gerencia general y financiera",
    items: [
      "Diagnóstico financiero y de rentabilidad por producto y canal",
      "Diseño de modelo de costos y pricing",
      "Estructuración de portafolios: tarjetas, crédito y adquirencia",
      "Valoración para fusión, cesión de activos y due diligence operativo",
    ],
  },
  {
    number: "02",
    title: "Medios de pago y core bancario",
    audience: "VP de Operaciones y Tecnología",
    items: [
      "Implementación y estabilización de core bancario (Bantotal y otros)",
      "Implementación de Bre-B, ACH, PSE y Transfiya",
      "Creación y optimización de productos de adquirencia y tarjetas",
      "Interoperabilidad con Redeban, Credibanco y redes de bajo valor",
      "Continuidad operativa y estabilidad de canales 24/7",
    ],
  },
  {
    number: "03",
    title: "Fábrica de operaciones y eficiencia",
    audience: "Dirección de Operaciones",
    items: [
      "Diseño e implementación de fábricas de operaciones desde cero",
      "Automatización de dispersiones masivas: nóminas, subsidios y programas del Estado",
      "Mejora de calidad de datos y contactabilidad (caso con 90 % de mejora)",
      "Reducción de tiempos de desembolso y redescuento",
      "Implementación de gestor documental OnBase",
    ],
  },
  {
    number: "04",
    title: "Riesgo, fraude y gobierno",
    audience: "Riesgo y Cumplimiento",
    items: [
      "Diseño de controles preventivos de riesgo operacional",
      "Modelo de gestión y analítica de fraude en medios de pago",
      "Reducción y control de partidas conciliatorias",
      "Gobierno de proveedores y cumplimiento de SLA",
      "Reportes regulatorios: costos a 35.000 clientes y reportes a franquicias",
    ],
  },
];

export const engagementModel = [
  {
    step: "1",
    title: "Diagnóstico Flash",
    duration: "2 semanas",
    text: "Te decimos cuánto estás perdiendo y dónde. Un informe concreto, con cifras y prioridades.",
  },
  {
    step: "2",
    title: "Implementación por impacto",
    duration: "Por sprints",
    text: "Cobramos por resultado, no por horas. Cada sprint entrega una mejora que se puede medir.",
  },
  {
    step: "3",
    title: "PMO y estabilización",
    duration: "Hasta operar solo",
    text: "Acompañamos hasta que el cambio funciona sin nosotras: te dejamos operando.",
  },
];

export const commitments = [
  {
    value: "0",
    label: "sanciones DIAN y JCC por manejo contable",
    text: "Es la meta con la que llevamos la contabilidad de cada cliente.",
  },
  {
    value: "100 %",
    label: "de los proyectos integrales con Scrum",
    text: "Entregas por sprints, con avances visibles cada pocas semanas.",
  },
  {
    value: "1",
    label: "método estandarizado para cada cliente nuevo",
    text: "Estudio inicial, verificación de procesos y plan de trabajo desde el primer día.",
  },
];

export const values = [
  {
    title: "Rigor técnico",
    text: "Todo lo que firmamos es contablemente impecable.",
  },
  {
    title: "Transparencia",
    text: "Cuentas claras, sin letra pequeña.",
  },
  {
    title: "Transformación real",
    text: "No solo auditamos: mejoramos el proceso.",
  },
  {
    title: "Confidencialidad",
    text: "La información financiera es sagrada.",
  },
  {
    title: "Pragmatismo",
    text: "Metodología Scrum, resultados rápidos y medibles.",
  },
];

export type Founder = {
  name: string;
  initials: string;
  role: string;
  focus: string;
  areas: string[];
};

export const founders: Founder[] = [
  {
    name: "Marisol Rodríguez",
    initials: "MR",
    role: "Socia fundadora · Líder técnica contable y de revisoría fiscal",
    focus:
      "Responde por la calidad técnica de todo lo que firma la firma: contabilidad, impuestos, revisoría fiscal y auditoría. Su trabajo es que cada cliente esté al día y sin sanciones.",
    areas: [
      "Revisoría fiscal",
      "Auditoría interna y externa",
      "Outsourcing contable",
      "Cumplimiento DIAN y JCC",
    ],
  },
  {
    name: "Luz Ángela Rodríguez",
    initials: "LR",
    role: "Socia fundadora · Líder de transformación, procesos y finanzas",
    focus:
      "Lidera la consultoría operativa y financiera: diagnósticos, rediseño de procesos, medios de pago y saneamiento de deudas, con proyectos gestionados por sprints.",
    areas: [
      "Transformación operativa",
      "Medios de pago y core bancario",
      "Estrategia financiera",
      "Metodologías ágiles",
    ],
  },
];
