import { Assistant } from "@/components/Assistant";
import { Header } from "@/components/Header";
import { RevealObserver } from "@/components/RevealObserver";
import {
  About,
  Contact,
  Faq,
  FinalCta,
  Footer,
  Hero,
  Method,
  Services,
  Specialized,
  Stats,
  Transform,
} from "@/components/Sections";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Stats />
        <Services />
        <Transform />
        <Method />
        <Specialized />
        <About />
        <Faq />
        <FinalCta />
        <Contact />
      </main>
      <Footer />
      <Assistant />
      <RevealObserver />
    </>
  );
}
