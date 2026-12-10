import { company, contact, faqs, founders, serviceGroups, site } from "@/content/site";

// Datos estructurados (schema.org) para que Google entienda quién es la firma,
// qué servicios ofrece y sus preguntas frecuentes.
export function StructuredData() {
  const org = {
    "@type": ["AccountingService", "ProfessionalService"],
    "@id": `${site.url}/#firma`,
    name: site.name,
    legalName: company.legalName,
    url: site.url,
    logo: `${site.url}/img/logo.png`,
    image: `${site.url}/og.jpg`,
    description: site.seoDescription,
    slogan: site.tagline,
    email: contact.email,
    ...(company.phone ? { telephone: company.phone.replace(/\s/g, "") } : {}),
    ...(company.nit ? { taxID: company.nit } : {}),
    address: {
      "@type": "PostalAddress",
      addressLocality: "Bogotá",
      addressRegion: "Bogotá D.C.",
      addressCountry: "CO",
      ...(company.address ? { streetAddress: company.address } : {}),
    },
    areaServed: [
      { "@type": "City", name: "Bogotá" },
      { "@type": "Country", name: "Colombia" },
    ],
    knowsLanguage: "es",
    priceRange: "$$",
    founder: founders.map((f) => ({
      "@type": "Person",
      name: f.name,
      jobTitle: f.role,
      hasOccupation: { "@type": "Occupation", name: f.profession },
    })),
    knowsAbout: site.keywords,
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Servicios de consultoría",
      itemListElement: serviceGroups.map((group) => ({
        "@type": "OfferCatalog",
        name: group.title,
        itemListElement: group.items.map((item) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: item.name, description: item.text },
        })),
      })),
    },
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer service",
      email: contact.email,
      ...(company.phone ? { telephone: company.phone.replace(/\s/g, "") } : {}),
      areaServed: "CO",
      availableLanguage: "es",
    },
    ...(contact.linkedin ? { sameAs: [contact.linkedin] } : {}),
  };

  const data = {
    "@context": "https://schema.org",
    "@graph": [
      org,
      {
        "@type": "WebSite",
        "@id": `${site.url}/#sitio`,
        url: site.url,
        name: site.name,
        inLanguage: "es-CO",
        publisher: { "@id": `${site.url}/#firma` },
      },
      {
        "@type": "FAQPage",
        "@id": `${site.url}/#preguntas`,
        mainEntity: faqs.map((f) => ({
          "@type": "Question",
          name: f.question,
          acceptedAnswer: { "@type": "Answer", text: f.answer },
        })),
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      // El contenido es nuestro propio texto, serializado y sin "<".
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
