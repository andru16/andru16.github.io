import { useI18n } from "./i18n";
import { useReveal } from "./hooks/useReveal";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Services } from "./components/Services";
import { Stack } from "./components/Stack";
import { Projects } from "./components/Projects";
import { Experience } from "./components/Experience";
import { Education } from "./components/Education";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";

export function App() {
  const { t } = useI18n();
  useReveal();

  return (
    <>
      <a className="skip" href="#contenido">
        {t.skip}
      </a>
      <p className="spine">Andrés Escobar — {t.footer}</p>
      <Header />
      <main id="contenido" tabIndex={-1}>
        <Hero />
        <About />
        <Services />
        <Stack />
        <Projects />
        <Experience />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
