"use client";

import { useState } from "react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { valueProps } from "@/config/site";

export function WhyUs() {
  const [active, setActive] = useState(0);

  return (
    <section className="py-24 sm:py-32">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Por qué AV-Tech"
            title="Menos fricción, más resultados"
            description="No vendemos horas de desarrollo: resolvemos problemas de negocio con tecnología bien construida."
            center
          />
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-16 flex flex-col overflow-hidden rounded-2xl border border-white/10 lg:h-[420px] lg:flex-row">
            {valueProps.map((prop, i) => {
              const isActive = i === active;
              return (
                <button
                  key={prop.title}
                  type="button"
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  onClick={() => setActive(i)}
                  style={{ flexGrow: isActive ? 2.4 : 1 }}
                  className={`group relative flex flex-col justify-end overflow-hidden border-b border-white/10 p-6 text-left transition-all duration-500 ease-out last:border-b-0 lg:border-b-0 lg:border-r lg:p-8 lg:last:border-r-0 ${
                    isActive
                      ? "bg-white/[0.04]"
                      : "bg-transparent hover:bg-white/[0.02]"
                  }`}
                >
                  <span
                    className={`pointer-events-none select-none text-6xl font-bold transition-colors duration-500 ${
                      isActive ? "text-accent/15" : "text-white/[0.04]"
                    }`}
                  >
                    0{i + 1}
                  </span>

                  <div
                    className={`mt-6 flex h-11 w-11 items-center justify-center rounded-lg transition-colors duration-500 ${
                      isActive
                        ? "bg-gradient-to-br from-accent to-accent-strong text-white"
                        : "bg-white/5 text-slate-400"
                    }`}
                  >
                    <Icon name={prop.icon} className="h-5 w-5" />
                  </div>

                  <h3 className="mt-5 text-lg font-semibold text-white">
                    {prop.title}
                  </h3>

                  <div
                    className="grid transition-[grid-template-rows] duration-500 ease-out"
                    style={{ gridTemplateRows: isActive ? "1fr" : "0fr" }}
                  >
                    <p className="overflow-hidden text-sm leading-relaxed text-slate-400">
                      <span className="block pt-2">{prop.description}</span>
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
