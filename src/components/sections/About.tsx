"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Code2, Database, BarChart3, CreditCard, Server, Wrench, Gauge, Palette } from "lucide-react";
import SectionHeading from "@/components/fx/SectionHeading";
import { ScrollRevealParagraph } from "@/components/fx/RevealText";
import SpotlightCard from "@/components/fx/SpotlightCard";
import CountUp from "@/components/fx/CountUp";

const skillCategories = [
  {
    title: "Frontend Technologies",
    icon: Code2,
    skills: [
      "Next.js, React, TypeScript, JavaScript (ES6+)",
      "TanStack Query (React Query)",
      "Tailwind CSS, shadcn/ui, Radix UI, Framer Motion",
      "HTML5, CSS3, Responsive & Accessible Design (A11y)",
    ],
  },
  {
    title: "State & Data Management",
    icon: Database,
    skills: ["TanStack Query", "Zustand", "React Context API", "Preact Signals"],
  },
  {
    title: "Analytics & Tracking",
    icon: BarChart3,
    skills: ["Google Tag Manager (GTM) – Custom Event Tracking", "Google Analytics", "Microsoft Clarity"],
  },
  {
    title: "Payments & Integrations",
    icon: CreditCard,
    skills: ["Masterpass", "Payment Gateway Integrations (iyzico, Stripe, etc.)", "RESTful APIs", "Webhook Integrations"],
  },
  {
    title: "Backend Technologies",
    icon: Server,
    skills: [".NET, C#", "ASP.NET MVC", "Microsoft SQL Server", "RESTful API Development"],
  },
  {
    title: "Tooling & Workflow",
    icon: Wrench,
    skills: ["Git, GitHub", "Jira, Agile / Scrum Methodologies", "Vite, Webpack", "ESLint, Prettier"],
  },
  {
    title: "Performance & Optimization",
    icon: Gauge,
    skills: ["Lighthouse Audits", "Core Web Vitals", "Code Splitting", "Lazy Loading"],
  },
  {
    title: "UI/UX Collaboration",
    icon: Palette,
    skills: ["Figma to Frontend Implementation", "Pixel-Perfect UI Development", "Responsive Design", "Accessibility (A11y)"],
  },
];

const stats = [
  { value: 5, suffix: "+", label: "Years building for the web" },
  { value: 7, suffix: "", label: "Teams & companies" },
  { value: 3, suffix: "", label: "Production Next.js apps" },
  { value: 30, suffix: "+", label: "Business websites shipped" },
];

const primaryTech = ["Next.js", "React", "TypeScript", "TanStack Query", "Tailwind CSS", "shadcn/ui", ".NET", "C#", "Git", "Figma"];

// Words prefixed with * are highlighted
const lead =
  "I'm a results-driven *Full-Stack *Developer with a strong focus on building *modern, *user-centric web applications.";

const ease = [0.22, 1, 0.36, 1] as const;

const About = () => {
  const reduceMotion = useReducedMotion();
  const portraitRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: portraitRef, offset: ["start end", "end start"] });
  const portraitY = useTransform(scrollYProgress, [0, 1], [60, -60]);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.2, 1]);

  const fadeUp = {
    initial: reduceMotion ? false : { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-80px" },
  } as const;

  return (
    <section id="about" className="section-pad px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <SectionHeading index="01" label="About me" title="Code with a designer's eye." />

        <div className="about-grid">
          <div>
            <ScrollRevealParagraph text={lead} className="about-lead" />

            <motion.div className="about-body" {...fadeUp} transition={{ duration: 0.8, ease }}>
              <p>
                I have hands-on experience developing <em>Next.js and React projects</em> using TanStack Query, Tailwind CSS, and shadcn/ui, delivering scalable and high-performance interfaces.
              </p>
              <p>
                I&apos;ve integrated <em>Masterpass and other payment infrastructures</em> to create secure and seamless checkout experiences.
              </p>
              <p>
                My expertise also includes building <em>real-time analytics dashboards</em>, implementing custom GTM event tracking, and optimizing application performance through Lighthouse audits.
              </p>
              <p>
                On the backend side, I have experience with <em>.NET and C# MVC</em>, allowing me to work across the full stack when needed.
              </p>
              <p className="about-body-wide">
                I value <em>clean, maintainable code</em>, effective teamwork, and continuous learning to deliver impactful digital experiences.
              </p>
            </motion.div>
          </div>

          <motion.div className="portrait" ref={portraitRef} style={reduceMotion ? undefined : { y: portraitY }}>
            <motion.div
              className="portrait-frame"
              initial={reduceMotion ? false : { clipPath: "inset(100% 0 0 0)" }}
              whileInView={{ clipPath: "inset(0% 0 0 0)" }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1] }}
              data-cursor
            >
              <motion.img
                src="/images/45763003.png"
                alt="Öznur Yılmaz"
                style={reduceMotion ? undefined : { scale: imageScale }}
              />
              <span className="portrait-tag">Based in Istanbul</span>
            </motion.div>
            <div className="portrait-offset" aria-hidden />
            <div className="rotating-badge" aria-hidden>
              <svg viewBox="0 0 120 120">
                <defs>
                  <path id="badge-circle" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0" />
                </defs>
                <text>
                  <textPath href="#badge-circle">FRONTEND ✦ FULL-STACK ✦ DEVELOPER ✦ </textPath>
                </text>
              </svg>
              <span className="rotating-badge-core">ÖY</span>
            </div>
          </motion.div>
        </div>

        <div className="stats-grid">
          {stats.map((stat, i) => (
            <motion.div key={stat.label} className="stat" {...fadeUp} transition={{ duration: 0.7, delay: i * 0.08, ease }}>
              <span className="stat-value">
                <CountUp to={stat.value} suffix={stat.suffix} />
              </span>
              <span className="stat-label">{stat.label}</span>
            </motion.div>
          ))}
        </div>

        <div className="skills-header">
          <motion.h3 className="skills-title" {...fadeUp} transition={{ duration: 0.7, ease }}>
            Technical skills <span>/ toolbox</span>
          </motion.h3>
          <motion.p className="skills-sub" {...fadeUp} transition={{ duration: 0.7, delay: 0.1, ease }}>
            Hover the cards — everything I reach for when turning ideas into products.
          </motion.p>
        </div>

        <div className="skills-bento">
          {skillCategories.map((category, index) => (
            <motion.div
              key={category.title}
              className={`bento-cell bento-${index}`}
              {...fadeUp}
              transition={{ duration: 0.7, delay: (index % 4) * 0.07, ease }}
            >
              <SpotlightCard className="skill-card">
                <div className="skill-card-top">
                  <span className="skill-icon">
                    <category.icon size={18} />
                  </span>
                  <span className="skill-number">{String(index + 1).padStart(2, "0")}</span>
                </div>
                <h4>{category.title}</h4>
                <ul>
                  {category.skills.map((skill) => (
                    <li key={skill}>{skill}</li>
                  ))}
                </ul>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>

        <motion.div className="primary-tech" {...fadeUp} transition={{ duration: 0.7, ease }}>
          <span className="primary-tech-label">Primary technologies</span>
          <div className="primary-tech-list">
            {primaryTech.map((tech, i) => (
              <motion.span
                key={tech}
                className="tech-chip"
                initial={reduceMotion ? false : { opacity: 0, scale: 0.6 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.04, type: "spring", stiffness: 300, damping: 18 }}
                whileHover={reduceMotion ? undefined : { y: -4, rotate: i % 2 ? 3 : -3 }}
              >
                {tech}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
