import { contact, mailLink, whatsappLink } from "@/content/site";
import { MailIcon, WhatsAppIcon } from "./Icons";

// Botones flotantes de contacto rápido (encima del asistente).
export function QuickContact() {
  return (
    <div className="fab fixed bottom-24 right-5 z-[55] flex flex-col items-end gap-3 sm:bottom-[5.5rem]">
      {contact.whatsapp && (
        <a
          href={whatsappLink()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Escribir por WhatsApp"
          className="group flex items-center gap-2"
        >
          <span className="pointer-events-none hidden translate-x-2 rounded-full bg-navy px-3 py-1.5 text-xs font-semibold text-white opacity-0 shadow-lg transition group-hover:translate-x-0 group-hover:opacity-100 sm:block">
            WhatsApp
          </span>
          <span className="btn-gold grid size-12 place-items-center rounded-full shadow-xl transition group-hover:scale-110">
            <WhatsAppIcon className="size-6" />
          </span>
        </a>
      )}
      <a
        href={mailLink()}
        aria-label="Escribir por correo electrónico"
        className="group flex items-center gap-2"
      >
        <span className="pointer-events-none hidden translate-x-2 rounded-full bg-navy px-3 py-1.5 text-xs font-semibold text-white opacity-0 shadow-lg transition group-hover:translate-x-0 group-hover:opacity-100 sm:block">
          Correo
        </span>
        <span className="grid size-12 place-items-center rounded-full bg-navy text-brass-soft shadow-xl shadow-black/25 ring-1 ring-brass/50 transition group-hover:scale-110 group-hover:ring-brass">
          <MailIcon className="size-5" />
        </span>
      </a>
    </div>
  );
}
