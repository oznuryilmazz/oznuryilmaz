import SkillPit from "@/components/fx/SkillPit";
import type { Copy } from "@/i18n";

// The short list. Every role in Experience names the full set it used.
const skills = [
  "React", "Next.js", "TypeScript", "Vue 3", "Svelte", "JavaScript", "TanStack Query", "Zustand", "Tailwind CSS",
  "shadcn/ui", "Framer Motion", "Accessibility", "Core Web Vitals", "SSR", "i18n", "JWT & RBAC", "REST APIs",
  "Payments", "Google Tag Manager", "Highcharts", "Storybook", "Figma", ".NET", "SQL Server",
];

const About = ({ t }: { t: Copy["about"] }) => {
  return (
    <section id="about" className="about">
      <div className="shell about-top">
        <h2 className="title">{t.title}</h2>
        <div className="about-copy">
          <p className="lead">{t.lead}</p>
          <p>{t.now}</p>
          <p>{t.before}</p>
        </div>
      </div>

      <div className="shell pit-head">
        <h3>{t.toolbox}</h3>
      </div>
      <SkillPit skills={skills} />
    </section>
  );
};

export default About;
