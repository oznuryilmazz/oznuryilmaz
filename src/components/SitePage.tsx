import Navigation from "@/components/Navigation";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Work from "@/components/sections/Work";
import Projects from "@/components/sections/Projects";
import Play from "@/components/sections/Play";
import Contact from "@/components/sections/Contact";
import AskPanel from "@/components/AskPanel";
import SmoothScroll from "@/components/fx/SmoothScroll";
import { getCopy, type Lang } from "@/i18n";

export default function SitePage({ lang }: { lang: Lang }) {
  const t = getCopy(lang);
  return (
    <>
      <a href="#about" className="skip-link">
        {t.skip}
      </a>
      <SmoothScroll />
      <Navigation />
      <main>
        <Hero />
        <About t={t.about} />
        <Work />
        <Projects />
        <Play />
        <Contact />
      </main>
      <AskPanel />
    </>
  );
}
