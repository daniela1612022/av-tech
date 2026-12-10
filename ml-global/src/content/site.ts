// Todo el texto del sitio vive aquí: para cambiar un dato no hace falta
// tocar los componentes.

export const site = {
  name: "ML Global Consultores",
  legalName: "ML Global Consultores SAS",
  tagline: "Con nuestro talento, transformamos empresas",
  description:
    "Firma boutique de consultoría contable, financiera y operativa para emprendedores, pymes y personas naturales en Colombia. Revisoría fiscal, auditoría, outsourcing contable, saneamiento de finanzas y transformación de procesos con metodologías ágiles.",
  url: "https://mlconsultores.co",
  location: "Colombia",
} as const;

// El formulario envía por WhatsApp si hay número; si no, por correo a `email`.
export const contact = {
  email: "servicioalcliente@mlconsultores.co",
  whatsapp: "", // PENDIENTE: solo dígitos con indicativo, p. ej. "573001234567"
  whatsappDisplay: "", // p. ej. "+57 300 123 4567"
  linkedin: "", // PENDIENTE: URL de la página de empresa en LinkedIn
  directory: [
    { label: "Servicio al cliente", email: "servicioalcliente@mlconsultores.co" },
    { label: "Facturación", email: "facturacion@mlconsultores.co" },
    { label: "Administración", email: "admin@mlconsultores.co" },
  ],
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
  kicker: "ML Global Consultores S.A.S",
  title: "Con nuestro talento, transformamos empresas.",
  body: "No somos solo contadoras: somos la socia que te organiza la casa por dentro. Te ponemos al día con la DIAN, te ordenamos la operación que te está costando plata y te enseñamos a manejar tus deudas para que puedas crecer.",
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

export const whoWeAre =
  "Somos Marisol y Luz Ángela Rodríguez, hermanas, con 21 años de experiencia en banca y sector real. Hemos auditado, saneado y ordenado operaciones que hoy facturan miles de millones. ML Global nace para transformar las empresas.";

export const whatWeTransform =
  "Transformamos todo tipo de compañías que han avanzado sin estructura. Resolvemos la falta de control en sus procesos contables, operativos y de talento humano, que les hace perder dinero, tiempo y oportunidades. Implementamos reingeniería contable, digitalización de procesos y gestión efectiva de colaboradores para lograr eficiencia, cumplimiento y mejora continua.";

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
    id: "reingenieria",
    label: "1",
    title: "Reingeniería contable y fiscal",
    intro: "La base: cuentas claras, firmadas y en regla.",
    items: [
      {
        name: "Saneamiento y organización financiera",
        text: "Ponemos al día lo atrasado y dejamos un orden que se sostiene.",
      },
      {
        name: "Outsourcing contable con estándar NIIF",
        text: "Llevamos tu contabilidad, impuestos y reportes bajo normas internacionales.",
      },
      {
        name: "Revisoría fiscal y auditoría interna y externa",
        text: "Control independiente de cifras y cumplimiento, con firma responsable.",
      },
    ],
  },
  {
    id: "operativa",
    label: "2",
    title: "Dirección operativa y eficiencia",
    intro: "Mirar la operación completa, no solo los libros.",
    items: [
      {
        name: "Diagnóstico y rediseño de procesos operativos",
        text: "Detectamos reprocesos y fugas de dinero y rediseñamos el flujo.",
      },
      {
        name: "Implementación de metodologías ágiles",
        text: "Scrum en tu equipo para entregar por ciclos cortos y medibles.",
      },
      {
        name: "Digitalización y control de facturación",
        text: "Facturación electrónica ordenada, trazable y conciliada.",
      },
    ],
  },
  {
    id: "blindaje",
    label: "3",
    title: "Blindaje y crecimiento",
    intro: "Proteger lo construido y preparar el siguiente paso.",
    items: [
      {
        name: "Detección de fraude interno y externo",
        text: "Controles y análisis para encontrar y cerrar las fugas.",
      },
      {
        name: "Saneamiento de créditos y cesión de activos",
        text: "Una estrategia para ordenar obligaciones y transferir activos con respaldo.",
      },
      {
        name: "Asesoría de créditos, deudas y gestión de talento",
        text: "Decisiones de financiación y un equipo bien gestionado para crecer.",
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
      "Responde por la calidad técnica de todo lo que firma la firma: contabilidad bajo NIIF, impuestos, revisoría fiscal y auditoría. Su trabajo es que cada cliente esté al día y sin sanciones.",
    areas: ["Revisoría fiscal", "Auditoría", "NIIF", "Cumplimiento DIAN y JCC"],
    email: "m.rodriguez@mlconsultores.co",
  },
  {
    name: "Luz Ángela Rodríguez C.",
    profession: "Administradora Financiera",
    role: "Directora de Gestión Corporativa y Desarrollo de Negocios",
    photo: "/img/luz-angela.webp",
    focus:
      "Lidera la transformación operativa y financiera: diagnósticos, rediseño de procesos, medios de pago, créditos y desarrollo de negocios, con proyectos gestionados por sprints.",
    areas: ["Procesos y eficiencia", "Medios de pago", "Créditos y deudas", "Metodologías ágiles"],
    email: "l.rodriguez@mlconsultores.co",
  },
];

export const stats = [
  { value: "21", suffix: "años", label: "de experiencia en banca y sector real" },
  { value: "2", suffix: "semanas", label: "para un Diagnóstico Flash con cifras" },
  { value: "+200", suffix: "", label: "empresas y personas por sanear al 2029" },
  { value: "0", suffix: "sanciones", label: "DIAN y JCC: la meta con cada cliente" },
];

export type FaqItem = {
  question: string;
  answer: string;
  // Palabras que el asistente usa para encontrar esta respuesta.
  keywords: string[];
};

export const faqs: FaqItem[] = [
  {
    question: "¿Con qué tipo de clientes trabajan?",
    answer:
      "Con emprendedores, pymes y personas naturales que necesitan ordenar sus finanzas, y con empresas y entidades financieras que buscan eficiencia operativa, medios de pago o control de riesgo.",
    keywords: ["clientes", "pyme", "pymes", "empresa", "emprendedor", "persona", "quien", "quién"],
  },
  {
    question: "¿Qué es el Diagnóstico Flash?",
    answer:
      "Es nuestro punto de partida: en 2 semanas revisamos tu operación y tus cifras y te entregamos un informe concreto con cuánto estás perdiendo, dónde y qué priorizar.",
    keywords: ["diagnostico", "diagnóstico", "flash", "empezar", "inicio", "primer", "paso"],
  },
  {
    question: "¿Cómo cobran sus servicios?",
    answer:
      "Los servicios contables recurrentes se cotizan según el tamaño de tu operación. En consultoría cobramos por impacto, no por horas: cada etapa tiene entregables y resultados medibles. Escríbenos y te enviamos una propuesta.",
    keywords: ["precio", "precios", "costo", "cuesta", "cobran", "tarifa", "valor", "cotizacion", "cotización", "pagar"],
  },
  {
    question: "Estoy atrasado con la DIAN, ¿pueden ayudarme?",
    answer:
      "Sí. El saneamiento y la organización financiera son parte de nuestro primer pilar: ponemos al día tu contabilidad e impuestos y dejamos un orden que se sostiene, para evitar sanciones.",
    keywords: ["dian", "atrasado", "impuestos", "sancion", "sanción", "sanciones", "declaracion", "declaración", "renta", "iva"],
  },
  {
    question: "¿Llevan la contabilidad bajo NIIF?",
    answer:
      "Sí. Nuestro outsourcing contable trabaja con estándar NIIF e incluye contabilidad, impuestos y reportes. También hacemos revisoría fiscal y auditoría interna y externa.",
    keywords: ["niif", "contabilidad", "contable", "outsourcing", "revisoria", "revisoría", "auditoria", "auditoría", "revisor"],
  },
  {
    question: "¿Ayudan con deudas y créditos personales?",
    answer:
      "Sí. Diseñamos una estrategia para sanear, priorizar y renegociar créditos y deudas, y ofrecemos asesoría financiera personal para que vuelvas a tener el control.",
    keywords: ["deuda", "deudas", "credito", "crédito", "creditos", "créditos", "banco", "personal", "prestamo", "préstamo"],
  },
  {
    question: "¿Cómo protegen la información de mi empresa?",
    answer:
      "La confidencialidad es uno de nuestros valores: la información financiera es sagrada. Solo la usamos para el trabajo acordado y con acceso restringido.",
    keywords: ["confidencial", "confidencialidad", "informacion", "información", "datos", "seguridad", "privacidad"],
  },
  {
    question: "¿Por qué trabajan con Scrum?",
    answer:
      "Porque entrega resultados rápidos y medibles: dividimos cada proyecto en sprints cortos, con avances visibles cada pocas semanas en lugar de un informe al final.",
    keywords: ["scrum", "agil", "ágil", "agiles", "ágiles", "sprint", "sprints", "metodologia", "metodología", "tiempo", "cuanto tarda", "cuánto"],
  },
];
