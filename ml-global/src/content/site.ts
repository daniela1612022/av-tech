// Todo el texto del sitio vive aquí: para cambiar un dato no hace falta
// tocar los componentes. Tono: ejecutivo, tratamiento de "usted".

export const site = {
  name: "ML Global Consultores",
  legalName: "ML Global Consultores S.A.S.",
  tagline: "Con nuestro talento, transformamos empresas",
  description:
    "Firma boutique de consultoría contable, fiscal, financiera y operativa. Revisoría fiscal, auditoría, outsourcing contable NIIF, saneamiento financiero y transformación de procesos para empresas, emprendedores y entidades financieras en Colombia.",
  url: "https://mlconsultores.co",
  location: "Bogotá, Colombia",
  seoTitle: "ML Global Consultores | Consultoría contable, revisoría fiscal y asesoría tributaria en Bogotá",
  seoDescription:
    "Firma de consultoría contable y financiera en Bogotá, con atención en todo Colombia y el exterior: revisoría fiscal, auditoría, outsourcing contable NIIF, asesoría tributaria ante la DIAN y saneamiento financiero. Agende un Diagnóstico Flash.",
  keywords: [
    "consultoría contable Bogotá",
    "consultoría contable Colombia",
    "revisor fiscal Bogotá",
    "contador en Bogotá",
    "firma contable en Bogotá",
    "asesoría tributaria Bogotá",
    "firma de contadores",
    "revisoría fiscal",
    "auditoría externa",
    "outsourcing contable",
    "contabilidad NIIF",
    "asesoría tributaria DIAN",
    "saneamiento financiero",
    "planeación tributaria",
    "consultoría financiera para pymes",
    "reingeniería de procesos",
    "estructuración de deuda",
  ],
  // Código de verificación de Google Search Console (meta "google-site-verification").
  googleVerification: "",
  // ID de medición de Google Analytics 4 (p. ej. "G-XXXXXXX"). Solo se carga si el
  // visitante acepta las cookies.
  gaId: "",
} as const;

// Canales de contacto. Los botones de WhatsApp solo aparecen si hay número.
export const contact = {
  email: "servicioalcliente@mlconsultores.co",
  whatsapp: "573132867046",
  whatsappDisplay: "+57 313 286 7046",
  linkedin: "", // PENDIENTE: URL de la página de empresa en LinkedIn
  directory: [
    { label: "Servicio al cliente", email: "servicioalcliente@mlconsultores.co" },
    { label: "Facturación", email: "facturacion@mlconsultores.co" },
    { label: "Administración", email: "admin@mlconsultores.co" },
  ],
};

export const quickMessage =
  "Buen día. Me interesa conocer los servicios de ML Global Consultores para mi organización.";

export function whatsappLink(message: string = quickMessage) {
  return `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(message)}`;
}

export function mailLink(subject = "Solicitud de información", body = quickMessage) {
  return `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export const valueProposition = {
  short: "Contabilidad, impuestos y finanzas en orden para que su empresa crezca con respaldo.",
  highlights: ["Cumplimiento DIAN", "Eficiencia operativa", "Solidez financiera"],
  body: "Somos el aliado estratégico que estructura su organización desde adentro: aseguramos el cumplimiento tributario ante la DIAN, optimizamos los procesos que hoy generan pérdidas y diseñamos una estrategia financiera sólida para su crecimiento.",
  promises: [
    {
      title: "Cumplimiento garantizado",
      text: "Contabilidad, impuestos y revisoría fiscal en regla, sin contingencias.",
    },
    {
      title: "Eficiencia operativa",
      text: "Identificamos las ineficiencias que impactan su rentabilidad y las corregimos.",
    },
    {
      title: "Solidez financiera",
      text: "Estructuración de deuda y estrategia de crédito para crecer con respaldo.",
    },
  ],
};

export const whoWeAre =
  "ML Global Consultores es una firma fundada por Marisol y Luz Ángela Rodríguez, con 21 años de trayectoria en el sector bancario y el sector real. Hemos auditado, saneado y estructurado operaciones que hoy facturan miles de millones de pesos. Nuestro propósito: transformar organizaciones con rigor técnico y visión estratégica.";

export const whatWeTransform =
  "Acompañamos a compañías que han crecido sin una estructura que las respalde. Resolvemos la falta de control en sus procesos contables, operativos y de talento humano, que se traduce en pérdida de recursos, tiempo y oportunidades de negocio. Implementamos reingeniería contable, digitalización de procesos y gestión efectiva del talento para lograr eficiencia, cumplimiento y mejora continua.";

export type PurposeItem = {
  label: string;
  statement: string;
  text: string;
  points: string[];
};

export const mission: PurposeItem = {
  label: "Misión",
  statement: "Ordenar, optimizar y proteger las finanzas de cada organización que acompañamos.",
  text: "Brindamos consultoría contable, financiera y operativa integral para que empresas, emprendedores y personas naturales cumplan la normativa vigente y transformen sus procesos con metodologías ágiles, transparencia y decisiones orientadas al crecimiento sostenible.",
  points: [
    "Consultoría contable, financiera y operativa",
    "Cumplimiento normativo ante DIAN y bajo NIIF",
    "Metodologías ágiles con total transparencia",
  ],
};

export const vision: PurposeItem = {
  label: "Visión 2029",
  statement: "Ser la firma boutique de referencia para las empresas que crecen en Colombia.",
  text: "Reconocida por integrar la revisoría fiscal y la auditoría tradicional con la transformación operativa y digital, bajo metodologías ágiles y con resultados medibles.",
  points: [
    "Más de 200 empresas y personas saneadas financieramente",
    "Revisoría fiscal integrada a la transformación digital",
    "Referente boutique para pymes y empresas en crecimiento",
  ],
};

export type ServiceGroup = {
  id: string;
  label: string;
  title: string;
  intro: string;
  items: { name: string; text: string }[];
};

export const serviceGroups: ServiceGroup[] = [
  {
    id: "reingenieria",
    label: "1",
    title: "Reingeniería contable y fiscal",
    intro: "Información financiera confiable, oportuna y conforme a la normativa.",
    items: [
      {
        name: "Saneamiento y organización financiera",
        text: "Depuración de cifras, actualización de obligaciones y estructura contable sostenible.",
      },
      {
        name: "Outsourcing contable bajo NIIF",
        text: "Gestión integral de contabilidad, impuestos y reportes con estándares internacionales.",
      },
      {
        name: "Revisoría fiscal y auditoría",
        text: "Aseguramiento independiente, interno y externo, con dictamen y firma responsable.",
      },
    ],
  },
  {
    id: "operativa",
    label: "2",
    title: "Dirección operativa y eficiencia",
    intro: "Procesos rediseñados para reducir costos y acelerar resultados.",
    items: [
      {
        name: "Diagnóstico y rediseño de procesos",
        text: "Levantamiento, análisis de brechas y rediseño de la cadena operativa.",
      },
      {
        name: "Implementación de metodologías ágiles",
        text: "Adopción de Scrum para gestionar proyectos con entregables medibles.",
      },
      {
        name: "Digitalización y control de facturación",
        text: "Facturación electrónica trazable, conciliada y bajo control permanente.",
      },
    ],
  },
  {
    id: "blindaje",
    label: "3",
    title: "Blindaje y crecimiento",
    intro: "Protección del patrimonio y bases sólidas para la expansión.",
    items: [
      {
        name: "Prevención y detección de fraude",
        text: "Controles y análisis para identificar y mitigar riesgos internos y externos.",
      },
      {
        name: "Saneamiento de créditos y cesión de activos",
        text: "Estrategia de reestructuración de pasivos y transferencia de activos con respaldo técnico.",
      },
      {
        name: "Asesoría en crédito, deuda y talento",
        text: "Decisiones de financiación acertadas y equipos alineados con los objetivos.",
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
    audience: "Gerencia General y Financiera",
    items: [
      "Diagnóstico financiero y de rentabilidad por producto y canal",
      "Diseño de modelos de costos y estrategia de precios",
      "Estructuración de portafolios: tarjetas, crédito y adquirencia",
      "Valoración para fusiones, cesión de activos y due diligence operativo",
    ],
  },
  {
    number: "02",
    title: "Medios de pago y core bancario",
    audience: "Vicepresidencias de Operaciones y Tecnología",
    items: [
      "Implementación y estabilización de core bancario (Bantotal, entre otros)",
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
      "Diseño e implementación de fábricas de operaciones",
      "Automatización de dispersiones masivas: nóminas, subsidios y programas del Estado",
      "Mejora de calidad de datos y contactabilidad (caso de éxito: 90 % de mejora)",
      "Reducción de tiempos de desembolso y redescuento",
      "Implementación del gestor documental OnBase",
    ],
  },
  {
    number: "04",
    title: "Riesgo, fraude y gobierno corporativo",
    audience: "Riesgo y Cumplimiento",
    items: [
      "Diseño de controles preventivos de riesgo operacional",
      "Modelo de gestión y analítica de fraude en medios de pago",
      "Reducción y control de partidas conciliatorias",
      "Gobierno de proveedores y cumplimiento de ANS",
      "Reportes regulatorios: costeo para 35.000 clientes y reportes a franquicias",
    ],
  },
];

export const engagementModel = [
  {
    step: "01",
    title: "Diagnóstico Flash",
    duration: "2 semanas",
    text: "Cuantificamos las pérdidas y sus causas raíz. Usted recibe un informe ejecutivo con cifras, riesgos y prioridades de acción.",
    deliverables: ["Informe ejecutivo cuantificado", "Mapa de riesgos fiscales", "Hoja de ruta priorizada"],
  },
  {
    step: "02",
    title: "Implementación por impacto",
    duration: "Sprints de 2 a 4 semanas",
    text: "Ejecutamos la hoja de ruta en ciclos cortos. Los honorarios se ligan a resultados, no a horas, y cada sprint entrega una mejora verificable.",
    deliverables: ["Backlog priorizado por impacto", "Revisión de resultados por sprint", "Indicadores de ahorro y control"],
  },
  {
    step: "03",
    title: "PMO y estabilización",
    duration: "Hasta la autonomía",
    text: "Gobernamos el cambio desde una oficina de proyectos hasta que su equipo lo sostiene de forma autónoma.",
    deliverables: ["Tablero de control gerencial", "Procesos documentados", "Transferencia de conocimiento"],
  },
];

export const commitments = [
  { value: "0", label: "sanciones DIAN y JCC por gestión contable: nuestra meta con cada cliente" },
  { value: "100 %", label: "de los proyectos de consultoría bajo Scrum" },
  { value: "1", label: "metodología estandarizada para cada nuevo cliente" },
];

export type Value = {
  title: string;
  text: string;
  icon: "shield" | "eye" | "spark" | "lock" | "bolt";
};

export const values: Value[] = [
  { title: "Rigor técnico", text: "Todo lo que firmamos es contablemente impecable.", icon: "shield" },
  { title: "Transparencia", text: "Información clara y completa, sin letra pequeña.", icon: "eye" },
  { title: "Transformación real", text: "No solo auditamos: mejoramos los procesos.", icon: "spark" },
  {
    title: "Confidencialidad",
    text: "La información financiera de nuestros clientes es inviolable.",
    icon: "lock",
  },
  { title: "Pragmatismo", text: "Metodología Scrum con resultados rápidos y medibles.", icon: "bolt" },
];

export type Founder = {
  name: string;
  profession: string;
  role: string;
  photo: string;
  focus: string;
  areas: string[];
  email: string;
};

export const founders: Founder[] = [
  {
    name: "Marisol Rodríguez Cristancho",
    profession: "Contadora Pública",
    role: "Directora de Consultoría Fiscal Internacional y Aseguramiento",
    photo: "/img/marisol.webp",
    focus:
      "Lidera el área técnica contable y de aseguramiento: contabilidad bajo NIIF, gestión tributaria, revisoría fiscal y auditoría, con el objetivo de que cada cliente opere en pleno cumplimiento.",
    areas: ["Revisoría fiscal", "Auditoría", "NIIF", "Tributaria"],
    email: "m.rodriguez@mlconsultores.co",
  },
  {
    name: "Luz Ángela Rodríguez C.",
    profession: "Administradora Financiera",
    role: "Directora de Gestión Corporativa y Desarrollo de Negocios",
    photo: "/img/luz-angela.webp",
    focus:
      "Lidera la transformación operativa y financiera: diagnóstico, rediseño de procesos, medios de pago, estructuración de deuda y desarrollo de negocios, con gestión de proyectos por sprints.",
    areas: ["Procesos", "Medios de pago", "Finanzas", "Agilidad"],
    email: "l.rodriguez@mlconsultores.co",
  },
];

export const stats = [
  { value: "21", suffix: "años", label: "de trayectoria en banca y sector real" },
  { value: "2", suffix: "semanas", label: "para un Diagnóstico Flash con cifras" },
  { value: "+200", suffix: "", label: "empresas y personas por sanear al 2029" },
  { value: "0", suffix: "sanciones", label: "DIAN y JCC: nuestra meta con cada cliente" },
];

export type FaqItem = {
  question: string;
  answer: string;
  // Palabras que el asistente usa para encontrar esta respuesta.
  keywords: string[];
};

export const faqs: FaqItem[] = [
  {
    question: "¿A qué tipo de organizaciones atienden?",
    answer:
      "Atendemos empresas en crecimiento, pymes, emprendedores y personas naturales que requieren ordenar su información financiera, así como entidades financieras que buscan eficiencia operativa, desarrollo de medios de pago o control de riesgo.",
    keywords: ["clientes", "pyme", "pymes", "empresa", "empresas", "emprendedor", "persona", "quien", "quién", "atienden", "organizacion", "organización"],
  },
  {
    question: "¿En qué consiste el Diagnóstico Flash?",
    answer:
      "Es la fase inicial de todo proyecto. Durante dos semanas analizamos su operación y sus cifras, y entregamos un informe ejecutivo que cuantifica las pérdidas, identifica sus causas y establece las prioridades de acción.",
    keywords: ["diagnostico", "diagnóstico", "flash", "empezar", "inicio", "primer", "paso", "consiste"],
  },
  {
    question: "¿Cuál es su modelo de honorarios?",
    answer:
      "Los servicios contables recurrentes se cotizan según el volumen y la complejidad de la operación. En consultoría, los honorarios se vinculan al impacto y no a las horas invertidas: cada etapa tiene entregables y resultados medibles. Con gusto le enviamos una propuesta.",
    keywords: ["precio", "precios", "costo", "costos", "cuesta", "cobran", "tarifa", "honorarios", "valor", "cotizacion", "cotización", "pagar"],
  },
  {
    question: "Mi empresa tiene obligaciones pendientes con la DIAN. ¿Pueden apoyarnos?",
    answer:
      "Sí. El saneamiento y la organización financiera forman parte de nuestro primer pilar: actualizamos la contabilidad y las obligaciones tributarias, y dejamos una estructura sostenible que previene sanciones.",
    keywords: ["dian", "atrasado", "pendientes", "impuestos", "sancion", "sanción", "sanciones", "declaracion", "declaración", "renta", "iva", "tributario", "tributaria"],
  },
  {
    question: "¿Prestan servicios contables bajo NIIF?",
    answer:
      "Sí. Nuestro outsourcing contable opera bajo estándares NIIF e incluye contabilidad, impuestos y reportes. Adicionalmente, prestamos servicios de revisoría fiscal y auditoría interna y externa.",
    keywords: ["niif", "contabilidad", "contable", "outsourcing", "revisoria", "revisoría", "auditoria", "auditoría", "revisor"],
  },
  {
    question: "¿Asesoran en reestructuración de créditos y deudas?",
    answer:
      "Sí. Diseñamos estrategias para sanear, priorizar y renegociar obligaciones financieras, tanto empresariales como personales, y brindamos asesoría financiera para recuperar el control del flujo de caja.",
    keywords: ["deuda", "deudas", "credito", "crédito", "creditos", "créditos", "banco", "personal", "prestamo", "préstamo", "reestructuracion", "reestructuración"],
  },
  {
    question: "¿Cómo protegen la información de nuestra organización?",
    answer:
      "La confidencialidad es uno de nuestros valores esenciales. La información se utiliza exclusivamente para el alcance contratado, con acceso restringido y conforme a nuestra Política de Tratamiento de Datos Personales (Ley 1581 de 2012).",
    keywords: ["confidencial", "confidencialidad", "informacion", "información", "datos", "seguridad", "privacidad", "proteccion", "protección"],
  },
  {
    question: "¿Por qué gestionan los proyectos con Scrum?",
    answer:
      "Porque permite obtener resultados rápidos y medibles: cada proyecto se divide en sprints cortos con avances verificables, en lugar de un único informe al cierre.",
    keywords: ["scrum", "agil", "ágil", "agiles", "ágiles", "sprint", "sprints", "metodologia", "metodología", "tiempo", "tarda", "duracion", "duración"],
  },
  {
    question: "¿Atienden fuera de Bogotá?",
    answer:
      "Sí. Atendemos de forma presencial en Bogotá y de manera virtual a clientes en todo Colombia y en el exterior, incluidas empresas extranjeras con operaciones u obligaciones tributarias en el país.",
    keywords: ["bogota", "bogotá", "ciudad", "ciudades", "fuera", "virtual", "presencial", "exterior", "internacional", "extranjero", "oficina", "donde", "dónde", "ubicacion", "ubicación"],
  },
];

// Datos del responsable para las políticas legales (Ley 1581 de 2012).
// PENDIENTE: completar NIT, dirección y teléfono. Las líneas vacías no se muestran.
export const company = {
  legalName: "ML Global Consultores S.A.S.",
  nit: "",
  address: "",
  city: "Bogotá D.C., Colombia",
  coverage: "Presencial en Bogotá · Virtual en todo Colombia y el exterior",
  phone: "+57 313 286 7046",
  privacyEmail: "servicioalcliente@mlconsultores.co",
  policiesUpdated: "10 de diciembre de 2026",
};

export type Audience = {
  title: string;
  text: string;
  icon: "rocket" | "building" | "user" | "bank";
};

export const audiences: Audience[] = [
  {
    title: "Emprendedores",
    text: "Formalización desde el inicio, con contabilidad y obligaciones tributarias en regla.",
    icon: "rocket",
  },
  {
    title: "Pymes en crecimiento",
    text: "Control de costos, procesos ordenados y una estructura preparada para escalar.",
    icon: "building",
  },
  {
    title: "Personas naturales",
    text: "Declaraciones, planeación financiera y estrategia de reestructuración de deudas.",
    icon: "user",
  },
  {
    title: "Entidades financieras",
    text: "Medios de pago, core bancario, fábricas de operaciones y control de fraude.",
    icon: "bank",
  },
];

export const marqueeItems = [
  "Revisoría fiscal",
  "Outsourcing contable NIIF",
  "Auditoría interna y externa",
  "Saneamiento financiero",
  "Rediseño de procesos",
  "Metodologías ágiles",
  "Facturación electrónica",
  "Prevención de fraude",
  "Cesión de activos",
  "Reestructuración de deuda",
  "Medios de pago",
  "Gestión del talento",
];

export const legalLinks = [
  {
    label: "Política de tratamiento de datos",
    short: "Datos personales",
    description: "Cómo recolectamos, usamos y protegemos su información (Ley 1581 de 2012).",
    href: "/politica-de-datos/",
    icon: "shield",
  },
  {
    label: "Términos y condiciones",
    short: "Términos de uso",
    description: "Condiciones de acceso y uso del sitio y de sus contenidos.",
    href: "/terminos/",
    icon: "ledger",
  },
  {
    label: "Política de cookies",
    short: "Cookies",
    description: "Qué se almacena en su navegador y cómo controlarlo.",
    href: "/cookies/",
    icon: "cookie",
  },
] as const;
