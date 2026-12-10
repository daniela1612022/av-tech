import { Header } from "@/components/Header";
import {
  About,
  Contact,
  Footer,
  Founders,
  Hero,
  Method,
  Pillars,
  Services,
  Values,
} from "@/components/Sections";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        <Pillars />
        <Method />
        <Values />
        <Founders />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
