import { MotionConfig } from "framer-motion";
import { Footer } from "./components/Footer";
import { Guide } from "./components/Guide";
import { Nav } from "./components/Nav";
import { About } from "./components/sections/About";
import { Contact } from "./components/sections/Contact";
import { Github } from "./components/sections/Github";
import { Hero } from "./components/sections/Hero";
import { Journey } from "./components/sections/Journey";
import { Clients } from "./components/sections/Clients";
import { Projects } from "./components/sections/Projects";
import { LocaleProvider, useLocale } from "./i18n/LocaleContext";
import { MotionRoot } from "./motion";

function Page() {
  const { locale } = useLocale();

  return (
    <>
      <MotionRoot layoutKey={locale} />
      <Nav />
      <main>
        <Hero />
        <About />
        <Projects />
        <Clients />
        <Github />
        <Journey />
        <Contact />
      </main>
      <Footer />
      <Guide />
    </>
  );
}

export default function App() {
  return (
    <LocaleProvider>
      <MotionConfig reducedMotion="user">
        <Page />
      </MotionConfig>
    </LocaleProvider>
  );
}
