import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { navLinks, siteConfig, whatsappLink } from "@/config/site";

export function Footer() {
  return (
    <footer className="border-t border-white/10">
      <Container className="grid gap-10 py-16 md:grid-cols-3">
        <div>
          <Link href="#inicio" className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-accent to-accent-strong text-sm font-bold text-slate-950">
              AV
            </span>
            <span className="text-lg font-semibold text-white">
              {siteConfig.name}
            </span>
          </Link>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-400">
            {siteConfig.description}
          </p>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-widest text-slate-200">
            Navegación
          </h3>
          <ul className="mt-4 space-y-2">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-sm text-slate-400 transition-colors hover:text-white"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-widest text-slate-200">
            Contacto
          </h3>
          <ul className="mt-4 space-y-2 text-sm text-slate-400">
            <li>
              <a
                href={`mailto:${siteConfig.email}`}
                className="transition-colors hover:text-white"
              >
                {siteConfig.email}
              </a>
            </li>
            <li className="space-y-1.5">
              {siteConfig.whatsapp.map((contact) => (
                <a
                  key={contact.number}
                  href={whatsappLink(contact.number)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 transition-colors hover:text-white"
                >
                  <Icon name="message" className="h-3.5 w-3.5" />
                  {contact.display}
                </a>
              ))}
            </li>
            <li>{siteConfig.location}</li>
          </ul>
        </div>
      </Container>

      <div className="border-t border-white/10 py-6">
        <Container className="flex flex-col items-center justify-between gap-2 text-xs text-slate-500 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {siteConfig.name}. Todos los
            derechos reservados.
          </p>
          <p>Software · Inteligencia Artificial · Consultoría · Automatización</p>
        </Container>
      </div>
    </footer>
  );
}
