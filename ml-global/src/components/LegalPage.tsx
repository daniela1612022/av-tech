import { company, legalLinks } from "@/content/site";

export function LegalPage({
  title,
  intro,
  children,
}: {
  title: string;
  intro: string;
  children: React.ReactNode;
}) {
  return (
    <>
      <section className="on-dark bg-navy pb-16 pt-36 md:pb-20 md:pt-44">
        <div className="mx-auto max-w-4xl px-5 sm:px-6">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brass-soft">
            Información legal
          </p>
          <h1 className="mt-4 text-3xl font-bold leading-tight text-white sm:text-5xl">{title}</h1>
          <p className="mt-5 max-w-2xl text-white/75">{intro}</p>
          <p className="mt-6 text-sm text-white/55">
            Última actualización: {company.policiesUpdated}
          </p>
        </div>
      </section>
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 sm:px-6 md:py-20 lg:grid-cols-[1fr_16rem]">
        <article className="legal max-w-3xl">{children}</article>
        <aside className="lg:sticky lg:top-28 lg:self-start">
          <nav
            aria-label="Documentos legales"
            className="rounded-3xl bg-surface p-6 ring-1 ring-fg/10"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
              Documentos
            </p>
            <ul className="mt-4 space-y-3 text-sm">
              {legalLinks.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="text-fg-muted transition hover:text-fg">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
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
        <strong>País:</strong> {company.city}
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
