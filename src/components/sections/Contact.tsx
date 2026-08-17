"use client";

import { FormEvent, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Icon } from "@/components/ui/Icon";
import { siteConfig, whatsappLink } from "@/config/site";

const fieldClass =
  "mt-2 w-full rounded-lg border border-white/10 bg-background px-4 py-2.5 text-sm text-white outline-none transition-colors focus:border-accent";

export function Contact() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <section id="contacto" className="border-t border-white/5 bg-white/[0.015] py-24 sm:py-32">
      <Container className="grid gap-16 lg:grid-cols-2">
        <Reveal>
          <SectionHeading
            eyebrow="Contacto"
            title="Hablemos de tu próximo proyecto"
            description="Cuéntanos qué necesitas y te responderemos en menos de 24 horas hábiles con los próximos pasos."
          />

          <dl className="mt-10 space-y-4 text-sm text-slate-300">
            <div className="flex items-center gap-3">
              <dt className="font-semibold text-white">Email:</dt>
              <dd>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="transition-colors hover:text-accent"
                >
                  {siteConfig.email}
                </a>
              </dd>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <dt className="font-semibold text-white">WhatsApp:</dt>
              <dd className="flex flex-wrap gap-x-3 gap-y-1">
                {siteConfig.whatsapp.map((contact, i) => (
                  <span key={contact.number} className="flex items-center gap-1">
                    <a
                      href={whatsappLink(contact.number)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 transition-colors hover:text-accent"
                    >
                      <Icon name="message" className="h-3.5 w-3.5" />
                      {contact.display}
                    </a>
                    {i < siteConfig.whatsapp.length - 1 ? (
                      <span className="text-slate-600">·</span>
                    ) : null}
                  </span>
                ))}
              </dd>
            </div>
            <div className="flex items-center gap-3">
              <dt className="font-semibold text-white">Ubicación:</dt>
              <dd>{siteConfig.location}</dd>
            </div>
          </dl>
        </Reveal>

        <Reveal delay={0.1}>
          <motion.form
            onSubmit={handleSubmit}
            className="relative min-h-[420px] space-y-5 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-8"
          >
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex h-full min-h-[356px] flex-col items-center justify-center gap-4 text-center"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 260, damping: 16, delay: 0.1 }}
                    className="flex h-14 w-14 items-center justify-center rounded-full bg-accent/15 text-accent-soft"
                  >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="h-7 w-7">
                      <motion.path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M4.5 12.75l6 6 9-13.5"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                      />
                    </svg>
                  </motion.div>
                  <p className="text-sm text-slate-300">
                    ¡Gracias! Recibimos tu mensaje y te contactaremos pronto.
                  </p>
                </motion.div>
              ) : (
                <motion.div
                  key="form"
                  initial={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-5"
                >
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-slate-300">
                      Nombre
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      className={fieldClass}
                      placeholder="Tu nombre"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-slate-300">
                      Email
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      className={fieldClass}
                      placeholder="tu@empresa.com"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-slate-300">
                      Mensaje
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={4}
                      className={fieldClass}
                      placeholder="Cuéntanos sobre tu proyecto"
                    />
                  </div>

                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-950"
                  >
                    Enviar mensaje
                  </motion.button>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.form>
        </Reveal>
      </Container>
    </section>
  );
}
