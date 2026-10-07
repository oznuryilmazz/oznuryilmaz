"use client";

import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { useRef, useState } from "react";
import { Plus } from "lucide-react";
import SectionHeading from "@/components/fx/SectionHeading";
import CountUp from "@/components/fx/CountUp";

const experiences = [
  {
    period: "Şub 2024 - Halen",
    duration: "1 yıl 11 ay",
    company: "Alışgidiş.com",
    role: "Senior Frontend Developer",
    type: "Tam zamanlı · Hibrit",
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
    period: "Tem 2022 - Şub 2024",
    duration: "1 yıl 8 ay",
    company: "Frostline Games",
    role: "Frontend Developer",
    type: "Tam zamanlı · Ofisten",
    location: "İstanbul, Türkiye",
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
    period: "Oca 2021 - Tem 2022",
    duration: "1 yıl 7 ay",
    company: "Marmara Üniversitesi",
    role: "Software Engineer Intern",
    type: "Yarı zamanlı · Uzaktan",
    location: "İstanbul, Türkiye",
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
    period: "Ara 2021 - Şub 2022",
    duration: "3 ay",
    company: "TrustFi Network",
    role: "UI Designer",
    type: "Tam zamanlı · Uzaktan",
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
    period: "May 2021 - Tem 2021",
    duration: "3 ay",
    company: "echonos",
    role: "Junior Software Developer",
    type: "Tam zamanlı",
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
    period: "Eyl 2019 - Oca 2021",
    duration: "1 yıl 5 ay",
    company: "El Yapım Reklam ve Danışmanlık Ajansı",
    role: "Web Designer",
    type: "Tam zamanlı",
    location: "",
    tech: "WordPress / PHP / MySQL",
    responsibilities: [
      "Have developed using PHP, WordPress, CSS, HTML 4 E-commerce website - 5 Software - 30+ Business website.",
      "Learning Adobe apps and done many social media posts.",
      "Used WordPress Elementor in most for editor.",
      "Connected website and database (MySQL).",
    ],
    skills: ["WordPress", "PHP", "MySQL", "Adobe Photoshop", "Adobe Illustrator", "cPanel", "UI/UX"],
  },
  {
    period: "Haz 2017 - Eyl 2017",
    duration: "4 ay",
    company: "Acarnet",
    role: "Web Designer",
    type: "Stajyer",
    location: "İstanbul, Türkiye",
    tech: "PHP / HTML / SQL / CSS",
    responsibilities: [
      "Have learned PHP, HTML, SQL, CSS scripting languages.",
      "First professional experience in web development.",
    ],
    skills: ["PHP", "HTML", "SQL", "CSS"],
  },
];

const ease = [0.22, 1, 0.36, 1] as const;

const Work = () => {
  const reduceMotion = useReducedMotion();
  const timelineRef = useRef<HTMLDivElement>(null);
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const { scrollYProgress } = useScroll({ target: timelineRef, offset: ["start 70%", "end 60%"] });
  const lineScale = useSpring(scrollYProgress, { stiffness: 90, damping: 25 });

  return (
    <section id="experience" className="section-pad px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <SectionHeading index="02" label="Experience" title="Where I've been building." align="right" />

        <div className="timeline" ref={timelineRef}>
          <div className="timeline-track" aria-hidden>
            <motion.span style={{ scaleY: reduceMotion ? 1 : lineScale }} />
          </div>

          <ol>

          {experiences.map((exp, index) => {
            const isOpen = openIndex === index;
            return (
              <motion.li
                key={exp.company}
                className={`timeline-item ${isOpen ? "is-open" : ""}`}
                initial={reduceMotion ? false : { opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.7, ease }}
              >
                <motion.span
                  className="timeline-dot"
                  initial={reduceMotion ? false : { scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ margin: "-45% 0px -45% 0px" }}
                  transition={{ type: "spring", stiffness: 400, damping: 15 }}
                  aria-hidden
                />

                <button
                  className="timeline-head"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  aria-expanded={isOpen}
                >
                  <span className="timeline-period">
                    {exp.period}
                    <small>{exp.duration}</small>
                  </span>
                  <span className="timeline-company">
                    {exp.company}
                    <small>
                      {exp.type}
                      {exp.location && ` · ${exp.location}`}
                    </small>
                  </span>
                  <span className="timeline-role">
                    {exp.role}
                    <small>{exp.tech}</small>
                  </span>
                  <motion.span className="timeline-toggle" animate={{ rotate: isOpen ? 45 : 0 }} aria-hidden>
                    <Plus size={18} />
                  </motion.span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      className="timeline-body"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.5, ease }}
                    >
                      <ul className="timeline-list">
                        {exp.responsibilities.map((item, i) => (
                          <motion.li
                            key={i}
                            initial={{ opacity: 0, x: -12 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.1 + i * 0.03 }}
                          >
                            {item}
                          </motion.li>
                        ))}
                      </ul>
                      <div className="timeline-skills">
                        {exp.skills.map((skill) => (
                          <span key={skill}>{skill}</span>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.li>
            );
          })}
          </ol>
        </div>

        <motion.div
          className="total-experience"
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease }}
        >
          <span>Toplam deneyim</span>
          <strong>
            <CountUp to={5} suffix="+" /> yıl
          </strong>
        </motion.div>
      </div>
    </section>
  );
};

export default Work;
