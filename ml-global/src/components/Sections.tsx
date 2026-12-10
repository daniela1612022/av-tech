import Image from "next/image";
import {
  commitments,
  contact,
  engagementModel,
  founders,
  mission,
  pillars,
  serviceGroups,
  site,
  valueProposition,
  values,
  vision,
  whatWeTransform,
  whoWeAre,
} from "@/content/site";
import { SectionHeading } from "./SectionHeading";
import { ContactForm } from "./ContactForm";
import { Logo } from "./Logo";

function Container({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <div className={`mx-auto max-w-6xl px-6 ${className}`}>{children}</div>;
}

export function Hero() {
  return (
    <section id="inicio" className="relative overflow-hidden pt-36 pb-24 md:pt-44 md:pb-32">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 -top-40 size-[36rem] rounded-full bg-brass-soft/25 blur-3xl"
      />
      <Container className="relative grid gap-16 md:grid-cols-[1.25fr_1fr] md:items-end">
        <div className="rise">
          <p className="text-xs font-medium uppercase tracking-[0.24em] text-brass">
            {valueProposition.kicker}
          </p>
          <h1 className="mt-6 font-serif text-[2.6rem] leading-[1.05] text-balance md:text-[4.25rem]">
            {valueProposition.title}
          </h1>
          <p className="mt-8 max-w-xl text-lg leading-relaxed text-ink-soft md:text-xl">
            {valueProposition.body}
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#contacto"
              className="rounded-full bg-navy px-7 py-3.5 font-medium text-paper transition-colors hover:bg-ink"
            >
              Agenda un diagnóstico
            </a>
            <a
              href="#servicios"
              className="rounded-full border border-ink/20 px-7 py-3.5 font-medium transition-colors hover:border-ink"
            >
              Ver servicios
            </a>
          </div>
        </div>

        <ul className="rise space-y-px overflow-hidden rounded-xl bg-ink/10 [animation-delay:150ms]">
          {valueProposition.promises.map((promise, i) => (
            <li key={promise.title} className="flex gap-5 bg-paper p-6">
              <span className="w-6 shrink-0 font-serif text-sm text-brass">0{i + 1}</span>
              <div>
                <p className="font-serif text-xl">{promise.title}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{promise.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

export function About() {
  return (
    <section id="nosotras" className="bg-navy py-24 text-paper md:py-32">
      <Container>
        <div className="grid gap-14 md:grid-cols-2 md:items-center">
          <div>
            <SectionHeading
              light
              kicker="Quiénes somos"
              title="Dos hermanas, 21 años de experiencia"
            />
            <p className="mt-6 text-lg leading-relaxed text-paper/85">{whoWeAre}</p>
          </div>
          <Image
            src="/img/socias.webp"
            alt="Marisol y Luz Ángela Rodríguez, socias fundadoras de ML Global Consultores"
            width={1038}
            height={678}
            className="w-full rounded-xl object-cover"
          />
        </div>

        <div className="mt-20 border-t border-paper/15 pt-14">
          <h3 className="text-xs uppercase tracking-[0.24em] text-brass-soft">
            ¿Qué transformamos?
          </h3>
          <p className="mt-6 max-w-4xl font-serif text-2xl leading-snug text-paper md:text-3xl">
            {whatWeTransform}
          </p>
        </div>

        <div className="mt-16 grid gap-px overflow-hidden rounded-xl bg-paper/10 md:grid-cols-2">
          <article className="bg-navy p-8 md:p-10">
            <h3 className="text-xs uppercase tracking-[0.24em] text-brass-soft">Misión</h3>
            <p className="mt-5 leading-relaxed text-paper/80">{mission}</p>
          </article>
          <article className="bg-navy p-8 md:p-10">
            <h3 className="text-xs uppercase tracking-[0.24em] text-brass-soft">Visión 2029</h3>
            <p className="mt-5 leading-relaxed text-paper/80">{vision}</p>
          </article>
        </div>
      </Container>
    </section>
  );
}

export function Services() {
  return (
    <section id="servicios" className="py-24 md:py-32">
      <Container>
        <SectionHeading
          kicker="Nuestros servicios"
          title="Tres pilares, del libro contable a la operación completa"
          intro="Empezamos donde está el problema: cifras atrasadas, procesos que cuestan plata o deudas que no dejan crecer."
        />
        <div className="mt-16 space-y-6">
          {serviceGroups.map((group) => (
            <article
              key={group.id}
              className="grid gap-8 rounded-xl border border-ink/10 bg-white/50 p-8 md:grid-cols-[1fr_2fr] md:p-10"
            >
              <div>
                <span className="grid size-10 place-items-center rounded-full border border-brass font-serif text-brass">
                  {group.label}
                </span>
                <h3 className="mt-5 font-serif text-2xl">{group.title}</h3>
                <p className="mt-3 text-ink-soft">{group.intro}</p>
              </div>
              <ul className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
                {group.items.map((item) => (
                  <li key={item.name} className="border-t border-ink/10 pt-4">
                    <p className="font-medium">{item.name}</p>
                    <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{item.text}</p>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function Pillars() {
  return (
    <section id="empresas" className="bg-paper-deep py-24 md:py-32">
      <Container>
        <SectionHeading
          kicker="Línea especializada"
          title="Para entidades financieras y operaciones de alto volumen"
          intro="Experiencia en banca, medios de pago y operaciones de alto volumen, organizada según el área que tiene el problema."
        />
        <div className="mt-16 grid gap-6 md:grid-cols-2">
          {pillars.map((pillar) => (
            <article key={pillar.number} className="flex flex-col rounded-xl bg-paper p-8 md:p-10">
              <div className="flex items-baseline justify-between gap-4">
                <span className="font-serif text-4xl text-brass">{pillar.number}</span>
                <span className="rounded-full bg-navy/5 px-3 py-1 text-xs text-ink-soft">
                  {pillar.audience}
                </span>
              </div>
              <h3 className="mt-6 font-serif text-2xl">{pillar.title}</h3>
              <ul className="mt-6 space-y-3">
                {pillar.items.map((item) => (
                  <li
                    key={item}
                    className="flex gap-3 text-[0.95rem] leading-relaxed text-ink-soft"
                  >
                    <span aria-hidden className="mt-2.5 h-px w-4 shrink-0 bg-brass" />
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function Method() {
  return (
    <section id="metodo" className="py-24 md:py-32">
      <Container>
        <SectionHeading
          kicker="Cómo trabajamos"
          title="Así dejas de competir con contadores. Compites con consultoras."
          intro="Un modelo por etapas, con metodología Scrum y entregas por sprints: sabes qué recibes, cuándo y qué impacto tiene."
        />
        <ol className="mt-16 grid gap-px overflow-hidden rounded-xl bg-ink/10 md:grid-cols-3">
          {engagementModel.map((stage) => (
            <li key={stage.step} className="flex flex-col bg-paper p-8 md:p-10">
              <span className="text-xs uppercase tracking-[0.24em] text-brass">
                Etapa {stage.step} · {stage.duration}
              </span>
              <h3 className="mt-5 font-serif text-2xl">{stage.title}</h3>
              <p className="mt-4 leading-relaxed text-ink-soft">{stage.text}</p>
            </li>
          ))}
        </ol>

        <div className="mt-20 grid gap-10 md:grid-cols-3">
          {commitments.map((item) => (
            <div key={item.label} className="border-t-2 border-navy pt-6">
              <p className="font-serif text-5xl">{item.value}</p>
              <p className="mt-3 font-medium">{item.label}</p>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{item.text}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function Values() {
  return (
    <section className="bg-navy py-24 text-paper md:py-28">
      <Container>
        <SectionHeading light kicker="Valores" title="Lo que no negociamos" />
        <dl className="mt-14 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-5">
          {values.map((value) => (
            <div key={value.title}>
              <dt className="font-serif text-xl text-brass-soft">{value.title}</dt>
              <dd className="mt-3 leading-relaxed text-paper/80">{value.text}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}

export function Founders() {
  return (
    <section id="fundadoras" className="py-24 md:py-32">
      <Container>
        <SectionHeading
          kicker="Nuestras fundadoras"
          title="Dos socias, dos especialidades, un mismo estándar"
          intro="La parte técnica contable y fiscal, y la gestión corporativa y financiera, cada una con una directora responsable."
        />
        <div className="mt-16 grid gap-6 md:grid-cols-2">
          {founders.map((founder) => (
            <article
              key={founder.name}
              className="grid overflow-hidden rounded-xl border border-ink/10 bg-white/50 sm:grid-cols-[2fr_3fr]"
            >
              <Image
                src={founder.photo}
                alt={`${founder.name}, ${founder.profession}`}
                width={220}
                height={580}
                className="aspect-[4/5] h-full w-full object-cover object-top sm:aspect-auto"
              />
              <div className="flex flex-col p-7 md:p-8">
                <h3 className="font-serif text-2xl leading-tight">{founder.name}</h3>
                <p className="mt-2 text-sm font-medium text-brass">{founder.profession}</p>
                <p className="mt-1 text-sm text-ink-soft">{founder.role}</p>
                <p className="mt-5 text-[0.95rem] leading-relaxed text-ink-soft">{founder.focus}</p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {founder.areas.map((area) => (
                    <li key={area} className="rounded-full border border-ink/15 px-3 py-1 text-xs">
                      {area}
                    </li>
                  ))}
                </ul>
                <a
                  href={`mailto:${founder.email}`}
                  className="mt-6 text-sm text-ink underline decoration-brass underline-offset-4 hover:decoration-ink"
                >
                  {founder.email}
                </a>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function Contact() {
  return (
    <section id="contacto" className="bg-paper-deep py-24 md:py-32">
      <Container className="grid gap-14 md:grid-cols-2">
        <div>
          <SectionHeading
            kicker="Contacto"
            title="Empieza con un diagnóstico"
            intro="Cuéntanos qué te preocupa: impuestos atrasados, una operación que no rinde o deudas que pesan. Te respondemos con el siguiente paso concreto."
          />
          <dl className="mt-10 space-y-4">
            {contact.directory.map((entry) => (
              <div key={entry.email}>
                <dt className="text-xs uppercase tracking-[0.2em] text-brass">{entry.label}</dt>
                <dd className="mt-1">
                  <a href={`mailto:${entry.email}`} className="hover:underline">
                    {entry.email}
                  </a>
                </dd>
              </div>
            ))}
          </dl>
        </div>
        <ContactForm />
      </Container>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="bg-navy py-14 text-paper/70">
      <Container className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
        <Logo className="h-12 w-auto" />
        <p className="text-sm">
          © {new Date().getFullYear()} {site.legalName} · {site.location}
        </p>
      </Container>
    </footer>
  );
}
