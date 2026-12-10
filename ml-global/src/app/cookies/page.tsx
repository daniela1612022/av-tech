import type { Metadata } from "next";
import { LegalHeading, LegalPage } from "@/components/LegalPage";
import { company } from "@/content/site";

export const metadata: Metadata = { title: "Política de cookies" };

export default function Cookies() {
  return (
    <LegalPage
      current="/cookies/"
      title="Política de cookies"
      intro="Explicamos de forma transparente qué información se almacena en su navegador cuando visita nuestro sitio."
    >
      <LegalHeading>1. ¿Qué son las cookies?</LegalHeading>
      <p>
        Las cookies y tecnologías similares (como el almacenamiento local del navegador) son
        pequeños archivos o registros que un sitio web guarda en su dispositivo para recordar
        información sobre su visita.
      </p>

      <LegalHeading>2. ¿Qué utiliza este sitio?</LegalHeading>
      <p>
        Este sitio{" "}
        <strong>
          no utiliza cookies publicitarias, de seguimiento ni de analítica de terceros
        </strong>
        . Únicamente guarda en el almacenamiento local de su navegador su preferencia de tema visual
        (claro u oscuro), con el fin de mantenerla en futuras visitas.
      </p>
      <p>
        Las tipografías se sirven desde el propio sitio, por lo que no se comparten datos de
        navegación con proveedores externos de fuentes.
      </p>

      <LegalHeading>3. Servicios de terceros</LegalHeading>
      <p>
        Al utilizar los botones de WhatsApp o correo electrónico, usted será dirigido a servicios de
        terceros que pueden emplear sus propias cookies, conforme a sus políticas de privacidad.
      </p>

      <LegalHeading>4. ¿Cómo eliminar esta información?</LegalHeading>
      <p>
        Puede borrar el almacenamiento local y las cookies desde la configuración de privacidad de
        su navegador en cualquier momento. Hacerlo solo restablecerá la preferencia de tema.
      </p>

      <LegalHeading>5. Contacto</LegalHeading>
      <p>
        Para cualquier inquietud sobre esta política, escríbanos a{" "}
        <a href={`mailto:${company.privacyEmail}`}>{company.privacyEmail}</a>.
      </p>
    </LegalPage>
  );
}
