import type { Metadata } from "next";
import { LegalHeading, LegalPage, ResponsibleParty } from "@/components/LegalPage";
import { company } from "@/content/site";

export const metadata: Metadata = {
  title: "Términos y condiciones",
  description: "Términos y condiciones de uso del sitio web de ML Global Consultores S.A.S., firma de consultoría contable y financiera en Colombia.",
  alternates: { canonical: "/terminos/" },
};

export default function Terms() {
  return (
    <LegalPage
      current="/terminos/"
      title="Términos y condiciones de uso"
      intro="Estos términos regulan el acceso y uso del sitio web de ML Global Consultores S.A.S. Al navegar en el sitio, usted acepta las condiciones aquí descritas."
    >
      <LegalHeading>1. Titular del sitio</LegalHeading>
      <ResponsibleParty />

      <LegalHeading>2. Objeto del sitio</LegalHeading>
      <p>
        El sitio tiene un propósito informativo sobre los servicios de consultoría contable, fiscal,
        financiera y operativa de {company.legalName}, y facilita canales para solicitar información
        o agendar asesorías.
      </p>

      <LegalHeading>3. Carácter de la información</LegalHeading>
      <p>
        Los contenidos publicados, incluidas las respuestas del asistente virtual, son de carácter
        general y no constituyen asesoría contable, tributaria, financiera ni jurídica para un caso
        particular. Toda asesoría se presta únicamente en el marco de un acuerdo de servicios
        formalizado con la firma.
      </p>

      <LegalHeading>4. Agendamiento y solicitudes</LegalHeading>
      <p>
        Las solicitudes de cita realizadas a través del sitio constituyen una propuesta de fecha y
        hora sujeta a confirmación por parte de nuestro equipo. La cita se entenderá agendada
        únicamente cuando la firma la confirme por escrito.
      </p>

      <LegalHeading>5. Propiedad intelectual</LegalHeading>
      <p>
        Los textos, logotipos, imágenes, diseño y demás contenidos del sitio son propiedad de{" "}
        {company.legalName} o se usan con autorización, y están protegidos por las normas de
        propiedad intelectual. Se prohíbe su reproducción total o parcial sin autorización previa y
        escrita.
      </p>

      <LegalHeading>6. Obligaciones del usuario</LegalHeading>
      <ul>
        <li>Suministrar información veraz en los formularios.</li>
        <li>No utilizar el sitio para fines ilícitos o que afecten a terceros.</li>
        <li>No intentar acceder sin autorización a sistemas o información de la firma.</li>
      </ul>

      <LegalHeading>7. Limitación de responsabilidad</LegalHeading>
      <p>
        La firma no será responsable por decisiones tomadas exclusivamente con base en la
        información general del sitio, ni por interrupciones o fallas técnicas ajenas a su control.
      </p>

      <LegalHeading>8. Enlaces a terceros</LegalHeading>
      <p>
        El sitio puede contener enlaces a servicios de terceros, como WhatsApp o clientes de correo
        electrónico, que se rigen por sus propias políticas.
      </p>

      <LegalHeading>9. Datos personales</LegalHeading>
      <p>
        El tratamiento de datos personales se rige por nuestra{" "}
        <a href="/politica-de-datos/">Política de tratamiento de datos personales</a>.
      </p>

      <LegalHeading>10. Legislación aplicable</LegalHeading>
      <p>
        Estos términos se rigen por las leyes de la República de Colombia. Cualquier controversia
        será resuelta ante las autoridades competentes colombianas.
      </p>
    </LegalPage>
  );
}
