import Image from "next/image";
import {
  audiences,
  commitments,
  contact,
  engagementModel,
  faqs,
  founders,
  mailLink,
  marqueeItems,
  mission,
  pillars,
  serviceGroups,
  stats,
  valueProposition,
  values,
  vision,
  whatWeTransform,
  whatsappLink,
  whoWeAre,
} from "@/content/site";
import { OpenBookingButton } from "./BookingModal";
import { DarkFx } from "./DarkFx";
import { HeroVisual } from "./HeroVisual";
import { LightFx } from "./LightFx";
import { ContactForm } from "./ContactForm";
import { CountUp } from "./CountUp";
import {
  ArrowIcon,
  BankIcon,
  BoltIcon,
  BuildingIcon,
  CheckIcon,
  EyeIcon,
  GearIcon,
  LedgerIcon,
  LockIcon,
  MailIcon,
  PlusIcon,
  RocketIcon,
  ShieldIcon,
  SparkIcon,
  UserIcon,
  WhatsAppIcon,
} from "./Icons";
import { OpenAssistantButton } from "./OpenAssistantButton";

function Container({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <div className={`mx-auto max-w-7xl px-5 sm:px-6 ${className}`}>{children}</div>;
}

function Kicker({ children }: { children: React.ReactNode }) {
  return (
    <p className="inline-flex items-center gap-2 rounded-full bg-accent/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-accent ring-1 ring-accent/25">
      <span className="size-1.5 animate-pulse rounded-full bg-accent" />
      {children}
    </p>
  );
}

function Heading({
  kicker,
  title,
  intro,
  center = false,
  light = false,
}: {
  kicker: string;
  title: React.ReactNode;
  intro?: string;
  center?: boolean;
  light?: boolean;
}) {
  return (
    <div data-reveal className={`max-w-3xl ${center ? "mx-auto text-center" : ""}`}>
      <Kicker>{kicker}</Kicker>
      <h2
        className={`mt-5 text-3xl font-bold leading-[1.12] tracking-tight text-balance sm:text-4xl md:text-5xl ${
          light ? "text-white" : "text-fg"
        }`}
      >
        {title}
      </h2>
      {intro && (
        <p
          className={`mt-5 hidden text-base leading-relaxed sm:block sm:text-lg ${light ? "text-white/75" : "text-fg-muted"}`}
        >
          {intro}
        </p>
      )}
    </div>
  );
}

function Accent({ children }: { children: React.ReactNode }) {
  return <em className="text-gold font-serif font-medium italic">{children}</em>;
}

const card = "rounded-3xl bg-surface shadow-sm ring-1 ring-fg/10";

/* ------------------------------------------------------------------ */

export function Hero() {
  return (
    <section
      id="inicio"
      className="on-dark relative isolate flex min-h-[100svh] items-center overflow-hidden bg-navy"
    >
      <div className="absolute inset-0 -z-20 overflow-hidden">
        <Image
          src="/img/ai/hero.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className="kenburns object-cover object-[70%_center]"
        />
      </div>
      {/* Capas para que el texto siempre tenga contraste sobre la foto. */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy via-navy/90 to-navy/60" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-navy via-navy/40 to-navy/50" />
      <DarkFx />

      <Container className="grid w-full items-center gap-7 pb-14 pt-24 sm:gap-14 sm:pb-20 sm:pt-32 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 lg:pb-24">
        <div className="max-w-2xl">
          <p className="rise inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-brass-soft ring-1 ring-white/15 backdrop-blur sm:px-3.5 sm:text-xs sm:tracking-[0.16em]">
            <span className="size-1.5 animate-pulse rounded-full bg-brass-soft" />
            Consultoría contable y financiera
          </p>
          <h1 className="rise mt-5 text-[2.35rem] font-bold leading-[1.05] tracking-tight text-white [animation-delay:100ms] sm:mt-6 sm:text-6xl md:text-7xl">
            Con nuestro talento, <Accent>transformamos</Accent> empresas.
          </h1>
          <p className="rise mt-4 max-w-xl text-base leading-relaxed text-white/80 [animation-delay:200ms] sm:mt-6 sm:text-lg md:text-xl">
            {valueProposition.short}
          </p>
          <div className="rise mt-7 grid gap-3 [animation-delay:300ms] sm:mt-9 sm:flex sm:flex-wrap sm:gap-4">
            <OpenBookingButton topic="Diagnóstico Flash" className="btn btn-gold btn-breathe px-7 py-4">
              Agendar Diagnóstico Flash <ArrowIcon className="btn-arrow size-5" />
            </OpenBookingButton>
            <a href="#servicios" className="btn btn-glass px-7 py-3.5 sm:py-4">
              Conocer servicios
            </a>
          </div>
          <ul className="rise mt-7 grid grid-cols-3 gap-2 [animation-delay:450ms] sm:mt-8 sm:flex sm:flex-wrap sm:gap-x-5 sm:gap-y-2">
            {valueProposition.highlights.map((h) => (
              <li
                key={h}
                className="flex flex-col items-center gap-1.5 rounded-2xl bg-white/[0.06] px-2 py-3 text-center text-[0.7rem] font-medium leading-tight text-white/80 ring-1 ring-white/10 sm:flex-row sm:gap-2 sm:bg-transparent sm:p-0 sm:text-left sm:text-sm sm:ring-0"
              >
                <span className="grid size-6 place-items-center rounded-full bg-brass/20 sm:size-auto sm:bg-transparent">
                  <CheckIcon className="size-3.5 text-brass-soft sm:size-4" />
                </span>
                {h}
              </li>
            ))}
          </ul>
        </div>

        <div className="order-first sm:order-none sm:px-8 sm:pt-4 lg:px-0 lg:pt-0">
          <HeroVisual />
        </div>
      </Container>
    </section>
  );
}

export function Stats() {
  return (
    <section className="on-dark relative isolate overflow-hidden border-y border-white/10 bg-navy-light py-12">
      <DarkFx grid={false} beam={false} particles={6} />
      <Container>
        <dl className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-4">
          {stats.map((stat, i) => (
            <div key={stat.label} data-reveal style={{ transitionDelay: `${i * 90}ms` }}>
              <dt className="sr-only">{stat.label}</dt>
              <dd>
                <CountUp value={stat.value} className="text-gold text-4xl font-bold md:text-5xl" />
                {stat.suffix && (
                  <span className="ml-2 text-sm font-semibold text-white/85">{stat.suffix}</span>
                )}
                <p className="mt-2 text-sm leading-snug text-white/65">{stat.label}</p>
              </dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}

export function Marquee() {
  const items = [...marqueeItems, ...marqueeItems];
  return (
    <div
      className="marquee-wrap overflow-hidden border-b border-fg/10 bg-page-alt py-5"
      aria-hidden
    >
      <div className="marquee flex w-max gap-10">
        {items.map((item, i) => (
          <span
            key={i}
            className="flex items-center gap-10 whitespace-nowrap text-sm font-semibold text-fg-muted"
          >
            {item}
            <span className="size-1.5 rotate-45 bg-brass" />
          </span>
        ))}
      </div>
    </div>
  );
}

const serviceVisuals = [
  { image: "/img/ai/servicio-contable.webp", Icon: LedgerIcon },
  { image: "/img/ai/servicio-operativo.webp", Icon: GearIcon },
  { image: "/img/ai/servicio-blindaje.webp", Icon: ShieldIcon },
];

export function Services() {
  return (
    <section id="servicios" className="relative isolate overflow-clip py-20 md:py-32">
      <LightFx variant="a" />
      <Container>
        <Heading
          center
          kicker="Servicios"
          title={
            <>
              Tres pilares para <Accent>ordenar, optimizar y proteger</Accent> su organización
            </>
          }
          intro="Intervenimos donde se origina el problema: información financiera desactualizada, procesos que generan sobrecostos o riesgos que limitan el crecimiento."
        />

        <div className="mt-14 grid gap-6 md:mt-16 md:grid-cols-2 lg:grid-cols-3">
          {serviceGroups.map((group, i) => {
            const { image, Icon } = serviceVisuals[i];
            return (
              <article
                key={group.id}
                data-reveal
                style={{ transitionDelay: `${i * 110}ms` }}
                className={`${card} card-shine group flex flex-col overflow-hidden transition duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-navy/15 ${
                  i === 2 ? "md:col-span-2 lg:col-span-1" : ""
                }`}
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={image}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                    className="object-cover transition duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy/85 via-navy/15 to-transparent" />
                  <span className="absolute bottom-5 left-6 grid size-12 place-items-center rounded-2xl bg-white/15 text-brass-soft ring-1 ring-white/25 backdrop-blur-md transition group-hover:rotate-6 group-hover:scale-110">
                    <Icon />
                  </span>
                  <span className="absolute right-5 top-5 rounded-full bg-navy/70 px-3 py-1 text-xs font-semibold text-white backdrop-blur">
                    Pilar {group.label}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <h3 className="text-xl font-bold tracking-tight sm:text-2xl">{group.title}</h3>
                  <p className="mt-2 hidden text-fg-muted sm:block">{group.intro}</p>
                  <ul className="mt-6 space-y-4">
                    {group.items.map((item) => (
                      <li key={item.name} className="flex gap-3">
                        <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-accent/15 text-accent">
                          <CheckIcon className="size-3.5" />
                        </span>
                        <div>
                          <p className="font-semibold leading-snug">{item.name}</p>
                          <p className="mt-1 hidden text-sm leading-relaxed text-fg-muted sm:block">{item.text}</p>
                        </div>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto pt-8">
                    <OpenBookingButton
                      topic={group.title}
                      className="btn btn-dark w-full px-5 py-3 text-sm"
                    >
                      Solicitar asesoría <ArrowIcon className="btn-arrow size-4" />
                    </OpenBookingButton>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

const audienceIcons = {
  rocket: RocketIcon,
  building: BuildingIcon,
  user: UserIcon,
  bank: BankIcon,
};

export function Audiences() {
  return (
    <section className="relative isolate overflow-clip bg-page-alt py-20 md:py-28">
      <LightFx variant="b" lines={false} />
      <Container>
        <Heading
          kicker="A quién acompañamos"
          title={
            <>
              Soluciones a la medida de <Accent>cada etapa</Accent>
            </>
          }
        />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {audiences.map((a, i) => {
            const Icon = audienceIcons[a.icon];
            return (
              <article
                key={a.title}
                data-reveal="zoom"
                style={{ transitionDelay: `${i * 90}ms` }}
                className={`${card} group p-7 transition duration-300 hover:-translate-y-1.5 hover:ring-accent/40`}
              >
                <span className="grid size-14 place-items-center rounded-2xl bg-navy dark:bg-brass dark:text-navy text-brass-soft transition duration-300 group-hover:rotate-[-6deg] group-hover:scale-110">
                  <Icon />
                </span>
                <h3 className="mt-6 text-lg font-bold">{a.title}</h3>
                <p className="mt-2 hidden text-sm leading-relaxed text-fg-muted sm:block">{a.text}</p>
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
  { problem: "Equipos sin dirección", solution: "Gestión efectiva del talento" },
];

export function Transform() {
  return (
    <section className="relative isolate overflow-clip py-20 md:py-32">
      <LightFx variant="b" lines={false} />
      <Container className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-14">
        <div>
          <Heading
            kicker="Qué transformamos"
            title={
              <>
                Organizaciones que crecieron, pero <Accent>sin estructura</Accent>
              </>
            }
          />
          <p data-reveal className="mt-6 line-clamp-3 text-base leading-relaxed text-fg-muted sm:line-clamp-none sm:text-lg">
            {whatWeTransform}
          </p>
        </div>
        <ul className="space-y-4">
          {transformRows.map((row, i) => (
            <li
              key={row.problem}
              data-reveal="right"
              style={{ transitionDelay: `${i * 130}ms` }}
              className={`${card} group grid grid-cols-1 items-center gap-3 p-5 transition hover:ring-accent/40 sm:grid-cols-[1fr_auto_1fr] sm:gap-4`}
            >
              <span className="text-sm text-fg-muted line-through decoration-brass/70">
                {row.problem}
              </span>
              <span className="hidden size-9 place-items-center rounded-full bg-navy dark:bg-brass dark:text-navy text-brass-soft transition group-hover:translate-x-1 sm:grid">
                <ArrowIcon className="size-4" />
              </span>
              <span className="font-semibold">{row.solution}</span>
            </li>
          ))}
          <li data-reveal className="pt-2 text-sm font-medium text-accent">
            Resultado: eficiencia, cumplimiento y mejora continua.
          </li>
        </ul>
      </Container>
    </section>
  );
}

export function Method() {
  return (
    <section id="metodo" className="relative isolate overflow-clip bg-page-alt py-20 md:py-32">
      <LightFx variant="a" />
      <Container>
        <div className="grid gap-14 lg:grid-cols-[0.85fr_1.35fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Heading
              kicker="Metodología"
              title={
                <>
                  Un modelo de intervención <Accent>en tres fases</Accent>
                </>
              }
              intro="Consultoría de alto impacto bajo marco Scrum: desde el primer día usted conoce los entregables, los plazos y el impacto esperado de cada fase."
            />
            <dl data-reveal className="mt-10 divide-y divide-fg/10 border-y border-fg/10">
              {commitments.map((item) => (
                <div key={item.label} className="flex items-baseline gap-5 py-5">
                  <dt className="w-24 shrink-0 whitespace-nowrap font-serif text-4xl font-medium text-accent">
                    {item.value}
                  </dt>
                  <dd className="text-sm leading-snug text-fg-muted">{item.label}</dd>
                </div>
              ))}
            </dl>
            <div data-reveal className="mt-10">
              <OpenBookingButton topic="Diagnóstico Flash" className="btn btn-dark px-7 py-3.5">
                Iniciar con un Diagnóstico Flash <ArrowIcon className="btn-arrow size-4" />
              </OpenBookingButton>
            </div>
          </div>

          <ol className="relative">
            <span
              aria-hidden
              className="absolute bottom-6 left-[7px] top-3 w-px bg-gradient-to-b from-accent via-fg/15 to-transparent"
            />
            {engagementModel.map((stage, i) => (
              <li
                key={stage.step}
                data-reveal="right"
                style={{ transitionDelay: `${i * 140}ms` }}
                className="group relative pb-14 pl-10 last:pb-0 sm:pl-14"
              >
                <span
                  aria-hidden
                  className="absolute left-0 top-1.5 grid size-[15px] place-items-center rounded-full bg-page-alt ring-1 ring-accent/60"
                >
                  <span className="size-[7px] rounded-full bg-accent transition duration-300 group-hover:scale-150" />
                </span>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-semibold uppercase tracking-[0.18em]">
                  <span className="text-accent">Fase {stage.step}</span>
                  <span aria-hidden className="h-px w-8 bg-fg/20" />
                  <span className="text-fg-muted">{stage.duration}</span>
                </div>
                <div className={`${card} mt-5 overflow-hidden p-7 transition duration-300 group-hover:-translate-y-1 group-hover:shadow-xl sm:p-9`}>
                  <div className="flex items-start justify-between gap-6">
                    <h3 className="text-2xl font-bold tracking-tight sm:text-[1.7rem]">{stage.title}</h3>
                    <span
                      aria-hidden
                      className="-mt-2 font-serif text-5xl font-medium leading-none text-fg/10 transition duration-300 group-hover:text-accent/50 sm:text-6xl"
                    >
                      {stage.step}
                    </span>
                  </div>
                  <p className="mt-3 hidden max-w-xl leading-relaxed text-fg-muted sm:block">{stage.text}</p>
                  <div className="mt-7 border-t border-fg/10 pt-5">
                    <p className="text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-fg-muted">
                      Entregables
                    </p>
                    <ul className="mt-3 grid gap-x-6 gap-y-2 sm:grid-cols-3">
                      {stage.deliverables.map((d) => (
                        <li key={d} className="flex items-start gap-2 text-sm font-medium">
                          <span aria-hidden className="mt-[0.55rem] h-px w-3 shrink-0 bg-accent" />
                          {d}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}

export function Specialized() {
  return (
    <section
      id="empresas"
      className="on-dark relative isolate overflow-hidden bg-navy py-20 md:py-32"
    >
      <Image
        src="/img/ai/especializada.webp"
        alt=""
        fill
        sizes="100vw"
        className="kenburns -z-20 object-cover opacity-25"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-navy via-navy/85 to-navy" />
      <DarkFx />
      <Container>
        <Heading
          light
          kicker="Línea especializada"
          title={
            <>
              Para entidades financieras y <Accent>operaciones de alto volumen</Accent>
            </>
          }
          intro="Experiencia en banca, medios de pago y operaciones masivas, organizada según el área responsable."
        />
        <div className="mt-12 grid gap-4 md:mt-14 md:grid-cols-2 md:gap-5">
          {pillars.map((pillar, i) => (
            <details
              key={pillar.number}
              data-reveal
              style={{ transitionDelay: `${i * 90}ms` }}
              className="group rounded-3xl bg-white/[0.07] ring-1 ring-white/15 backdrop-blur-md transition open:bg-white/[0.11] hover:ring-brass-soft/50"
            >
              <summary className="flex cursor-pointer items-start gap-4 p-6 sm:gap-5 sm:p-7">
                <span className="text-gold text-3xl font-bold">{pillar.number}</span>
                <span className="flex-1">
                  <span className="block text-lg font-bold text-white sm:text-xl">
                    {pillar.title}
                  </span>
                  <span className="mt-1 block text-sm text-white/65">Para {pillar.audience}</span>
                </span>
                <span className="grid size-9 shrink-0 place-items-center rounded-full bg-white/10 text-white transition duration-300 group-open:rotate-45 group-open:bg-brass group-open:text-navy">
                  <PlusIcon className="size-4" />
                </span>
              </summary>
              <ul className="space-y-3 px-6 pb-7 sm:pl-[4.75rem] sm:pr-7">
                {pillar.items.map((item) => (
                  <li key={item} className="flex gap-3 text-sm leading-relaxed text-white/80">
                    <CheckIcon className="mt-0.5 size-4 shrink-0 text-brass-soft" />
                    {item}
                  </li>
                ))}
              </ul>
            </details>
          ))}
        </div>
        <div data-reveal className="mt-10 text-center">
          <OpenBookingButton
            topic="Línea especializada para entidades financieras"
            className="btn btn-gold px-7 py-4"
          >
            Agendar reunión ejecutiva <ArrowIcon className="btn-arrow size-5" />
          </OpenBookingButton>
        </div>
      </Container>
    </section>
  );
}

export function About() {
  return (
    <section id="nosotras" className="relative isolate overflow-clip py-20 md:py-32">
      <LightFx variant="b" />
      <Container>
        <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:gap-14">
          <div data-reveal="left" className="relative">
            <Image
              src="/img/socias.webp"
              alt="Marisol y Luz Ángela Rodríguez, socias fundadoras de ML Global Consultores"
              width={1038}
              height={678}
              className="w-full rounded-3xl object-cover shadow-2xl shadow-navy/20"
            />
            <div className="on-dark glow-border absolute -bottom-6 right-4 rounded-2xl bg-navy px-5 py-4 text-white shadow-xl sm:right-6 sm:px-6">
              <p className="text-gold text-2xl font-bold sm:text-3xl">21 años</p>
              <p className="text-xs text-white/75 sm:text-sm">en banca y sector real</p>
            </div>
          </div>
          <div className="pt-4 lg:pt-0">
            <Heading
              kicker="La firma"
              title={
                <>
                  Experiencia directiva, <Accent>un mismo estándar</Accent>
                </>
              }
            />
            <p data-reveal className="mt-6 line-clamp-4 text-base leading-relaxed text-fg-muted sm:line-clamp-none sm:text-lg">
              {whoWeAre}
            </p>
          </div>
        </div>

        <div className="mt-20 grid gap-6 md:grid-cols-2">
          {founders.map((founder, i) => (
            <article
              key={founder.name}
              data-reveal
              style={{ transitionDelay: `${i * 120}ms` }}
              className={`${card} card-shine group p-7 transition duration-300 hover:-translate-y-1.5 hover:shadow-xl sm:p-8`}
            >
              <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
                <div className="relative size-28 shrink-0 overflow-hidden rounded-2xl ring-4 ring-accent/30 transition duration-300 group-hover:ring-accent/60 sm:size-32">
                  <Image
                    src={founder.photo}
                    alt={`${founder.name}, ${founder.profession}`}
                    fill
                    sizes="128px"
                    className="object-cover object-top transition duration-500 group-hover:scale-105"
                  />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
                    {founder.profession}
                  </p>
                  <h3 className="mt-1.5 text-xl font-bold leading-tight sm:text-2xl">
                    {founder.name}
                  </h3>
                  <p className="mt-1 text-sm text-fg-muted">{founder.role}</p>
                </div>
              </div>
              <p className="mt-6 hidden text-[0.95rem] leading-relaxed text-fg-muted sm:block">{founder.focus}</p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {founder.areas.map((area) => (
                  <li
                    key={area}
                    className="rounded-full bg-page px-3 py-1 text-xs font-medium ring-1 ring-fg/10"
                  >
                    {area}
                  </li>
                ))}
              </ul>
              <a
                href={`mailto:${founder.email}`}
                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-accent hover:underline"
              >
                <MailIcon className="size-4" /> {founder.email}
              </a>
            </article>
          ))}
        </div>

      </Container>
    </section>
  );
}

export function Purpose() {
  const items = [mission, vision];
  return (
    <section id="proposito" className="on-dark relative isolate overflow-hidden bg-navy py-20 md:py-32">
      <DarkFx />
      <Container>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <Heading
            light
            kicker="Propósito"
            title={
              <>
                Lo que nos guía y <Accent>hacia dónde vamos</Accent>
              </>
            }
          />
          <p data-reveal className="hidden max-w-sm text-white/65 sm:block lg:pb-2 lg:text-right">
            Un compromiso de largo plazo con la solidez financiera de nuestros clientes.
          </p>
        </div>

        <div className="mt-14 grid gap-px overflow-hidden rounded-3xl bg-white/10 ring-1 ring-white/10 lg:grid-cols-2">
          {items.map((item, i) => (
            <article
              key={item.label}
              data-reveal={i === 0 ? "left" : "right"}
              className="group relative flex flex-col bg-navy p-8 transition duration-500 hover:bg-navy-light sm:p-12"
            >
              <span
                aria-hidden
                className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-gradient-to-r from-brass via-brass-soft to-transparent transition duration-700 group-hover:scale-x-100"
              />
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-brass-soft">
                  {item.label}
                </h3>
                <span aria-hidden className="font-serif text-sm italic text-white/40">
                  {i === 0 ? "I" : "II"}
                </span>
              </div>
              <p className="mt-6 font-serif text-2xl font-medium leading-snug text-white text-balance sm:text-[2rem]">
                {item.statement}
              </p>
              <p className="mt-6 hidden leading-relaxed text-white/70 sm:block">{item.text}</p>
              <span className="mb-8 block" />
              <ul className="mt-auto space-y-3 border-t border-white/10 pt-6">
                {item.points.map((point) => (
                  <li key={point} className="flex items-start gap-3 text-sm text-white/85">
                    <CheckIcon className="mt-0.5 size-4 shrink-0 text-brass-soft" />
                    {point}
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

const valueIcons = {
  shield: ShieldIcon,
  eye: EyeIcon,
  spark: SparkIcon,
  lock: LockIcon,
  bolt: BoltIcon,
};

export function Values() {
  return (
    <section className="relative isolate overflow-clip bg-page-alt py-20 md:py-28">
      <LightFx variant="b" lines={false} />
      <Container>
        <Heading
          center
          kicker="Valores corporativos"
          title={
            <>
              Principios que <Accent>no negociamos</Accent>
            </>
          }
        />
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {values.map((value, i) => {
            const Icon = valueIcons[value.icon];
            return (
              <div
                key={value.title}
                data-reveal="zoom"
                style={{ transitionDelay: `${i * 80}ms` }}
                className={`${card} group p-6 text-center transition duration-300 hover:-translate-y-1.5 hover:ring-accent/40`}
              >
                <span className="mx-auto grid size-12 place-items-center rounded-full bg-accent/15 text-accent transition duration-300 group-hover:scale-110">
                  <Icon />
                </span>
                <h3 className="mt-4 font-bold">{value.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-fg-muted">{value.text}</p>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

export function Faq() {
  return (
    <section id="faq" className="relative isolate overflow-clip py-20 md:py-32">
      <LightFx variant="a" lines={false} />
      <Container className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-14">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Heading
            kicker="Preguntas frecuentes"
            title={
              <>
                Respuestas claras <Accent>antes de iniciar</Accent>
              </>
            }
            intro="Si no encuentra la información que busca, consulte a nuestro asistente o contáctenos directamente."
          />
          <OpenAssistantButton className="btn btn-dark mt-8 px-6 py-3.5">
            Consultar al asistente <ArrowIcon className="btn-arrow size-4" />
          </OpenAssistantButton>
        </div>
        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <details
              key={faq.question}
              data-reveal
              style={{ transitionDelay: `${i * 50}ms` }}
              className="group rounded-2xl bg-surface ring-1 ring-fg/10 transition open:shadow-lg open:ring-accent/30"
            >
              <summary className="flex cursor-pointer items-center justify-between gap-4 p-5 font-semibold sm:p-6">
                {faq.question}
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-page text-fg transition duration-300 group-open:rotate-45 group-open:bg-brass group-open:text-navy">
                  <PlusIcon className="size-4" />
                </span>
              </summary>
              <p className="-mt-1 px-5 pb-6 leading-relaxed text-fg-muted sm:px-6">{faq.answer}</p>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function FinalCta() {
  return (
    <section className="px-5 pb-8 sm:px-6">
      <div
        data-reveal="zoom"
        className="on-dark relative isolate mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-navy px-6 py-14 text-center sm:px-10 md:px-16 md:py-20"
      >
        <Image
          src="/img/ai/hero.webp"
          alt=""
          fill
          sizes="100vw"
          className="kenburns -z-20 object-cover opacity-30"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-navy via-navy/90 to-navy/70" />
        <DarkFx />
        <h2 className="mx-auto max-w-3xl text-3xl font-bold leading-tight text-white sm:text-4xl md:text-5xl">
          En dos semanas conocerá <Accent>cuánto está perdiendo</Accent> y cómo recuperarlo.
        </h2>
        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <OpenBookingButton topic="Diagnóstico Flash" className="btn btn-gold px-8 py-4">
            Agendar Diagnóstico Flash <ArrowIcon className="btn-arrow size-5" />
          </OpenBookingButton>
          {contact.whatsapp && (
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-gold-outline px-8 py-4"
            >
              <WhatsAppIcon className="size-5" /> Escribir por WhatsApp
            </a>
          )}
        </div>
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <section id="contacto" className="relative isolate overflow-clip py-20 md:py-32">
      <LightFx variant="b" />
      <Container className="grid gap-12 lg:grid-cols-2 lg:gap-14">
        <div>
          <Heading
            kicker="Contacto"
            title={
              <>
                Conversemos sobre <Accent>su organización</Accent>
              </>
            }
            intro="Cuéntenos su situación actual: obligaciones tributarias pendientes, procesos poco eficientes o pasivos que requieren reestructuración. Le responderemos con una propuesta de siguiente paso."
          />

          <ul data-reveal className="mt-6 flex flex-wrap gap-2 text-sm">
            {["Presencial en Bogotá", "Virtual en todo Colombia", "Clientes internacionales"].map((c) => (
              <li
                key={c}
                className="inline-flex items-center gap-1.5 rounded-full bg-accent/10 px-3 py-1.5 font-medium text-fg ring-1 ring-accent/25"
              >
                <CheckIcon className="size-3.5 text-accent" /> {c}
              </li>
            ))}
          </ul>

          <div data-reveal className="mt-6 grid gap-3 sm:grid-cols-2">
            <OpenBookingButton className="btn btn-gold px-5 py-3.5">
              Agendar asesoría <ArrowIcon className="btn-arrow size-4" />
            </OpenBookingButton>
            <a href={mailLink()} className="btn btn-dark px-5 py-3.5">
              <MailIcon className="size-5" /> Escribir un correo
            </a>
            {contact.whatsapp && (
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-gold px-5 py-3.5 sm:col-span-2"
              >
                <WhatsAppIcon className="size-5" /> WhatsApp {contact.whatsappDisplay}
              </a>
            )}
          </div>

          <dl data-reveal className="mt-8 grid gap-3 sm:grid-cols-2">
            {[
              ...founders.map((f) => ({
                label: f.name.split(" ").slice(0, 2).join(" "),
                email: f.email,
              })),
              ...contact.directory,
            ].map((entry) => (
              <div key={entry.email} className="rounded-2xl bg-surface p-4 ring-1 ring-fg/10">
                <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-accent">
                  {entry.label}
                </dt>
                <dd className="mt-1 break-all text-sm">
                  <a href={`mailto:${entry.email}`} className="hover:underline">
                    {entry.email}
                  </a>
                </dd>
              </div>
            ))}
          </dl>
        </div>
        <div data-reveal="right">
          <ContactForm />
        </div>
      </Container>
    </section>
  );
}
