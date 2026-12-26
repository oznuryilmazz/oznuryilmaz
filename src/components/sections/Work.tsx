"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Plus } from "lucide-react";
import { useState } from "react";
import { useLang } from "@/components/LangProvider";
import type { Copy } from "@/i18n";
import { count } from "@/i18n/text";

const experiences = [
  {
    period: "Jun 2026 – Present",
    from: 2026.42,
    to: null,
    duration: "",
    since: "2026-06",
    company: "Sanalogi",
    role: "Senior Frontend Developer",
    type: "",
    location: "",
    tech: "Vue 3 / React / Next.js / TypeScript",
    responsibilities: [
      "Developed a production-grade multi-tenant SaaS admin panel and a multilingual, SEO-focused public website for travel agencies.",
      "Built business-critical workflows covering tour, hotel, reservation, customer, campaign, accounting, payment, flight and checkout operations.",
      "Implemented JWT authentication, RBAC, feature flags, SSR, i18n, server-side validation, reusable component architecture, map integrations and REST API integrations.",
      "Developed and maintained a multi-tenant SaaS platform for tour operators, travel agencies and Hajj/Umrah companies using Vue 3, TypeScript, PrimeVue, Vuex and Vite.",
      "Built complex accounting, tour management, customer, passport, Hajj/Umrah, sales channel, SEO and operational workflows.",
      "Contributed to the Vue 2 to Vue 3 migration with reusable components, business validations, automated testing, frontend observability and security improvements.",
      "Developed frontend applications for a multi-channel visa and travel platform serving consumers, dealers, sub-dealers and super-admin operations.",
      "Built end-to-end workflows covering document submission, FX-locked quotations, payment processing, supplier submission and result delivery.",
      "Developed dealer and white-label platforms, credit ledger, invoicing and operational workflows, integrating React, Next.js, Go APIs, Redis, object storage, payments, notifications and Kubernetes.",
    ],
    skills: ["Vue 3", "React", "Next.js", "TypeScript", "PrimeVue", "Vuex", "Vite", "JWT & RBAC", "SSR", "i18n"],
  },
  {
    period: "Dec 2025 – Mar 2026",
    from: 2025.92,
    to: 2026.25,
    duration: "4 mos",
    company: "Dedecta",
    role: "Senior Frontend Developer",
    type: "Project-based",
    location: "",
    tech: "Svelte / Highcharts / Cloudflare",
    responsibilities: [
      "Built a complete analytics dashboard from scratch, delivering real-time reporting for 10+ business metrics and reducing manual reporting effort by about 40%.",
      "Implemented the dashboard with Highcharts: API usage charts, platform donut gauges, system status heatmaps, top engagement content and connected accounts.",
      "Integrated Turkish and English with svelte-i18n, including locale persistence and Highcharts language sync in the profile modal.",
      "Implemented an API integration layer using OpenAPI and Hey API, with authentication, login and session management for secure backend communication.",
      "Configured deployment for Cloudflare (adapter-cloudflare) and component documentation with Storybook.",
      "Maintained code quality with TypeScript, ESLint, Prettier and clear separation between routes, stores and shared components.",
    ],
    skills: ["Svelte", "TypeScript", "Highcharts", "OpenAPI", "Hey API", "Storybook", "Cloudflare", "i18n"],
  },
  {
    period: "Feb 2024 – Nov 2025",
    from: 2024.08,
    to: 2025.92,
    duration: "1 yr 10 mos",
    company: "Alışgidiş.com",
    role: "Senior Frontend Developer",
    type: "Full-time, hybrid",
    location: "Istanbul, Turkey",
    tech: "Next.js / TanStack Query / Tailwind CSS / shadcn/ui",
    responsibilities: [
      "Integrated Masterpass and payment infrastructure for secure and seamless checkout experiences.",
      "Developed and maintained three production-grade Next.js applications using TanStack Query, Tailwind CSS, and shadcn/ui.",
      "Built and delivered a complete analytics dashboard from scratch, implementing real-time data visualizations and reports.",
      "Implemented custom event tracking via Google Tag Manager (GTM) — responsible for defining the data layer and ensuring accurate analytics.",
      "Worked on a large-scale e-commerce platform as part of a 6-person frontend team, focusing on scalability and maintainability.",
      "Collaborated with UX/UI designers to translate Figma designs into responsive, accessible, and pixel-perfect components.",
      "Utilized TanStack Query for advanced caching and efficient data fetching strategies across multiple projects.",
      "Contributed to overall code quality through code reviews, consistent component architecture, and reusable design patterns.",
      "Followed Agile workflows, participating in daily stand-ups, sprint planning, and issue tracking via Jira.",
      "Optimized performance and accessibility, achieving high Lighthouse scores through continuous audits and best practices.",
    ],
    skills: ["React.js", "Next.js", "TanStack Query", "shadcn/ui", "Tailwind CSS", "Google Tag Manager", "Figma", "Jira"],
  },
  {
    period: "Jul 2022 – Feb 2024",
    from: 2022.50,
    to: 2024.08,
    duration: "1 yr 8 mos",
    company: "Frostline Games",
    role: "Frontend Developer",
    type: "Full-time, on-site",
    location: "Istanbul, Turkey",
    tech: "React.js / .NET / MSSQL",
    responsibilities: [
      "New game support ticket system (Dashboard & Website) has been developed with RESTful APIs, React Hooks, Context and React design patterns.",
      "Played a key role in modernising components of an React.js-based dashboard application using HTML, CSS, and JavaScript.",
      "Delivered an array of features leveraging React.js/Javascript, React Hooks, Context, and other React.js design patterns, enhancing the application's usability and efficiency.",
      "In the React.js project, Auth functions and pages were developed to log in to the system. While doing this, RESTful API's, Bearer and JWT Token were used.",
      "Started to develop MOBA game dashboard and website.",
      "Developed Game & Website Backend with .NET and database is MSSQL.",
      "Called RESTful API's with axios library in the frontend.",
      "Using Git in professional workspace, including branching and merging strategies.",
    ],
    skills: ["React.js", "JavaScript", "ASP.NET MVC", ".NET", "Microsoft SQL Server", "REST APIs", "CSS", "HTML"],
  },
  {
    period: "Jan 2021 – Jul 2022",
    from: 2021.00,
    to: 2022.58,
    duration: "1 yr 7 mos",
    company: "Marmara Üniversitesi",
    role: "Software Engineer Intern",
    type: "Part-time, remote",
    location: "Istanbul, Turkey",
    tech: "JavaScript / ASP.NET MVC / HTML / CSS",
    responsibilities: [
      "New university website (Dashboard & Website) has been developed with using HTML, CSS, and JavaScript.",
      "Bugs are fixed in main website and javascript animations added to main website.",
      "Database design patterns is developed and documented with well code and clean structure.",
      "A system that scores how original the documentation prepared by students is after uploading it to the system was developed with ASP .NET MVC.",
      "Using Git in professional workspace, including branching and merging strategies.",
    ],
    skills: ["JavaScript", "CSS", "HTML", "Visual Studio", "ASP.NET MVC", "Git"],
  },
  {
    period: "Dec 2021 – Feb 2022",
    from: 2021.92,
    to: 2022.17,
    duration: "3 mos",
    company: "TrustFi Network",
    role: "UI Designer",
    type: "Full-time, remote",
    location: "Hong Kong SAR, China",
    tech: "UI/UX Design / Social Media",
    responsibilities: [
      "Created social media posts about crypto coins.",
      "Created UI design of one of crypto game website.",
      "Managed social media channels like Telegram.",
    ],
    skills: ["User Interface Design", "Team Management", "Social Media Graphic Design"],
  },
  {
    period: "May 2021 – Jul 2021",
    from: 2021.33,
    to: 2021.58,
    duration: "3 mos",
    company: "echonos",
    role: "Junior Software Developer",
    type: "Full-time",
    location: "",
    tech: "Angular / .NET / Azure",
    responsibilities: [
      "Played a key role in modernising components of an Angular-based dashboard application using HTML, CSS, and JavaScript.",
      "Bugs are fixed in dashboard written by Angular.",
      "Bugs are fixed in backend written by .NET.",
      "Created dashboard analyse documentation about new features and usability and efficiency.",
      "Using Git in professional workspace, including branching and merging strategies.",
    ],
    skills: ["AngularJS", "ASP.NET MVC", ".NET Core", "Azure DevOps", "Angular Material", "Front-End Design"],
  },
  {
    period: "Sep 2019 – Jan 2021",
    from: 2019.67,
    to: 2021.08,
    duration: "1 yr 5 mos",
    company: "El Yapım Reklam ve Danışmanlık Ajansı",
    role: "Web Designer",
    type: "Full-time",
    location: "",
    tech: "WordPress / PHP / MySQL",
    responsibilities: [
      "Have developed using PHP, WordPress, CSS, HTML 4 E-commerce website – 5 Software – 30+ Business website.",
      "Learning Adobe apps and done many social media posts.",
      "Used WordPress Elementor in most for editor.",
      "Connected website and database (MySQL).",
    ],
    skills: ["WordPress", "PHP", "MySQL", "Adobe Photoshop", "Adobe Illustrator", "cPanel", "UI/UX"],
  },
  {
    period: "Jun 2017 – Sep 2017",
    from: 2017.42,
    to: 2017.75,
    duration: "4 mos",
    company: "Acarnet",
    role: "Web Designer",
    type: "Internship",
    location: "Istanbul, Turkey",
    tech: "PHP / HTML / SQL / CSS",
    responsibilities: [
      "Have learned PHP, HTML, SQL, CSS scripting languages.",
      "First professional experience in web development.",
    ],
    skills: ["PHP", "HTML", "SQL", "CSS"],
  },
];

/** Live duration for the current role, e.g. "2 yrs 10 mos". */
const durationSince = (ym: string, t: Copy["work"]) => {
  const [y, m] = ym.split("-").map(Number);
  const now = new Date();
  const months = (now.getFullYear() - y) * 12 + (now.getMonth() + 1 - m) + 1;
  const yrs = Math.floor(months / 12);
  const mos = months % 12;
  return [yrs && count(yrs, t.years), mos && count(mos, t.months)].filter(Boolean).join(" ");
};

const START = 2017;
const NOW = new Date().getFullYear() + (new Date().getMonth() + 1) / 12;
const END = Math.ceil(NOW);
const years = Array.from({ length: END - START }, (_, i) => START + i);
const pct = (year: number) => ((year - START) / (END - START)) * 100;

const ease = [0.22, 1, 0.36, 1] as const;

const Work = () => {
  const t = useLang().t.work;
  const reduce = useReducedMotion();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="experience" className="work">
      <div className="shell">
        <h2 className="title">{t.title}</h2>
        <p className="lead work-lead">
          {t.lead}
        </p>

        <div className="career">
          <div className="career-years" aria-hidden>
            {years.map((y) => (
              <span key={y} style={{ left: `${pct(y)}%` }}>
                {y}
              </span>
            ))}
          </div>
          <ol>
            {experiences.map((base, index) => {
              // The texts above are the English ones; other languages replace what differs.
              const exp = { ...base, ...t.jobs[index] };
              const isOpen = openIndex === index;
              const panelId = `exp-panel-${index}`;
              const left = pct(exp.from);
              return (
                <li key={exp.company} className={isOpen ? "is-open" : undefined}>
                  <h3>
                    <button onClick={() => setOpenIndex(isOpen ? null : index)} aria-expanded={isOpen} aria-controls={panelId}>
                      <span className="career-who">
                        <span className="career-company">{exp.company}</span>
                        <span className="career-role">{exp.role}</span>
                      </span>
                      <span className="career-track">
                        <motion.span
                          className="career-bar"
                          style={{ left: `${left}%`, width: `${pct(exp.to ?? NOW) - left}%` }}
                          suppressHydrationWarning
                          initial={reduce ? false : { scaleX: 0 }}
                          whileInView={{ scaleX: 1 }}
                          viewport={{ once: true, margin: "0px 0px -12% 0px" }}
                          transition={{ duration: 0.9, ease }}
                        />
                      </span>
                      <span className="career-when">
                        {exp.period}
                        <small suppressHydrationWarning>
                          {"since" in exp && exp.since ? durationSince(exp.since, t) : exp.duration}
                        </small>
                      </span>
                      <Plus size={20} className="career-toggle" aria-hidden />
                    </button>
                  </h3>

                  {/* Always rendered so every role's details are crawlable; collapsed rows are inert. */}
                  <motion.div
                    id={panelId}
                    className="career-body"
                    initial={false}
                    animate={{ height: isOpen ? "auto" : 0 }}
                    transition={{ duration: reduce ? 0 : 0.5, ease }}
                    inert={!isOpen}
                  >
                    <div className="career-detail">
                      {exp.type && (
                        <p className="career-meta">{[exp.type, exp.location].filter(Boolean).join(", ")}</p>
                      )}
                      <ul className="career-list">
                        {exp.responsibilities.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                      <ul className="chips" aria-label={t.skills}>
                        {exp.skills.map((skill) => (
                          <li key={skill}>{skill}</li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
};

export default Work;
