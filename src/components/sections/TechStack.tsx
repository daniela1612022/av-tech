import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { techStack } from "@/config/site";

export function TechStack() {
  const items = [...techStack, ...techStack];

  return (
    <section className="border-y border-white/5 bg-white/[0.015] py-16">
      <Container>
        <Reveal className="text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-slate-500">
            Herramientas y tecnologías con las que trabajamos
          </span>
        </Reveal>
      </Container>

      <div className="relative mt-8 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        <div className="flex w-max animate-marquee gap-4 hover:[animation-play-state:paused]">
          {items.map((tech, i) => (
            <span
              key={`${tech}-${i}`}
              className="flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full border border-white/10 bg-white/[0.03] px-5 py-2.5 text-sm font-medium text-slate-300"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              {tech}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
