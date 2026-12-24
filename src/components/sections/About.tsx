import SkillPit from "@/components/fx/SkillPit";

// The short list. Every role in Experience names the full set it used.
const skills = [
  "React", "Next.js", "TypeScript", "Vue 3", "Svelte", "JavaScript", "TanStack Query", "Zustand", "Tailwind CSS",
  "shadcn/ui", "Framer Motion", "Accessibility", "Core Web Vitals", "SSR", "i18n", "JWT & RBAC", "REST APIs",
  "Payments", "Google Tag Manager", "Highcharts", "Storybook", "Figma", ".NET", "SQL Server",
];

const About = () => {
  return (
    <section id="about" className="about">
      <div className="shell about-top">
        <h2 className="title">Code with a designer’s eye.</h2>
        <div className="about-copy">
          <p className="lead">
            I&apos;m a full-stack developer who cares most about the part people touch. I turn Figma files into
            interfaces that feel quick, read clearly and work for everyone.
          </p>
          <p>
            At Sanalogi I build multi-tenant SaaS for travel companies: admin panels, booking and accounting workflows,
            and multilingual public sites, in Vue 3, React and Next.js.
          </p>
          <p>
            Before that I integrated Masterpass and other payment providers into large-scale e-commerce, and built an
            analytics dashboard that cut manual reporting by about 40%. When a product needs it, I also work on the back
            end with .NET and C# MVC.
          </p>
        </div>
      </div>

      <div className="shell pit-head">
        <h3>My toolbox. Go on, throw something.</h3>
      </div>
      <SkillPit skills={skills} />
    </section>
  );
};

export default About;
