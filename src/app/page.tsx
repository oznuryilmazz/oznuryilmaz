import Navigation from "@/components/Navigation";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Work from "@/components/sections/Work";
import Projects from "@/components/sections/Projects";
import Play from "@/components/sections/Play";
import Contact from "@/components/sections/Contact";
import AskPanel from "@/components/AskPanel";
import SmoothScroll from "@/components/fx/SmoothScroll";

export default function Home() {
  return (
    <>
      <a href="#about" className="skip-link">
        Skip to content
      </a>
      <SmoothScroll />
      <Navigation />
      <main>
        <Hero />
        <About />
        <Work />
        <Projects />
        <Play />
        <Contact />
      </main>
      <AskPanel />
    </>
  );
}
