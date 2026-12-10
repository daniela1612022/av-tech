import Image from "next/image";
import {
  commitments,
  contact,
  engagementModel,
  faqs,
  founders,
  mission,
  pillars,
  serviceGroups,
  site,
  stats,
  valueProposition,
  values,
  vision,
  whatWeTransform,
  whoWeAre,
} from "@/content/site";
import { ContactForm } from "./ContactForm";
import { ArrowIcon, CheckIcon, GearIcon, LedgerIcon, PlusIcon, ShieldIcon } from "./Icons";
import { Logo } from "./Logo";
import { OpenAssistantButton } from "./OpenAssistantButton";

function Container({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <div className={`mx-auto max-w-7xl px-6 ${className}`}>{children}</div>;
}

function Kicker({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <p
      className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] ${
        light
          ? "bg-white/10 text-brass-soft ring-1 ring-white/15"
          : "bg-brass/10 text-brass ring-1 ring-brass/20"
      }`}
    >
      <span className={`size-1.5 rounded-full ${light ? "bg-brass-soft" : "bg-brass"}`} />
      {children}
    </p>
  );
}

function Heading({
  kicker,
  title,
  intro,
  light = false,
  center = false,
}: {
  kicker: string;
  title: React.ReactNode;
  intro?: string;
  light?: boolean;
  center?: boolean;
}) {
  return (
    <div data-reveal className={`max-w-3xl ${center ? "mx-auto text-center" : ""}`}>
      <Kicker light={light}>{kicker}</Kicker>
      <h2
        className={`mt-5 text-3xl font-bold leading-[1.1] tracking-tight text-balance md:text-5xl ${
          light ? "text-white" : "text-ink"
        }`}
      >
        {title}
      </h2>
      {intro && (
        <p className={`mt-5 text-lg leading-relaxed ${light ? "text-white/70" : "text-ink-soft"}`}>
          {intro}
        </p>
      )}
    </div>
  );
}

function Accent({ children }: { children: React.ReactNode }) {
  return <em className="text-gold font-serif font-medium italic">{children}</em>;
}

export function Hero() {
  return (
    <section
      id="inicio"
      className="relative isolate flex min-h-[100svh] items-end overflow-hidden bg-navy"
    >
      <Image
        src="/img/ai/hero.webp"
        alt=""
        fill
        priority
        sizes="100vw"
        className="-z-20 object-cover object-[70%_center]"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy via-navy/85 to-navy/20" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-navy via-transparent to-transparent" />

      <Container className="w-full pb-16 pt-36 md:pb-24">
        <div className="max-w-3xl">
          <div className="rise">
            <Kicker light>Firma boutique de consultoría · Colombia</Kicker>
          </div>
          <h1 className="rise mt-7 text-5xl font-bold leading-[1.02] tracking-tight text-white [animation-delay:100ms] md:text-7xl">
            Con nuestro talento, <Accent>transformamos</Accent> empresas.
          </h1>
          <p className="rise mt-7 max-w-2xl text-lg leading-relaxed text-white/75 [animation-delay:200ms] md:text-xl">
            {valueProposition.body}
          </p>
          <div className="rise mt-10 flex flex-wrap gap-4 [animation-delay:300ms]">
            <a
              href="#contacto"
              className="group inline-flex items-center gap-2 rounded-full bg-brass px-7 py-4 font-semibold text-navy shadow-lg shadow-brass/20 transition hover:bg-brass-soft"
            >
              Agenda tu Diagnóstico Flash
              <ArrowIcon className="size-5 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#servicios"
              className="inline-flex items-center gap-2 rounded-full px-7 py-4 font-semibold text-white ring-1 ring-white/30 backdrop-blur transition hover:bg-white/10"
            >
              Ver servicios
            </a>
          </div>
        </div>

        <ul className="rise mt-16 grid gap-3 [animation-delay:450ms] md:grid-cols-3">
          {valueProposition.promises.map((promise) => (
            <li
              key={promise.title}
              className="flex gap-4 rounded-2xl bg-white/[0.07] p-5 ring-1 ring-white/10 backdrop-blur-md"
            >
              <span className="grid size-9 shrink-0 place-items-center rounded-full bg-brass/20 text-brass-soft">
                <CheckIcon className="size-4" />
              </span>
              <div>
                <p className="font-semibold text-white">{promise.title}</p>
                <p className="mt-1 text-sm leading-relaxed text-white/60">{promise.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

export function Stats() {
  return (
    <section className="border-y border-white/10 bg-navy-light py-12">
      <Container>
        <dl className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {stats.map((stat, i) => (
            <div key={stat.label} data-reveal style={{ transitionDelay: `${i * 80}ms` }}>
              <dt className="sr-only">{stat.label}</dt>
              <dd>
                <span className="text-gold text-4xl font-bold md:text-5xl">{stat.value}</span>
                {stat.suffix && (
                  <span className="ml-2 text-sm font-semibold text-white/80">{stat.suffix}</span>
                )}
                <p className="mt-2 text-sm leading-snug text-white/55">{stat.label}</p>
              </dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}

const serviceVisuals = [
  { image: "/img/ai/servicio-contable.webp", Icon: LedgerIcon },
  { image: "/img/ai/servicio-operativo.webp", Icon: GearIcon },
  { image: "/img/ai/servicio-blindaje.webp", Icon: ShieldIcon },
];

export function Services() {
  return (
    <section id="servicios" className="py-24 md:py-32">
      <Container>
        <Heading
          center
          kicker="Nuestros servicios"
          title={
            <>
              Tres pilares para <Accent>ordenar, mejorar y proteger</Accent> tu empresa
            </>
          }
          intro="Empezamos donde está el problema: cifras atrasadas, procesos que cuestan plata o riesgos y deudas que no dejan crecer."
        />

        <div className="mt-16 grid gap-6 lg:grid-cols-3">
          {serviceGroups.map((group, i) => {
            const { image, Icon } = serviceVisuals[i];
            return (
              <article
                key={group.id}
                data-reveal
                style={{ transitionDelay: `${i * 100}ms` }}
                className="group flex flex-col overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-black/5 transition duration-300 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-navy/10"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={image}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 33vw, 100vw"
                    className="object-cover transition duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-navy/10 to-transparent" />
                  <span className="absolute bottom-5 left-6 grid size-12 place-items-center rounded-2xl bg-white/15 text-brass-soft ring-1 ring-white/25 backdrop-blur-md">
                    <Icon />
                  </span>
                  <span className="absolute right-6 top-5 rounded-full bg-navy/60 px-3 py-1 text-xs font-semibold text-white backdrop-blur">
                    Pilar {group.label}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-7">
                  <h3 className="text-2xl font-bold tracking-tight">{group.title}</h3>
                  <p className="mt-2 text-ink-soft">{group.intro}</p>
                  <ul className="mt-6 space-y-4">
                    {group.items.map((item) => (
                      <li key={item.name} className="flex gap-3">
                        <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-brass/15 text-brass">
                          <CheckIcon className="size-3.5" />
                        </span>
                        <div>
                          <p className="font-semibold leading-snug">{item.name}</p>
                          <p className="mt-1 text-sm leading-relaxed text-ink-soft">{item.text}</p>
                        </div>
                      </li>
                    ))}
                  </ul>
                  <a
                    href="#contacto"
                    className="mt-auto inline-flex items-center gap-2 pt-8 text-sm font-semibold text-navy"
                  >
                    Quiero este servicio
                    <ArrowIcon className="size-4 transition-transform group-hover:translate-x-1" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

const transformRows = [
  { problem: "Contabilidad sin control", solution: "Reingeniería contable" },
  { problem: "Procesos manuales y lentos", solution: "Digitalización de procesos" },
  { problem: "Equipos sin rumbo", solution: "Gestión efectiva de colaboradores" },
];

export function Transform() {
  return (
    <section className="bg-paper-deep py-24 md:py-32">
      <Container className="grid gap-14 lg:grid-cols-2 lg:items-center">
        <div>
          <Heading
            kicker="¿Qué transformamos?"
            title={
              <>
                Empresas que crecieron rápido, pero <Accent>sin estructura</Accent>
              </>
            }
          />
          <p data-reveal className="mt-6 text-lg leading-relaxed text-ink-soft">
            {whatWeTransform}
          </p>
        </div>
        <ul className="space-y-4">
          {transformRows.map((row, i) => (
            <li
              key={row.problem}
              data-reveal
              style={{ transitionDelay: `${i * 120}ms` }}
              className="grid grid-cols-[1fr_auto_1fr] items-center gap-4 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-black/5"
            >
              <span className="text-sm text-ink-soft line-through decoration-brass/60">
                {row.problem}
              </span>
              <span className="grid size-9 place-items-center rounded-full bg-navy text-brass-soft">
                <ArrowIcon className="size-4" />
              </span>
              <span className="font-semibold">{row.solution}</span>
            </li>
          ))}
          <li data-reveal className="pt-2 text-sm text-ink-soft">
            Resultado: eficiencia, cumplimiento y mejora continua.
          </li>
        </ul>
      </Container>
    </section>
  );
}

export function Method() {
  return (
    <section id="metodo" className="py-24 md:py-32">
      <Container>
        <Heading
          center
          kicker="Cómo trabajamos"
          title={
            <>
              Dejas de competir con contadores. <Accent>Compites con consultoras.</Accent>
            </>
          }
          intro="Un modelo por etapas con metodología Scrum: sabes qué recibes, cuándo y qué impacto tiene."
        />
        <ol className="relative mt-16 grid gap-6 md:grid-cols-3">
          <span
            aria-hidden
            className="absolute left-[16%] right-[16%] top-10 hidden h-px bg-gradient-to-r from-transparent via-brass/50 to-transparent md:block"
          />
          {engagementModel.map((stage, i) => (
            <li
              key={stage.step}
              data-reveal
              style={{ transitionDelay: `${i * 120}ms` }}
              className="relative rounded-3xl bg-white p-8 text-center shadow-sm ring-1 ring-black/5"
            >
              <span className="mx-auto grid size-20 place-items-center rounded-full bg-navy text-3xl font-bold text-brass-soft ring-8 ring-paper">
                {stage.step}
              </span>
              <p className="mt-6 text-xs font-semibold uppercase tracking-[0.18em] text-brass">
                {stage.duration}
              </p>
              <h3 className="mt-2 text-xl font-bold">{stage.title}</h3>
              <p className="mt-3 leading-relaxed text-ink-soft">{stage.text}</p>
            </li>
          ))}
        </ol>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {commitments.map((item) => (
            <div
              key={item.label}
              data-reveal
              className="flex items-center gap-4 rounded-2xl bg-paper-deep p-5"
            >
              <span className="text-3xl font-bold text-navy">{item.value}</span>
              <span className="text-sm leading-snug text-ink-soft">{item.label}</span>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function Specialized() {
  return (
    <section id="empresas" className="relative isolate overflow-hidden bg-navy py-24 md:py-32">
      <Image
        src="/img/ai/especializada.webp"
        alt=""
        fill
        sizes="100vw"
        className="-z-20 object-cover opacity-25"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-navy via-navy/80 to-navy" />
      <Container>
        <Heading
          light
          kicker="Línea especializada"
          title={
            <>
              Para entidades financieras y <Accent>operaciones de alto volumen</Accent>
            </>
          }
          intro="Experiencia en banca, medios de pago y operaciones masivas, organizada según el área que tiene el problema."
        />
        <div className="mt-14 grid gap-5 md:grid-cols-2">
          {pillars.map((pillar, i) => (
            <details
              key={pillar.number}
              data-reveal
              style={{ transitionDelay: `${i * 80}ms` }}
              className="group rounded-3xl bg-white/[0.06] ring-1 ring-white/10 backdrop-blur-md transition open:bg-white/[0.1]"
            >
              <summary className="flex cursor-pointer items-start gap-5 p-7">
                <span className="text-gold text-3xl font-bold">{pillar.number}</span>
                <span className="flex-1">
                  <span className="block text-xl font-bold text-white">{pillar.title}</span>
                  <span className="mt-1 block text-sm text-white/55">Para {pillar.audience}</span>
                </span>
                <span className="grid size-9 shrink-0 place-items-center rounded-full bg-white/10 text-white transition group-open:rotate-45">
                  <PlusIcon className="size-4" />
                </span>
              </summary>
              <ul className="space-y-3 px-7 pb-7 pl-[4.75rem]">
                {pillar.items.map((item) => (
                  <li key={item} className="flex gap-3 text-sm leading-relaxed text-white/75">
                    <CheckIcon className="mt-0.5 size-4 shrink-0 text-brass-soft" />
                    {item}
                  </li>
                ))}
              </ul>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function About() {
  return (
    <section id="nosotras" className="py-24 md:py-32">
      <Container>
        <div className="grid gap-14 lg:grid-cols-[1.1fr_1fr] lg:items-center">
          <div data-reveal className="relative">
            <Image
              src="/img/socias.webp"
              alt="Marisol y Luz Ángela Rodríguez, socias fundadoras de ML Global Consultores"
              width={1038}
              height={678}
              className="w-full rounded-3xl object-cover shadow-2xl shadow-navy/15"
            />
            <div className="absolute -bottom-6 right-6 rounded-2xl bg-navy px-6 py-4 text-white shadow-xl">
              <p className="text-gold text-3xl font-bold">21 años</p>
              <p className="text-sm text-white/70">en banca y sector real</p>
            </div>
          </div>
          <div>
            <Heading
              kicker="Quiénes somos"
              title={
                <>
                  Dos hermanas, <Accent>un mismo estándar</Accent>
                </>
              }
            />
            <p data-reveal className="mt-6 text-lg leading-relaxed text-ink-soft">
              {whoWeAre}
            </p>
            <ul data-reveal className="mt-8 flex flex-wrap gap-2">
              {values.map((value) => (
                <li
                  key={value.title}
                  title={value.text}
                  className="rounded-full bg-white px-4 py-2 text-sm font-medium shadow-sm ring-1 ring-black/5"
                >
                  {value.title}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-24 grid gap-6 md:grid-cols-2">
          {founders.map((founder, i) => (
            <article
              key={founder.name}
              data-reveal
              style={{ transitionDelay: `${i * 100}ms` }}
              className="grid overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-black/5 sm:grid-cols-[2fr_3fr]"
            >
              <div className="relative min-h-80">
                <Image
                  src={founder.photo}
                  alt={`${founder.name}, ${founder.profession}`}
                  fill
                  sizes="(min-width: 768px) 20vw, 100vw"
                  className="object-cover object-top"
                />
              </div>
              <div className="flex flex-col p-7 md:p-8">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brass">
                  {founder.profession}
                </p>
                <h3 className="mt-2 text-2xl font-bold leading-tight">{founder.name}</h3>
                <p className="mt-1 text-sm text-ink-soft">{founder.role}</p>
                <p className="mt-5 text-[0.95rem] leading-relaxed text-ink-soft">{founder.focus}</p>
                <a
                  href={`mailto:${founder.email}`}
                  className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-semibold text-navy hover:text-brass"
                >
                  {founder.email}
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {[
            { title: "Misión", text: mission },
            { title: "Visión 2029", text: vision },
          ].map((item) => (
            <article
              key={item.title}
              data-reveal
              className="rounded-3xl bg-navy p-8 text-white md:p-10"
            >
              <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-brass-soft">
                {item.title}
              </h3>
              <p className="mt-4 leading-relaxed text-white/80">{item.text}</p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function Faq() {
  return (
    <section id="faq" className="bg-paper-deep py-24 md:py-32">
      <Container className="grid gap-14 lg:grid-cols-[1fr_1.4fr]">
        <div>
          <Heading
            kicker="Preguntas frecuentes"
            title={
              <>
                Resolvemos tus dudas <Accent>antes de empezar</Accent>
              </>
            }
            intro="Si no encuentras lo que buscas, pregúntale a nuestro asistente o escríbenos directamente."
          />
          <OpenAssistantButton className="mt-8 inline-flex items-center gap-2 rounded-full bg-navy px-6 py-3.5 font-semibold text-white transition hover:bg-navy-light">
            Hablar con el asistente
            <ArrowIcon className="size-4" />
          </OpenAssistantButton>
        </div>
        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <details
              key={faq.question}
              data-reveal
              style={{ transitionDelay: `${i * 50}ms` }}
              className="group rounded-2xl bg-white shadow-sm ring-1 ring-black/5 open:shadow-md"
            >
              <summary className="flex cursor-pointer items-center justify-between gap-4 p-6 font-semibold">
                {faq.question}
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-paper text-navy transition group-open:rotate-45 group-open:bg-brass group-open:text-navy">
                  <PlusIcon className="size-4" />
                </span>
              </summary>
              <p className="-mt-1 px-6 pb-6 leading-relaxed text-ink-soft">{faq.answer}</p>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function FinalCta() {
  return (
    <section className="px-6 py-16">
      <div
        data-reveal
        className="relative isolate mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-navy px-8 py-16 text-center md:px-16 md:py-20"
      >
        <Image
          src="/img/ai/hero.webp"
          alt=""
          fill
          sizes="100vw"
          className="-z-20 object-cover opacity-30"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-navy via-navy/90 to-navy/60" />
        <h2 className="mx-auto max-w-3xl text-3xl font-bold leading-tight text-white md:text-5xl">
          En 2 semanas sabrás <Accent>cuánto estás perdiendo</Accent> y cómo recuperarlo.
        </h2>
        <a
          href="#contacto"
          className="group mt-10 inline-flex items-center gap-2 rounded-full bg-brass px-8 py-4 font-semibold text-navy transition hover:bg-brass-soft"
        >
          Quiero mi Diagnóstico Flash
          <ArrowIcon className="size-5 transition-transform group-hover:translate-x-1" />
        </a>
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <section id="contacto" className="py-24 md:py-32">
      <Container className="grid gap-14 lg:grid-cols-2">
        <div>
          <Heading
            kicker="Contacto"
            title={
              <>
                Empieza con un <Accent>diagnóstico</Accent>
              </>
            }
            intro="Cuéntanos qué te preocupa: impuestos atrasados, una operación que no rinde o deudas que pesan. Te respondemos con el siguiente paso concreto."
          />
          <dl data-reveal className="mt-10 grid gap-4 sm:grid-cols-2">
            {[
              ...founders.map((f) => ({
                label: f.name.split(" ").slice(0, 2).join(" "),
                email: f.email,
              })),
              ...contact.directory,
            ].map((entry) => (
              <div
                key={entry.email}
                className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-black/5"
              >
                <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-brass">
                  {entry.label}
                </dt>
                <dd className="mt-1 truncate text-sm">
                  <a href={`mailto:${entry.email}`} className="hover:underline">
                    {entry.email}
                  </a>
                </dd>
              </div>
            ))}
          </dl>
        </div>
        <div data-reveal>
          <ContactForm />
        </div>
      </Container>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="bg-navy pb-28 pt-14 text-white/60 md:pb-14">
      <Container className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
        <Logo className="h-14 w-auto" />
        <p className="text-sm">
          © {new Date().getFullYear()} {site.legalName} · {site.location}
        </p>
      </Container>
    </footer>
  );
}
