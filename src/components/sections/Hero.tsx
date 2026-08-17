"use client";

import { MouseEvent } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  type Variants,
} from "motion/react";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { HeroMockup } from "@/components/ui/HeroMockup";
import { siteConfig, whatsappLink } from "@/config/site";

const container: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.21, 0.47, 0.32, 0.98] },
  },
};

export function Hero() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 60, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 60, damping: 20 });
  const glow = useMotionTemplate`radial-gradient(600px circle at ${springX}px ${springY}px, rgba(239,68,68,0.13), transparent 70%)`;

  function handleMouseMove(event: MouseEvent<HTMLElement>) {
    const bounds = event.currentTarget.getBoundingClientRect();
    mouseX.set(event.clientX - bounds.left);
    mouseY.set(event.clientY - bounds.top);
  }

  return (
    <section
      id="inicio"
      onMouseMove={handleMouseMove}
      className="relative overflow-hidden pt-32 pb-24 sm:pt-40 sm:pb-32"
    >
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{ background: glow }}
      />

      <Container>
        <div className="lg:grid lg:grid-cols-2 lg:items-center lg:gap-16">
          <motion.div
            variants={container}
            initial="hidden"
            animate="visible"
            className="flex flex-col items-center text-center lg:items-start lg:text-left"
          >
            <motion.span
              variants={item}
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-sm text-slate-300"
            >
              <motion.span
                animate={{ opacity: [1, 0.3, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="h-2 w-2 rounded-full bg-accent"
              />
              Software · IA · Consultoría · Automatización
            </motion.span>

            <motion.h1
              variants={item}
              className="mt-8 max-w-3xl text-4xl font-bold tracking-tight text-white sm:text-6xl"
            >
              Construimos el software e IA que{" "}
              <span className="bg-gradient-to-r from-accent via-accent-soft to-accent-strong bg-clip-text text-transparent">
                impulsa tu negocio
              </span>
            </motion.h1>

            <motion.p
              variants={item}
              className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-400"
            >
              En AV-Tech diseñamos software a medida, integramos inteligencia
              artificial y automatizamos procesos para que tu empresa haga más
              con menos esfuerzo.
            </motion.p>

            <motion.div
              variants={item}
              className="mt-10 flex flex-col items-center gap-4 sm:flex-row lg:justify-start"
            >
              <MagneticButton
                href={whatsappLink(siteConfig.whatsapp[0].number)}
                target="_blank"
                className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-950"
              >
                <Icon name="message" className="h-4 w-4" />
                Solicita tu demo
              </MagneticButton>
              <MagneticButton
                href="#servicios"
                className="rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10"
              >
                Ver servicios
              </MagneticButton>
            </motion.div>

            <motion.div
              variants={item}
              className="mt-12 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm text-slate-500 lg:justify-start"
            >
              <span className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                Primera consultoría sin costo
              </span>
              <span className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                Respuesta en menos de 24h
              </span>
              <span className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                Sin permanencia forzada
              </span>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="mt-16 lg:mt-0"
          >
            <HeroMockup />
          </motion.div>
        </div>
      </Container>

      <motion.a
        href="#servicios"
        aria-label="Ir a servicios"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{
          opacity: { delay: 1, duration: 0.6 },
          y: { delay: 1, duration: 1.8, repeat: Infinity, ease: "easeInOut" },
        }}
        className="absolute inset-x-0 bottom-6 mx-auto hidden w-fit text-slate-500 transition-colors hover:text-accent-soft sm:block"
      >
        <Icon name="chevron-down" className="h-6 w-6" />
      </motion.a>
    </section>
  );
}
