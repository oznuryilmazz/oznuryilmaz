"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";
import { ArrowUpRight, Github } from "lucide-react";
import { useLang } from "@/components/LangProvider";
import LiveTimeline from "@/components/projects/LiveTimeline";
import projects from "@/data/projects.json";
import { fill } from "@/i18n/text";

type Project = (typeof projects)[number];

const Projects = () => {
  const { t } = useLang();
  return (
    <section id="projects" className="projects">
      <div className="shell projects-head">
        <h2 className="title">{t.projects.title}</h2>
        <a href="https://github.com/oznuryilmazz" target="_blank" rel="noopener noreferrer" className="button-ghost">
          <Github size={18} />
          {t.projects.more}
        </a>
      </div>
      <div className="stack">
        {projects.map((project, i) => (
          <ProjectCard key={project.slug} project={project} index={i} />
        ))}
      </div>
    </section>
  );
};

/** Cards stick to the top and shrink back as the next one slides over them. */
const ProjectCard = ({ project, index }: { project: Project; index: number }) => {
  const { t } = useLang();
  const { kind, description } = t.projects.items[project.slug] ?? project;
  const name = { name: project.title };
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const last = index === projects.length - 1;
  const scale = useTransform(scrollYProgress, [0, 1], [1, reduce || last ? 1 : 0.9]);

  // Offline sites link to their source instead, so visitors never land on a dead page.
  const href = project.live ? project.demo : project.github || undefined;
  const isGif = /\.gif$/i.test(project.preview);
  const play = () => {
    if (!reduce) videoRef.current?.play().catch(() => {});
  };
  const pause = () => videoRef.current?.pause();
  // Private projects have nowhere to link to, and the live panel has its own buttons.
  const linked = href && !project.widget;
  const Visual = linked ? "a" : "div";
  const link = linked && {
    href,
    target: "_blank",
    rel: "noopener noreferrer",
    "aria-label": fill(project.live ? t.projects.open : t.projects.viewSource, name),
  };

  return (
    <div className="stack-slot" ref={ref}>
      <motion.article className="project" style={{ scale }}>
        <div className="project-info">
          <h3>{project.title}</h3>
          <p className="project-kind">{kind}</p>
          <p>{description}</p>
          <ul className="chips" aria-label={t.projects.builtWith}>
            {project.tags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
          {href && (
            <div className="project-actions">
              {project.live && (
                <a href={project.demo} target="_blank" rel="noopener noreferrer" className="button-solid">
                  {t.projects.visit}
                  <ArrowUpRight size={18} />
                </a>
              )}
              {project.github && (
                <a href={project.github} target="_blank" rel="noopener noreferrer" className="button-ghost">
                  <Github size={18} />
                  {t.projects.source}
                </a>
              )}
            </div>
          )}
        </div>

        <Visual className="project-visual" {...link} onPointerEnter={play} onPointerLeave={pause} onFocus={play} onBlur={pause}>
          <div className="screen">
            {/* Tall captures scroll through the whole page on hover, or as you scroll by on touch. */}
            {project.widget === "timeline" ? (
              <LiveTimeline />
            ) : (
              <Image
                className="screen-page"
                src={project.desktopImage}
                alt={fill(t.projects.desktop, name)}
                width={1440}
                height={736}
                sizes="(max-width: 960px) 90vw, 58vw"
              />
            )}
            {project.preview &&
              (isGif ? (
                <img className="screen-preview" src={project.preview} alt="" aria-hidden loading="lazy" />
              ) : (
                <video ref={videoRef} className="screen-preview" src={project.preview} muted loop playsInline preload="none" aria-hidden />
              ))}
          </div>
          {project.mobileImage && (
            <div className="phone max-[960px]:-bottom-2!">
              <Image
                className="screen-page"
                src={project.mobileImage}
                alt={fill(t.projects.mobile, name)}
                width={390}
                height={780}
                sizes="20vw"
              />
            </div>
          )}
        </Visual>
      </motion.article>
    </div>
  );
};

export default Projects;
