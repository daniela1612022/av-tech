"use client";

import { motion } from "motion/react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { processSteps } from "@/config/site";

export function Process() {
  return (
    <section id="proceso" className="relative border-y border-white/5 bg-white/[0.015] py-24 sm:py-32">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Cómo trabajamos"
            title="Un proceso claro, de principio a fin"
            description="Sin cajas negras. Cada proyecto pasa por las mismas cuatro etapas, con visibilidad total del avance."
            center
          />
        </Reveal>

        <div className="relative mt-16">
          <div className="pointer-events-none absolute left-0 right-0 top-6 hidden h-px bg-white/10 lg:block" />
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 1.1, ease: [0.21, 0.47, 0.32, 0.98] }}
            className="pointer-events-none absolute left-0 right-0 top-6 hidden h-px origin-left bg-gradient-to-r from-accent to-accent-strong lg:block"
          />

          <RevealGroup
            className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4"
            stagger={0.12}
          >
            {processSteps.map((step) => (
              <RevealItem key={step.step}>
                <div className="relative">
                  <motion.span
                    initial={{ scale: 0.6, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true, margin: "-80px" }}
                    transition={{ type: "spring", stiffness: 250, damping: 18 }}
                    className="relative z-10 inline-flex h-12 w-12 items-center justify-center rounded-full border border-accent/30 bg-background text-sm font-bold text-accent-soft"
                  >
                    {step.step}
                  </motion.span>
                  <h3 className="mt-4 text-lg font-semibold text-white">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">
                    {step.description}
                  </p>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </Container>
    </section>
  );
}
