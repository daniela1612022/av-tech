import type { Metadata } from "next";
import { LegalPage, ResponsibleParty } from "@/components/LegalPage";
import { company } from "@/content/site";

export const metadata: Metadata = { title: "Términos y condiciones" };

export default function Terms() {
  return (
    <LegalPage
      title="Términos y condiciones de uso"
      intro="Estos términos regulan el acceso y uso del sitio web de ML Global Consultores S.A.S. Al navegar en el sitio, usted acepta las condiciones aquí descritas."
    >
      <h2>1. Titular del sitio</h2>
      <ResponsibleParty />

      <h2>2. Objeto del sitio</h2>
      <p>
        El sitio tiene un propósito informativo sobre los servicios de consultoría contable, fiscal,
        financiera y operativa de {company.legalName}, y facilita canales para solicitar información
        o agendar asesorías.
      </p>

      <h2>3. Carácter de la información</h2>
      <p>
        Los contenidos publicados, incluidas las respuestas del asistente virtual, son de carácter
        general y no constituyen asesoría contable, tributaria, financiera ni jurídica para un caso
        particular. Toda asesoría se presta únicamente en el marco de un acuerdo de servicios
        formalizado con la firma.
      </p>

      <h2>4. Agendamiento y solicitudes</h2>
      <p>
        Las solicitudes de cita realizadas a través del sitio constituyen una propuesta de fecha y
        hora sujeta a confirmación por parte de nuestro equipo. La cita se entenderá agendada
        únicamente cuando la firma la confirme por escrito.
      </p>

      <h2>5. Propiedad intelectual</h2>
      <p>
        Los textos, logotipos, imágenes, diseño y demás contenidos del sitio son propiedad de{" "}
        {company.legalName} o se usan con autorización, y están protegidos por las normas de
        propiedad intelectual. Se prohíbe su reproducción total o parcial sin autorización previa y
        escrita.
      </p>

      <h2>6. Obligaciones del usuario</h2>
      <ul>
        <li>Suministrar información veraz en los formularios.</li>
        <li>No utilizar el sitio para fines ilícitos o que afecten a terceros.</li>
        <li>No intentar acceder sin autorización a sistemas o información de la firma.</li>
      </ul>

      <h2>7. Limitación de responsabilidad</h2>
      <p>
        La firma no será responsable por decisiones tomadas exclusivamente con base en la
        información general del sitio, ni por interrupciones o fallas técnicas ajenas a su control.
      </p>

      <h2>8. Enlaces a terceros</h2>
      <p>
        El sitio puede contener enlaces a servicios de terceros, como WhatsApp o clientes de correo
        electrónico, que se rigen por sus propias políticas.
      </p>

      <h2>9. Datos personales</h2>
      <p>
        El tratamiento de datos personales se rige por nuestra{" "}
        <a href="/politica-de-datos/">Política de tratamiento de datos personales</a>.
      </p>

      <h2>10. Legislación aplicable</h2>
      <p>
        Estos términos se rigen por las leyes de la República de Colombia. Cualquier controversia
        será resuelta ante las autoridades competentes colombianas.
      </p>
    </LegalPage>
  );
}
