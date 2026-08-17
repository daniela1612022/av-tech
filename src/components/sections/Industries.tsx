import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Icon } from "@/components/ui/Icon";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { industries } from "@/config/site";

export function Industries() {
  return (
    <section className="border-y border-white/5 bg-white/[0.015] py-24 sm:py-32">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Industrias"
            title="Construimos soluciones para distintos sectores"
            description="Adaptamos software, IA y automatización a la realidad y regulaciones de cada industria."
            center
          />
        </Reveal>

        <RevealGroup
          className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          stagger={0.1}
        >
          {industries.map((industry) => (
            <RevealItem key={industry.name}>
              <SpotlightCard className="h-full p-6">
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-gradient-to-br from-accent/20 to-accent-strong/20 text-accent-soft">
                  <Icon name={industry.icon} className="h-5 w-5" />
                </div>
                <h3 className="mt-5 text-base font-semibold text-white">
                  {industry.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  {industry.description}
                </p>

                <ul className="mt-4 space-y-2 border-t border-white/10 pt-4">
                  {industry.useCases.map((useCase) => (
                    <li
                      key={useCase}
                      className="flex items-start gap-2 text-sm text-slate-300"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                      {useCase}
                    </li>
                  ))}
                </ul>
              </SpotlightCard>
            </RevealItem>
          ))}
        </RevealGroup>
      </Container>
    </section>
  );
}
