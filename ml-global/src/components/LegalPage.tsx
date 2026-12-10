import { Children, isValidElement } from "react";
import Link from "next/link";
import { company, contact, legalLinks, whatsappLink } from "@/content/site";
import { ArrowIcon, CookieIcon, LedgerIcon, MailIcon, ShieldIcon, WhatsAppIcon } from "./Icons";
import { LegalToc, type TocItem } from "./LegalToc";

const docIcons = { shield: ShieldIcon, ledger: LedgerIcon, cookie: CookieIcon };

function textOf(node: React.ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(textOf).join("");
  if (isValidElement<{ children?: React.ReactNode }>(node)) return textOf(node.props.children);
  return "";
}

function slugify(text: string) {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

/** Encabezado numerado de una sección legal ("1. Título"). */
export function LegalHeading({ children }: { children: React.ReactNode }) {
  const text = textOf(children);
  const match = text.match(/^(\d+)\.\s*(.*)$/);
  return (
    <h2 id={slugify(text)}>
      {match ? (
        <>
          <span className="legal-num">{match[1].padStart(2, "0")}</span>
          <span>{match[2]}</span>
        </>
      ) : (
        children
      )}
    </h2>
  );
}

export function LegalPage({
  title,
  intro,
  current,
  children,
}: {
  title: string;
  intro: string;
  current: string;
  children: React.ReactNode;
}) {
  const toc: TocItem[] = Children.toArray(children)
    .filter((child) => isValidElement(child) && child.type === LegalHeading)
    .map((child) => {
      const text = textOf((child as React.ReactElement<{ children: React.ReactNode }>).props.children);
      return { id: slugify(text), label: text.replace(/^\d+\.\s*/, "") };
    });
  const minutes = Math.max(2, Math.round(textOf(children).split(/\s+/).length / 200));
  const doc = legalLinks.find((l) => l.href === current) ?? legalLinks[0];
  const DocIcon = docIcons[doc.icon];

  return (
    <>
      <section className="on-dark relative isolate overflow-hidden bg-navy pb-28 pt-32 md:pb-36 md:pt-40">
        <div
          aria-hidden
          className="absolute inset-0 -z-10 opacity-[0.06] [background-image:linear-gradient(to_right,#fff_1px,transparent_1px),linear-gradient(to_bottom,#fff_1px,transparent_1px)] [background-size:72px_72px] [mask-image:radial-gradient(ellipse_at_top,black_25%,transparent_70%)]"
        />
        <div aria-hidden className="float-slow absolute -right-32 -top-40 -z-10 size-[30rem] rounded-full bg-brass/20 blur-3xl" />
        <div className="mx-auto max-w-6xl px-5 sm:px-6">
          <nav aria-label="Ruta" className="flex items-center gap-2 text-xs text-white/55">
            <Link href="/" className="transition hover:text-white">
              Inicio
            </Link>
            <span aria-hidden>/</span>
            <span>Información legal</span>
            <span aria-hidden>/</span>
            <span className="text-brass-soft">{doc.short}</span>
          </nav>
          <div className="mt-8 flex flex-col gap-6 md:flex-row md:items-start">
            <span className="glow-border relative grid size-16 shrink-0 place-items-center rounded-2xl bg-white/5 text-brass-soft ring-1 ring-white/10">
              <DocIcon className="size-8" />
            </span>
            <div className="max-w-3xl">
              <h1 className="text-3xl font-bold leading-tight tracking-tight text-white text-balance sm:text-5xl">
                {title}
              </h1>
              <p className="mt-5 text-base leading-relaxed text-white/75 sm:text-lg">{intro}</p>
              <ul className="mt-7 flex flex-wrap gap-2 text-xs font-medium text-white/80">
                <li className="rounded-full bg-white/5 px-3 py-1.5 ring-1 ring-white/15">
                  Actualizada: {company.policiesUpdated}
                </li>
                <li className="rounded-full bg-white/5 px-3 py-1.5 ring-1 ring-white/15">
                  Lectura: {minutes} min
                </li>
                <li className="rounded-full bg-white/5 px-3 py-1.5 ring-1 ring-white/15">
                  Normativa colombiana
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <div className="relative z-10 mx-auto -mt-16 max-w-6xl px-5 sm:px-6">
        <nav aria-label="Documentos legales" className="grid gap-3 md:grid-cols-3">
          {legalLinks.map((l) => {
            const Icon = docIcons[l.icon];
            const on = l.href === current;
            return (
              <Link
                key={l.href}
                href={l.href}
                aria-current={on ? "page" : undefined}
                className={`group flex items-start gap-4 rounded-2xl p-5 shadow-xl shadow-navy/10 ring-1 transition duration-300 hover:-translate-y-1 ${
                  on
                    ? "bg-surface ring-accent/60"
                    : "bg-surface/95 ring-fg/10 hover:ring-accent/40"
                }`}
              >
                <span
                  className={`grid size-11 shrink-0 place-items-center rounded-xl transition ${
                    on
                      ? "bg-navy text-brass-soft dark:bg-brass dark:text-navy"
                      : "bg-page-alt text-accent group-hover:bg-navy group-hover:text-brass-soft dark:group-hover:bg-brass dark:group-hover:text-navy"
                  }`}
                >
                  <Icon className="size-5" />
                </span>
                <span className="min-w-0">
                  <span className="flex items-center gap-2 font-semibold text-fg">
                    {l.short}
                    {on && (
                      <span className="rounded-full bg-accent/15 px-2 py-0.5 text-[0.65rem] font-semibold uppercase tracking-wider text-accent">
                        Leyendo
                      </span>
                    )}
                  </span>
                  <span className="mt-1 block text-sm leading-snug text-fg-muted">{l.description}</span>
                </span>
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:px-6 md:py-20 lg:grid-cols-[1fr_17rem] lg:gap-14">
        <article className="legal min-w-0 rounded-3xl bg-surface p-6 ring-1 ring-fg/10 sm:p-10 md:p-12">
          {children}
        </article>
        <aside className="space-y-5 lg:sticky lg:top-28 lg:self-start">
          {toc.length > 1 && (
            <div className="hidden rounded-3xl bg-surface p-6 ring-1 ring-fg/10 lg:block">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
                En este documento
              </p>
              <LegalToc items={toc} />
            </div>
          )}
          <div className="on-dark relative overflow-hidden rounded-3xl bg-navy p-6 text-white ring-1 ring-white/10">
            <div aria-hidden className="absolute -right-10 -top-10 size-32 rounded-full bg-brass/25 blur-2xl" />
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brass-soft">
              ¿Tiene alguna consulta?
            </p>
            <p className="mt-3 text-sm leading-relaxed text-white/75">
              Nuestro equipo responde consultas sobre esta política en máximo 10 días hábiles.
            </p>
            <div className="mt-5 grid gap-2">
              <a
                href={`mailto:${company.privacyEmail}?subject=${encodeURIComponent(`Consulta: ${doc.label}`)}`}
                className="btn btn-gold justify-center px-4 py-2.5 text-sm"
              >
                <MailIcon className="size-4" /> Escribir por correo
              </a>
              {contact.whatsapp && (
                <a
                  href={whatsappLink(`Hola, tengo una consulta sobre la ${doc.label.toLowerCase()}.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-glass justify-center px-4 py-2.5 text-sm"
                >
                  <WhatsAppIcon className="size-4" /> WhatsApp
                </a>
              )}
            </div>
          </div>
          <Link
            href="/"
            className="flex items-center justify-center gap-2 text-sm font-semibold text-accent hover:underline"
          >
            Volver al inicio <ArrowIcon className="size-4" />
          </Link>
        </aside>
      </div>
    </>
  );
}

export function ResponsibleParty() {
  return (
    <ul>
      <li>
        <strong>Razón social:</strong> {company.legalName}
      </li>
      {company.nit && (
        <li>
          <strong>NIT:</strong> {company.nit}
        </li>
      )}
      {company.address && (
        <li>
          <strong>Domicilio:</strong> {company.address}
        </li>
      )}
      <li>
        <strong>Ciudad:</strong> {company.city}
      </li>
      <li>
        <strong>Correo electrónico:</strong>{" "}
        <a href={`mailto:${company.privacyEmail}`}>{company.privacyEmail}</a>
      </li>
      {company.phone && (
        <li>
          <strong>Teléfono:</strong> {company.phone}
        </li>
      )}
    </ul>
  );
}
