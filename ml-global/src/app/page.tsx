import {
  About,
  Purpose,
  Audiences,
  Contact,
  Faq,
  FinalCta,
  Hero,
  Marquee,
  Method,
  Services,
  Specialized,
  Stats,
  Transform,
  Values,
} from "@/components/Sections";

export default function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <Marquee />
      <Services />
      <Audiences />
      <Transform />
      <Method />
      <Specialized />
      <About />
      <Purpose />
      <Values />
      <Faq />
      <FinalCta />
      <Contact />
    </>
  );
}
