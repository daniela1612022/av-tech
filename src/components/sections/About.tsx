"use client";

import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Icon } from "@/components/ui/Icon";
import { Counter } from "@/components/ui/Counter";
import { Sparkline } from "@/components/ui/Sparkline";
import { RadialProgress } from "@/components/ui/RadialProgress";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import {
  missionStatement,
  principles,
  stats,
  teamDisciplines,
} from "@/config/site";

export function About() {
  return (
    <section id="nosotros" className="py-24 sm:py-32">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Sobre nosotros"
            title="Un equipo técnico que entiende de negocio"
            description="Somos un equipo de ingenieros, especialistas en IA y consultores enfocados en un solo objetivo: que la tecnología que construimos genere resultados medibles para tu empresa. Trabajamos como una extensión de tu equipo, no como un proveedor externo más."
            center
          />
        </Reveal>

        <div className="mt-16 grid gap-16 lg:grid-cols-2 lg:items-start">
          <RevealGroup className="divide-y divide-white/10" stagger={0.1}>
            {principles.map((principle) => (
              <RevealItem key={principle.title}>
                <div className="group flex gap-4 py-5 first:pt-0 last:pb-0">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-white/5 text-accent-soft transition-colors duration-300 group-hover:bg-gradient-to-br group-hover:from-accent group-hover:to-accent-strong group-hover:text-white">
                    <Icon name={principle.icon} className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="text-base font-semibold text-white">
                      {principle.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-slate-400">
                      {principle.description}
                    </p>
                  </div>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>

          <RevealGroup
            className="grid grid-cols-2 divide-x divide-y divide-white/10 overflow-hidden rounded-2xl border border-white/10"
            stagger={0.1}
          >
            {stats.map((stat) => (
              <RevealItem key={stat.label}>
                <div className="flex h-full flex-col p-6 transition-colors duration-300 hover:bg-white/[0.03]">
                  <p className="text-sm text-slate-400">{stat.label}</p>
                  <p className="mt-2 text-3xl font-bold text-white">
                    <Counter
                      value={stat.value}
                      prefix={"prefix" in stat ? stat.prefix : ""}
                      suffix={"suffix" in stat ? stat.suffix : ""}
                    />
                  </p>
                  <div className="mt-4 flex flex-1 items-end">
                    {"trend" in stat ? (
                      <Sparkline data={[...stat.trend]} width={120} height={30} />
                    ) : (
                      <RadialProgress value={100} size={48} strokeWidth={5} />
                    )}
                  </div>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>

        <Reveal delay={0.15}>
          <div className="mt-16 border-t border-white/10 pt-12">
            <p className="text-center text-xs font-semibold uppercase tracking-widest text-slate-500">
              Disciplinas en el equipo
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              {teamDisciplines.map((discipline) => (
                <span
                  key={discipline.label}
                  className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-300"
                >
                  <Icon name={discipline.icon} className="h-4 w-4 text-accent-soft" />
                  {discipline.label}
                </span>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.2}>
          <div className="relative mt-12 overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-accent/5 via-white/[0.02] to-accent-strong/5 px-8 py-12 text-center sm:px-16">
            <Icon
              name="quote"
              className="mx-auto h-8 w-8 text-accent/40"
            />
            <p className="mx-auto mt-5 max-w-2xl text-xl font-medium leading-relaxed text-white sm:text-2xl">
              {missionStatement}
            </p>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
