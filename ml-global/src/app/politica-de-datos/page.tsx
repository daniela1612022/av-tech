import type { Metadata } from "next";
import { LegalHeading, LegalPage, ResponsibleParty } from "@/components/LegalPage";
import { company } from "@/content/site";

export const metadata: Metadata = {
  title: "Política de tratamiento de datos personales",
  description: "Política de tratamiento de datos personales de ML Global Consultores S.A.S. conforme a la Ley 1581 de 2012: finalidades, derechos de los titulares y procedimiento de consultas y reclamos.",
  alternates: { canonical: "/politica-de-datos/" },
};

export default function DataPolicy() {
  return (
    <LegalPage
      current="/politica-de-datos/"
      title="Política de tratamiento de datos personales"
      intro="En cumplimiento de la Ley Estatutaria 1581 de 2012 y el Decreto 1377 de 2013 (compilado en el Decreto 1074 de 2015), ML Global Consultores S.A.S. adopta la presente política para el tratamiento de los datos personales que recolecta."
    >
      <LegalHeading>1. Responsable del tratamiento</LegalHeading>
      <ResponsibleParty />

      <LegalHeading>2. Alcance</LegalHeading>
      <p>
        Esta política aplica a los datos personales de clientes, prospectos, proveedores,
        colaboradores y visitantes del sitio web que sean recolectados, almacenados, usados,
        circulados o suprimidos por {company.legalName}.
      </p>

      <LegalHeading>3. Datos que recolectamos</LegalHeading>
      <p>
        A través de los formularios de contacto, agendamiento y del asistente virtual podemos
        recolectar: nombre completo, empresa, correo electrónico, número de teléfono y la
        información que usted decida compartir sobre su consulta. No solicitamos datos sensibles a
        través del sitio web.
      </p>

      <LegalHeading>4. Finalidades del tratamiento</LegalHeading>
      <ul>
        <li>Atender solicitudes de información, cotizaciones y agendamiento de asesorías.</li>
        <li>Prestar los servicios contratados y gestionar la relación contractual.</li>
        <li>Enviar propuestas comerciales e información relacionada con nuestros servicios.</li>
        <li>Cumplir obligaciones legales, contables y tributarias.</li>
        <li>Elaborar estadísticas internas para mejorar la calidad del servicio.</li>
      </ul>

      <LegalHeading>5. Derechos de los titulares</LegalHeading>
      <p>De acuerdo con el artículo 8 de la Ley 1581 de 2012, usted tiene derecho a:</p>
      <ul>
        <li>Conocer, actualizar y rectificar sus datos personales.</li>
        <li>Solicitar prueba de la autorización otorgada.</li>
        <li>Ser informado sobre el uso que se ha dado a sus datos.</li>
        <li>
          Presentar quejas ante la Superintendencia de Industria y Comercio por infracciones a la
          normativa.
        </li>
        <li>
          Revocar la autorización y/o solicitar la supresión de sus datos cuando no exista un deber
          legal o contractual de conservarlos.
        </li>
        <li>Acceder en forma gratuita a sus datos personales objeto de tratamiento.</li>
      </ul>

      <LegalHeading>6. Autorización</LegalHeading>
      <p>
        El tratamiento de datos requiere la autorización previa, expresa e informada del titular. Al
        marcar la casilla de autorización en nuestros formularios, usted acepta el tratamiento de
        sus datos conforme a esta política.
      </p>

      <LegalHeading>7. Procedimiento para consultas y reclamos</LegalHeading>
      <p>
        Las solicitudes deben dirigirse al correo{" "}
        <a href={`mailto:${company.privacyEmail}`}>{company.privacyEmail}</a>, indicando nombre,
        documento de identidad, descripción de la solicitud y datos de contacto.
      </p>
      <ul>
        <li>
          <strong>Consultas:</strong> se atenderán en un término máximo de diez (10) días hábiles
          contados a partir de su recibo, prorrogables por cinco (5) días hábiles adicionales.
        </li>
        <li>
          <strong>Reclamos:</strong> se atenderán en un término máximo de quince (15) días hábiles,
          prorrogables por ocho (8) días hábiles adicionales, conforme al artículo 15 de la Ley 1581
          de 2012.
        </li>
      </ul>

      <LegalHeading>8. Seguridad y confidencialidad</LegalHeading>
      <p>
        Adoptamos medidas técnicas, humanas y administrativas razonables para proteger los datos
        personales contra adulteración, pérdida, consulta o acceso no autorizado. La información
        financiera de nuestros clientes se maneja bajo estrictos criterios de confidencialidad.
      </p>

      <LegalHeading>9. Transferencia y transmisión</LegalHeading>
      <p>
        Los datos personales no serán vendidos ni cedidos a terceros. Podrán ser transmitidos a
        proveedores que presten servicios a la firma (por ejemplo, alojamiento web o correo
        electrónico), quienes estarán obligados a garantizar su confidencialidad y seguridad.
      </p>

      <LegalHeading>10. Vigencia</LegalHeading>
      <p>
        Esta política rige a partir de su publicación. Los datos se conservarán durante el tiempo
        necesario para cumplir las finalidades descritas y las obligaciones legales aplicables.
        Cualquier modificación sustancial será informada a través de este sitio web.
      </p>
    </LegalPage>
  );
}
