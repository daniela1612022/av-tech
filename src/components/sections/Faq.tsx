"use client";

import { useState } from "react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Icon } from "@/components/ui/Icon";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { faqs } from "@/config/site";

function FaqItem({ question, answer }: { question: string; answer: string }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.03]">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
      >
        <span className="text-sm font-semibold text-white sm:text-base">
          {question}
        </span>
        <Icon
          name="chevron-down"
          className={`h-5 w-5 shrink-0 text-accent-soft transition-transform duration-300 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>
      <div
        className="grid overflow-hidden transition-[grid-template-rows] duration-300 ease-out"
        style={{ gridTemplateRows: open ? "1fr" : "0fr" }}
      >
        <div className="overflow-hidden">
          <p className="px-6 pb-5 text-sm leading-relaxed text-slate-400">
            {answer}
          </p>
        </div>
      </div>
    </div>
  );
}

export function Faq() {
  return (
    <section id="faq" className="border-y border-white/5 bg-white/[0.015] py-24 sm:py-32">
      <Container className="mx-auto max-w-3xl">
        <Reveal>
          <SectionHeading
            eyebrow="Preguntas frecuentes"
            title="Todo lo que quieres saber antes de empezar"
            center
          />
        </Reveal>

        <RevealGroup className="mt-12 space-y-4" stagger={0.08}>
          {faqs.map((faq) => (
            <RevealItem key={faq.question}>
              <FaqItem question={faq.question} answer={faq.answer} />
            </RevealItem>
          ))}
        </RevealGroup>
      </Container>
    </section>
  );
}
