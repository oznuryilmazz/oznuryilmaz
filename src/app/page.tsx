"use client";

import Navigation from "@/components/Navigation";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Work from "@/components/sections/Work";
import Projects from "@/components/sections/Projects";
import Contact from "@/components/sections/Contact";
import Marquee from "@/components/fx/Marquee";
import Preloader from "@/components/fx/Preloader";
import CustomCursor from "@/components/fx/CustomCursor";
import ScrollProgress from "@/components/fx/ScrollProgress";
import { IntroProvider } from "@/components/fx/IntroProvider";

const marqueeTop = ["Next.js", "React", "TypeScript", "TanStack Query", "Tailwind CSS", "Framer Motion", "shadcn/ui", ".NET"];
const marqueeBottom = ["Pixel-perfect UI", "Accessible by default", "Core Web Vitals", "Design systems", "Payments", "Analytics", "Clean code"];

export default function Home() {
  return (
    <IntroProvider>
      <Preloader />
      <CustomCursor />
      <ScrollProgress />
      <div className="grain" aria-hidden />

      <main className="relative min-h-screen overflow-x-clip">
        <Navigation />

        <div className="relative z-10">
          <Hero />
          <div className="marquee-band" aria-label="Technologies and focus areas">
            <Marquee items={marqueeTop} speed={38} />
            <Marquee items={marqueeBottom} speed={46} reverse className="is-outline" />
          </div>
          <About />
          <Work />
          <Projects />
          <Contact />
        </div>
      </main>
    </IntroProvider>
  );
}
