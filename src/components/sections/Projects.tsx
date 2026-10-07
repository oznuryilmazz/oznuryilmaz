"use client";

import {
  motion,
  MotionValue,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { useRef } from "react";
import { Github, ArrowUpRight } from "lucide-react";
import SectionHeading from "@/components/fx/SectionHeading";
import Magnetic from "@/components/fx/Magnetic";

const projects = [
  {
    title: "AI Music Dashboard",
    description:
      "AI Music Dashboard is an intelligent and interactive music management platform designed to track audio analytics, playback statistics, and user behavior in real time. Built with modern web technologies, it offers a clean UI, responsive design, and seamless integration with audio engines like Howler.js. The dashboard makes it easy to monitor track performance, control playback, and visualize key metrics for a smooth and data-driven music experience.",
    tags: ["Next.js", "TypeScript", "React", "Cloudflare R2", "MUI Material", "Tailwind CSS"],
    github: "https://github.com/oznuryilmazz/ai-music-dashboard",
    demo: "https://panel.aimusic.com.tr/",
    desktopImage: "/images/darkmode_aimusic.png",
    mobileImage: "/images/light_mode_aimusic.png",
    category: "Dashboard · Product",
    hue: "#a78bfa",
  },
  {
    title: "Nexus Nil Architect",
    description:
      "Nexus Nil Architect is a modern and elegant architecture website designed to showcase projects, introduce the team, and provide seamless contact options. Built with Next.js, React, Tailwind CSS, and Framer Motion, it delivers a visually refined and responsive user experience. Featuring real project images, smooth animations, and integrated Google Maps, it serves as a professional digital presence for an architecture firm.",
    tags: ["Next.js", "React", "Tailwind CSS", "Framer Motion", "Responsive Design"],
    github: "https://github.com/oznuryilmazz/nexus-nil-architect",
    demo: "https://nexusnilarch.com",
    desktopImage: "/images/nexus-desktop.jpeg",
    mobileImage: "/images/mobile-nexus.jpeg",
    category: "Website · Architecture",
    hue: "#7dd3fc",
  },
];

type Project = (typeof projects)[number];

const Projects = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start start", "end end"] });

  return (
    <section id="projects" className="section-pad px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <SectionHeading index="03" label="Selected work" title="Things I've shipped." />

        <div className="project-stack" ref={containerRef}>
          {projects.map((project, index) => (
            <ProjectCard
              key={project.title}
              project={project}
              index={index}
              total={projects.length}
              progress={scrollYProgress}
            />
          ))}
        </div>

        <motion.div
          className="projects-more"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p>More experiments, side projects and code live on GitHub.</p>
          <Magnetic>
            <a href="https://github.com/oznuryilmazz" target="_blank" rel="noopener noreferrer" className="outline-button">
              <Github size={17} />
              <span>View more on GitHub</span>
              <ArrowUpRight size={16} />
            </a>
          </Magnetic>
        </motion.div>
      </div>
    </section>
  );
};

const ProjectCard = ({
  project,
  index,
  total,
  progress,
}: {
  project: Project;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) => {
  const reduceMotion = useReducedMotion();
  // Earlier cards shrink and dim as later ones stack over them
  const targetScale = 1 - (total - 1 - index) * 0.05;
  const scale = useTransform(progress, [index / total, 1], [1, targetScale]);
  const dim = useTransform(progress, [index / total, 1], [0, (total - 1 - index) * 0.35]);

  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const rotateX = useSpring(useTransform(py, [-0.5, 0.5], [6, -6]), { stiffness: 150, damping: 20 });
  const rotateY = useSpring(useTransform(px, [-0.5, 0.5], [-8, 8]), { stiffness: 150, damping: 20 });
  const phoneY = useSpring(useTransform(py, [-0.5, 0.5], [-14, 14]), { stiffness: 150, damping: 20 });

  const onMove = (e: React.PointerEvent<HTMLElement>) => {
    if (reduceMotion || e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - rect.left) / rect.width - 0.5);
    py.set((e.clientY - rect.top) / rect.height - 0.5);
  };
  const onLeave = () => {
    px.set(0);
    py.set(0);
  };

  return (
    <div className="project-sticky" style={{ top: `calc(6.5rem + ${index * 1.75}rem)` }}>
      <motion.article
        className="project-card"
        style={{ scale: reduceMotion ? 1 : scale, "--project-hue": project.hue } as never}
        initial={reduceMotion ? false : { opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      >
        <motion.div className="project-dim" style={{ opacity: reduceMotion ? 0 : dim }} aria-hidden />

        <div className="project-info">
          <div className="project-meta">
            <span className="project-number">{String(index + 1).padStart(2, "0")}</span>
            <span>{project.category}</span>
          </div>
          <h3 className="project-title">{project.title}</h3>
          <p className="project-description">{project.description}</p>
          <div className="project-tags">
            {project.tags.map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>
          <div className="project-actions">
            <a href={project.demo} target="_blank" rel="noopener noreferrer" className="project-demo">
              <span>Live Demo</span>
              <ArrowUpRight size={16} />
            </a>
            <a href={project.github} target="_blank" rel="noopener noreferrer" className="project-code">
              <Github size={16} />
              <span>Code</span>
            </a>
          </div>
        </div>

        <a
          className="project-visual"
          href={project.demo}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open ${project.title} live demo`}
          data-cursor-label="Visit ↗"
          onPointerMove={onMove}
          onPointerLeave={onLeave}
        >
          <motion.div className="project-visual-inner" style={{ rotateX, rotateY }}>
            <div className="browser">
              <div className="browser-bar">
                <i /><i /><i />
                <span>{project.demo.replace(/^https?:\/\//, "").replace(/\/$/, "")}</span>
              </div>
              <div className="browser-screen">
                <img src={project.desktopImage} alt={`${project.title} desktop view`} loading="lazy" />
              </div>
            </div>
            <motion.div className="phone" style={{ y: phoneY }}>
              <img src={project.mobileImage} alt={`${project.title} mobile view`} loading="lazy" />
            </motion.div>
          </motion.div>
        </a>
      </motion.article>
    </div>
  );
};

export default Projects;
