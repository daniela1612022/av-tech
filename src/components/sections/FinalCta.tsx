"use client";

import { motion } from "motion/react";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { Reveal } from "@/components/ui/Reveal";
import { siteConfig, whatsappLink } from "@/config/site";

export function FinalCta() {
  return (
    <section className="py-24 sm:py-32">
      <Container>
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-accent/10 via-white/[0.02] to-accent-strong/10 px-8 py-16 text-center sm:px-16">
            <motion.div
              aria-hidden
              animate={{ rotate: 360 }}
              transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
              className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-accent/10 blur-3xl"
            />
            <motion.div
              aria-hidden
              animate={{ rotate: -360 }}
              transition={{ duration: 46, repeat: Infinity, ease: "linear" }}
              className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-accent-strong/10 blur-3xl"
            />

            <h2 className="relative text-3xl font-bold tracking-tight text-white sm:text-4xl">
              ¿Listo para construir tu ventaja tecnológica?
            </h2>
            <p className="relative mx-auto mt-4 max-w-xl text-base leading-relaxed text-slate-400">
              Solicita tu demo sin costo y cuéntanos tu proyecto. Te
              respondemos en minutos por WhatsApp.
            </p>
            <div className="relative mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <MagneticButton
                href={whatsappLink(siteConfig.whatsapp[0].number)}
                target="_blank"
                className="rounded-full bg-white px-7 py-3 text-sm font-semibold text-slate-950"
              >
                <Icon name="message" className="h-4 w-4" />
                Solicita tu demo
              </MagneticButton>
              <MagneticButton
                href="#contacto"
                className="rounded-full border border-white/15 px-7 py-3 text-sm font-semibold text-white hover:bg-white/10"
              >
                Escríbenos
                <Icon name="arrow-right" className="h-4 w-4" />
              </MagneticButton>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
