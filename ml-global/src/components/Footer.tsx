import Link from "next/link";
import { company, contact, founders, legalLinks, serviceGroups, site } from "@/content/site";
import { OpenBookingButton } from "./BookingModal";
import { CookiePreferencesButton } from "./CookieBanner";
import { DarkFx } from "./DarkFx";
import {
  ArrowIcon,
  ArrowUpIcon,
  CookieIcon,
  LedgerIcon,
  MailIcon,
  ShieldIcon,
  WhatsAppIcon,
} from "./Icons";

const legalIcons = { shield: ShieldIcon, ledger: LedgerIcon, cookie: CookieIcon };
import { Logo } from "./Logo";

const firmLinks = [
  { label: "La firma", href: "/#nosotras" },
  { label: "Metodología", href: "/#metodo" },
  { label: "Línea especializada", href: "/#empresas" },
  { label: "Preguntas frecuentes", href: "/#faq" },
  { label: "Contacto", href: "/#contacto" },
];

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="on-dark relative isolate overflow-hidden bg-navy text-white/70">
      <DarkFx beam={false} particles={8} />

      {/* Franja de llamado a la acción */}
      <div className="relative border-b border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-5 py-12 sm:px-6 md:flex-row md:items-center">
          <div>
            <p className="text-2xl font-bold text-white md:text-3xl">
              ¿Listo para transformar su organización?
            </p>
            <p className="mt-2 text-white/60">
              Agende una asesoría inicial con nuestro equipo directivo.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <OpenBookingButton className="btn btn-gold px-6 py-3.5">
              Agendar asesoría <ArrowIcon className="btn-arrow size-4" />
            </OpenBookingButton>
            {contact.whatsapp && (
              <a
                href={`https://wa.me/${contact.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-gold-outline px-6 py-3.5"
              >
                <WhatsAppIcon className="size-5" /> WhatsApp
              </a>
            )}
          </div>
        </div>
      </div>

      <div className="relative mx-auto grid max-w-7xl gap-12 px-5 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div>
          <Logo className="h-14 w-auto" />
          <p className="mt-5 max-w-sm text-sm leading-relaxed">
            Firma boutique de consultoría contable, fiscal, financiera y operativa. {site.tagline}.
          </p>
          {contact.linkedin && (
            <a
              href={contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-brass-soft hover:text-white"
            >
              LinkedIn <ArrowIcon className="size-4" />
            </a>
          )}
        </div>

        <nav aria-label="Servicios">
          <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-brass-soft">
            Servicios
          </h2>
          <ul className="mt-5 space-y-3 text-sm">
            {serviceGroups.map((g) => (
              <li key={g.id}>
                <Link href="/#servicios" className="transition hover:text-white">
                  {g.title}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/#empresas" className="transition hover:text-white">
                Entidades financieras
              </Link>
            </li>
          </ul>
        </nav>

        <nav aria-label="La firma">
          <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-brass-soft">
            La firma
          </h2>
          <ul className="mt-5 space-y-3 text-sm">
            {firmLinks.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="transition hover:text-white">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-brass-soft">
            Contacto
          </h2>
          <ul className="mt-5 space-y-3 text-sm">
            <li>
              <a
                href={`mailto:${contact.email}`}
                className="flex items-center gap-2 transition hover:text-white"
              >
                <MailIcon className="size-4 shrink-0 text-brass-soft" />
                <span className="break-all">{contact.email}</span>
              </a>
            </li>
            {founders.map((f) => (
              <li key={f.email}>
                <a
                  href={`mailto:${f.email}`}
                  className="flex items-center gap-2 transition hover:text-white"
                >
                  <MailIcon className="size-4 shrink-0 text-brass-soft" />
                  <span className="break-all">{f.email}</span>
                </a>
              </li>
            ))}
            {contact.whatsappDisplay && (
              <li className="flex items-center gap-2">
                <WhatsAppIcon className="size-4 text-brass-soft" /> {contact.whatsappDisplay}
              </li>
            )}
            {company.address && <li>{company.address}</li>}
            <li>{company.city}</li>
            <li className="text-xs text-white/55">{company.coverage}</li>
          </ul>
        </div>
      </div>

      <div className="relative border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-5 pb-28 pt-6 text-xs sm:px-6 md:flex-row md:items-center md:justify-between md:pb-6">
          <p>
            © {year} {company.legalName}
            {company.nit && ` · NIT ${company.nit}`} · Todos los derechos reservados.
          </p>
          <ul className="flex flex-wrap gap-2">
            {legalLinks.map((l) => {
              const Icon = legalIcons[l.icon];
              return (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="group inline-flex items-center gap-2 rounded-full bg-white/[0.04] px-3.5 py-1.5 ring-1 ring-white/10 transition hover:bg-white/10 hover:text-white hover:ring-brass-soft/50"
                  >
                    <Icon className="size-3.5 text-brass-soft transition group-hover:scale-110" />
                    {l.short}
                  </Link>
                </li>
              );
            })}
            <li>
              <CookiePreferencesButton className="inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 ring-1 ring-white/10 transition hover:text-white hover:ring-brass-soft/50" />
            </li>
          </ul>
          <a
            href="#inicio"
            className="inline-flex items-center gap-2 self-start rounded-full px-3 py-1.5 ring-1 ring-white/20 transition hover:text-white hover:ring-brass-soft md:self-auto"
          >
            <ArrowUpIcon className="size-4" /> Volver arriba
          </a>
        </div>
      </div>
    </footer>
  );
}
