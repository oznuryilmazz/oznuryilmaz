"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";
import { ArrowUpRight, Github } from "lucide-react";
import LiveTimeline from "@/components/projects/LiveTimeline";
import projects from "@/data/projects.json";

type Project = (typeof projects)[number];

const Projects = () => (
  <section id="projects" className="projects">
    <div className="shell projects-head">
      <h2 className="title">My projects.</h2>
      <a href="https://github.com/oznuryilmazz" target="_blank" rel="noopener noreferrer" className="button-ghost">
        <Github size={18} />
        More on GitHub
      </a>
    </div>
    <div className="stack">
      {projects.map((project, i) => (
        <ProjectCard key={project.slug} project={project} index={i} />
      ))}
    </div>
  </section>
);

/** Cards stick to the top and shrink back as the next one slides over them. */
const ProjectCard = ({ project, index }: { project: Project; index: number }) => {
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
    "aria-label": project.live ? `Open ${project.title}` : `View ${project.title} source code`,
  };

  return (
    <div className="stack-slot" ref={ref}>
      <motion.article className="project" style={{ scale }}>
        <div className="project-info">
          <h3>{project.title}</h3>
          <p className="project-kind">{project.kind}</p>
          <p>{project.description}</p>
          <ul className="chips" aria-label="Built with">
            {project.tags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
          {href && (
            <div className="project-actions">
              {project.live && (
                <a href={project.demo} target="_blank" rel="noopener noreferrer" className="button-solid">
                  Visit site
                  <ArrowUpRight size={18} />
                </a>
              )}
              {project.github && (
                <a href={project.github} target="_blank" rel="noopener noreferrer" className="button-ghost">
                  <Github size={18} />
                  Source code
                </a>
              )}
            </div>
          )}
        </div>

        <Visual
          className="project-visual"
          {...link}
          onPointerEnter={play}
          onPointerLeave={pause}
          onFocus={play}
          onBlur={pause}
        >
          <div className="screen">
            {/* Tall captures scroll through the whole page on hover, or as you scroll by on touch. */}
            {project.widget === "timeline" ? (
              <LiveTimeline />
            ) : (
              <Image
                className="screen-page"
                src={project.desktopImage}
                alt={`${project.title}, desktop view`}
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
              <Image className="screen-page" src={project.mobileImage} alt={`${project.title}, mobile view`} width={390} height={780} sizes="20vw" />
            </div>
          )}
        </Visual>
      </motion.article>
    </div>
  );
};

export default Projects;
