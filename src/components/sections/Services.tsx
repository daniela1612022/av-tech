"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { services } from "@/config/site";

const AUTOPLAY_MS = 5000;

export function Services() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const active = services[index];

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % services.length);
    }, AUTOPLAY_MS);
    return () => clearInterval(timer);
  }, [paused, index]);

  return (
    <section id="servicios" className="py-24 sm:py-32">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Servicios"
            title="Todo lo que necesitas para escalar con tecnología"
            description="Combinamos desarrollo de software, inteligencia artificial, consultoría y automatización para resolver problemas reales de negocio."
            center
          />
        </Reveal>

        <Reveal delay={0.1}>
          <div
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            className="mt-16 grid gap-4 lg:grid-cols-[320px_1fr] lg:gap-10"
          >
            <div className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0">
              {services.map((service, i) => (
                <button
                  key={service.id}
                  type="button"
                  onClick={() => setIndex(i)}
                  className={`group relative shrink-0 overflow-hidden rounded-xl border px-4 py-3.5 text-left transition-colors lg:shrink lg:px-5 lg:py-4 ${
                    i === index
                      ? "border-accent/40 bg-white/[0.06]"
                      : "border-white/10 bg-white/[0.02] hover:bg-white/[0.04]"
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg transition-colors ${
                        i === index
                          ? "bg-gradient-to-br from-accent/25 to-accent-strong/25 text-accent-soft"
                          : "bg-white/5 text-slate-400"
                      }`}
                    >
                      <Icon name={service.icon} className="h-4 w-4" />
                    </span>
                    <span
                      className={`whitespace-nowrap text-sm font-semibold lg:whitespace-normal ${
                        i === index ? "text-white" : "text-slate-400"
                      }`}
                    >
                      {service.title}
                    </span>
                  </span>

                  {i === index ? (
                    <span className="absolute inset-x-0 bottom-0 h-0.5 bg-white/10 lg:hidden">
                      <motion.span
                        key={`${service.id}-${paused}`}
                        className="block h-full origin-left bg-accent"
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: paused ? 0 : 1 }}
                        transition={{ duration: paused ? 0 : AUTOPLAY_MS / 1000, ease: "linear" }}
                      />
                    </span>
                  ) : null}
                  {i === index ? (
                    <span className="absolute inset-y-0 right-0 hidden w-0.5 bg-white/10 lg:block">
                      <motion.span
                        key={`${service.id}-v-${paused}`}
                        className="block w-full origin-top bg-accent"
                        initial={{ scaleY: 0 }}
                        animate={{ scaleY: paused ? 0 : 1 }}
                        transition={{ duration: paused ? 0 : AUTOPLAY_MS / 1000, ease: "linear" }}
                      />
                    </span>
                  ) : null}
                </button>
              ))}
            </div>

            <motion.div
              layout
              transition={{ layout: { duration: 0.35, ease: [0.21, 0.47, 0.32, 0.98] } }}
              className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-8 sm:p-10"
            >
              <Icon
                name={active.icon}
                className="pointer-events-none absolute -right-6 -top-6 h-40 w-40 text-white/[0.03]"
              />
              <AnimatePresence mode="wait">
                <motion.div
                  key={active.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -16 }}
                  transition={{ duration: 0.35, ease: [0.21, 0.47, 0.32, 0.98] }}
                  className="relative"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-accent/20 to-accent-strong/20 text-accent-soft">
                    <Icon name={active.icon} className="h-6 w-6" />
                  </div>

                  <h3 className="mt-6 text-2xl font-semibold text-white">
                    {active.title}
                  </h3>
                  <p className="mt-3 max-w-xl text-base leading-relaxed text-slate-400">
                    {active.description}
                  </p>

                  <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                    {active.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2 text-sm text-slate-300"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-8 border-t border-white/10 pt-6">
                    <p className="text-xs font-semibold uppercase tracking-widest text-slate-500">
                      Tecnologías
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {active.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs font-medium text-slate-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 border-t border-white/10 pt-6">
                    <p className="text-xs font-semibold uppercase tracking-widest text-slate-500">
                      Qué incluye
                    </p>
                    <ul className="mt-3 space-y-2">
                      {active.deliverables.map((deliverable) => (
                        <li
                          key={deliverable}
                          className="flex items-start gap-2 text-sm text-slate-300"
                        >
                          <Icon
                            name="shield"
                            className="mt-0.5 h-4 w-4 shrink-0 text-accent-soft"
                          />
                          {deliverable}
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              </AnimatePresence>
            </motion.div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
