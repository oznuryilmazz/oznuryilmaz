"use client";

import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  Braces,
  Check,
  Code2,
  Github,
  Linkedin,
  Mail,
  Sparkles,
} from "lucide-react";
import { Fragment, useEffect, useRef, useState } from "react";
import { useIntro } from "@/components/fx/IntroProvider";
import Magnetic from "@/components/fx/Magnetic";

const stack = ["Next.js", "React", "TypeScript", "TanStack Query", ".NET"];
const rotatingWords = ["beautifully.", "accessibly.", "blazing fast.", "with care."];
const ease = [0.22, 1, 0.36, 1] as const;

const codeLines: React.ReactNode[] = [
  <><span className="code-purple">const</span> <span className="code-blue">developer</span> = {"{"}</>,
  <span className="code-indent"><span className="code-pink">name</span>: <span className="code-green">&quot;Öznur Yılmaz&quot;</span>,</span>,
  <span className="code-indent"><span className="code-pink">role</span>: <span className="code-green">&quot;Senior Frontend Dev&quot;</span>,</span>,
  <span className="code-indent"><span className="code-pink">focus</span>: [</span>,
  <span className="code-indent code-indent-more"><span className="code-green">&quot;beautiful interfaces&quot;</span>,</span>,
  <span className="code-indent code-indent-more"><span className="code-green">&quot;serious engineering&quot;</span>,</span>,
  <span className="code-indent">],</span>,
  <span className="code-indent"><span className="code-pink">fullStack</span>: <span className="code-orange">true</span>,</span>,
  <>{"}"};</>,
];

const Hero = () => {
  const reduceMotion = useReducedMotion();
  const { introDone } = useIntro();
  const sectionRef = useRef<HTMLElement>(null);
  const [wordIndex, setWordIndex] = useState(0);

  // Pointer-driven tilt for the code window
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const rotateX = useSpring(useTransform(py, [-0.5, 0.5], [9, -9]), { stiffness: 120, damping: 18 });
  const rotateY = useSpring(useTransform(px, [-0.5, 0.5], [-12, 12]), { stiffness: 120, damping: 18 });
  const noteX = useSpring(useTransform(px, [-0.5, 0.5], [-26, 26]), { stiffness: 90, damping: 20 });
  const noteY = useSpring(useTransform(py, [-0.5, 0.5], [-20, 20]), { stiffness: 90, damping: 20 });
  const noteXInverse = useTransform(noteX, (v) => -v);
  const noteYInverse = useTransform(noteY, (v) => -v);
  const glowX = useSpring(useTransform(px, [-0.5, 0.5], [-60, 60]), { stiffness: 60, damping: 20 });
  const glowY = useSpring(useTransform(py, [-0.5, 0.5], [-60, 60]), { stiffness: 60, damping: 20 });

  // Content drifts and fades as the hero scrolls away
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });
  const copyY = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const visualY = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  useEffect(() => {
    if (!introDone || reduceMotion) return;
    const id = setInterval(() => setWordIndex((i) => (i + 1) % rotatingWords.length), 2600);
    return () => clearInterval(id);
  }, [introDone, reduceMotion]);

  const onPointerMove = (e: React.PointerEvent) => {
    if (reduceMotion || e.pointerType !== "mouse") return;
    px.set(e.clientX / window.innerWidth - 0.5);
    py.set(e.clientY / window.innerHeight - 0.5);
  };

  const show = introDone ? "show" : "hidden";
  const rise = (delay: number) => ({
    hidden: reduceMotion ? {} : { opacity: 0, y: 24 },
    show: { opacity: 1, y: 0, transition: { duration: 0.8, delay, ease } },
  });

  return (
    <section
      id="home"
      ref={sectionRef}
      className="hero-section relative px-6 pb-20 pt-32 md:px-12 md:pt-40"
      onPointerMove={onPointerMove}
    >
      <div className="hero-aurora" aria-hidden>
        <span className="aurora aurora-one" />
        <span className="aurora aurora-two" />
        <span className="aurora aurora-three" />
      </div>

      <div className="hero-grid max-w-7xl mx-auto">
        <motion.div className="hero-copy relative z-10" style={reduceMotion ? undefined : { y: copyY, opacity: fade }}>
          <motion.div className="hero-kicker" initial="hidden" animate={show} variants={rise(0.05)}>
            <span className="status-dot" />
            <span>ISTANBUL, TR</span>
            <span className="hero-kicker-divider">/</span>
            <span>CRAFTING FOR THE WEB</span>
          </motion.div>

          <motion.p className="hero-eyebrow" initial="hidden" animate={show} variants={rise(0.15)}>
            Senior frontend developer
          </motion.p>

          <h1 className="hero-title" aria-label={`I build the web ${rotatingWords[0]}`}>
            {[["I", "build"], ["the", "web"]].map((line, lineIndex) => (
              <span className="hero-title-line" key={lineIndex} aria-hidden>
                {line.map((word, wordI) => (
                  <Fragment key={word}>
                    <span className="reveal-mask">
                      <motion.span
                        className={`reveal-word ${lineIndex === 1 ? "hero-title-accent" : ""}`}
                        initial={reduceMotion ? false : { y: "115%", rotate: 6 }}
                        animate={introDone ? { y: 0, rotate: 0 } : undefined}
                        transition={{ duration: 1, delay: 0.2 + (lineIndex * 2 + wordI) * 0.08, ease }}
                      >
                        {word}
                      </motion.span>
                    </span>
                    {wordI < line.length - 1 && " "}
                  </Fragment>
                ))}
                {lineIndex === 1 && (
                  <motion.span
                    className="hero-title-period"
                    initial={reduceMotion ? false : { scale: 0 }}
                    animate={introDone ? { scale: 1 } : undefined}
                    transition={{ delay: 0.75, type: "spring", stiffness: 400, damping: 12 }}
                  >
                    .
                  </motion.span>
                )}
              </span>
            ))}
            <span className="hero-title-outline reveal-mask" aria-hidden>
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={rotatingWords[wordIndex]}
                  className="reveal-word"
                  initial={{ y: "110%" }}
                  animate={introDone || reduceMotion ? { y: 0 } : { y: "110%" }}
                  exit={{ y: "-110%" }}
                  transition={{ duration: 0.6, delay: introDone && wordIndex === 0 ? 0.6 : 0, ease }}
                >
                  {rotatingWords[wordIndex]}
                </motion.span>
              </AnimatePresence>
            </span>
          </h1>

          <motion.p className="hero-description" initial="hidden" animate={show} variants={rise(0.55)}>
            I’m <strong>Öznur Yılmaz</strong> — a frontend-focused full-stack
            developer turning complex ideas into thoughtful, fast, and
            delightfully usable digital products.
          </motion.p>

          <motion.div className="hero-actions" initial="hidden" animate={show} variants={rise(0.65)}>
            <Magnetic>
              <a href="#projects" className="hero-primary-button">
                <span className="button-label"><span data-text="Explore my work">Explore my work</span></span>
                <span className="button-icon"><ArrowUpRight size={17} /></span>
              </a>
            </Magnetic>
            <a href="#contact" className="hero-secondary-link">
              Let’s talk <ArrowDown size={15} />
            </a>
          </motion.div>

          <motion.div className="hero-socials" aria-label="Social links" initial="hidden" animate={show} variants={rise(0.75)}>
            {[
              { href: "https://github.com/oznuryilmazz", label: "GitHub", icon: Github },
              { href: "https://www.linkedin.com/in/oznuryilmazz/", label: "LinkedIn", icon: Linkedin },
              { href: "mailto:yilmazoznur53@gmail.com", label: "Email", icon: Mail },
            ].map(({ href, label, icon: Icon }) => (
              <Magnetic key={label} strength={0.5}>
                <a
                  href={href}
                  aria-label={label}
                  {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                >
                  <Icon size={17} />
                </a>
              </Magnetic>
            ))}
            <span className="hero-social-caption">Say hello</span>
          </motion.div>
        </motion.div>

        <motion.div
          className="hero-visual"
          style={reduceMotion ? undefined : { y: visualY }}
          initial={reduceMotion ? false : { opacity: 0, scale: 0.9 }}
          animate={introDone ? { opacity: 1, scale: 1 } : undefined}
          transition={{ duration: 1.1, delay: 0.3, ease }}
        >
          <motion.div
            className="orbit orbit-one"
            animate={reduceMotion ? undefined : { rotate: 360 }}
            transition={{ duration: 32, repeat: Infinity, ease: "linear" }}
          >
            <span className="orbit-satellite" />
          </motion.div>
          <motion.div
            className="orbit orbit-two"
            animate={reduceMotion ? undefined : { rotate: -360 }}
            transition={{ duration: 44, repeat: Infinity, ease: "linear" }}
          >
            <span className="orbit-satellite orbit-satellite-small" />
          </motion.div>
          <motion.div className="visual-glow" style={{ x: glowX, y: glowY }} />

          <motion.div className="code-window-wrap" style={{ rotateX, rotateY }}>
            <motion.div
              className="code-window"
              animate={reduceMotion ? undefined : { y: [0, -9, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            >
              <div className="code-window-bar">
                <div className="window-dots"><i /><i /><i /></div>
                <span className="window-file"><Code2 size={13} /> developer.tsx</span>
                <span className="window-status"><span /> LIVE</span>
              </div>
              <div className="code-content">
                {codeLines.map((line, i) => (
                  <motion.div
                    className="code-line"
                    key={i}
                    initial={reduceMotion ? false : { opacity: 0, x: -10 }}
                    animate={introDone ? { opacity: 1, x: 0 } : undefined}
                    transition={{ delay: 0.7 + i * 0.09, duration: 0.4 }}
                  >
                    <span className="line-number">{String(i + 1).padStart(2, "0")}</span>
                    <span>{line}</span>
                  </motion.div>
                ))}
                <motion.div
                  className="code-line code-output"
                  initial={reduceMotion ? false : { opacity: 0 }}
                  animate={introDone ? { opacity: 1 } : undefined}
                  transition={{ delay: 0.7 + codeLines.length * 0.09 + 0.2 }}
                >
                  <span className="line-number">10</span>
                  <span><Check size={14} /> shipped with care<span className="caret" /></span>
                </motion.div>
              </div>
              <div className="code-window-footer">
                <span><Braces size={13} /> TypeScript</span>
                <span><Sparkles size={13} /> Always improving</span>
              </div>
            </motion.div>
          </motion.div>

          <motion.div className="floating-note note-top" style={{ x: noteX, y: noteY }}>
            <motion.span
              className="floating-note-inner"
              animate={reduceMotion ? undefined : { y: [0, -5, 0], rotate: [2, 0, 2] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            >
              <span className="note-icon"><Sparkles size={15} /></span>
              <span>Pixels with purpose</span>
            </motion.span>
          </motion.div>
          <motion.div
            className="floating-note note-bottom"
            style={{ x: noteXInverse, y: noteYInverse }}
          >
            <motion.span
              className="floating-note-inner"
              animate={reduceMotion ? undefined : { y: [0, 6, 0], rotate: [-3, -1, -3] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
            >
              <span className="note-check"><Check size={13} /></span>
              <span>Built to scale</span>
            </motion.span>
          </motion.div>
          <div className="visual-index">01 <span>/</span> 04</div>
        </motion.div>
      </div>

      <motion.div
        className="hero-stack max-w-7xl mx-auto"
        initial={reduceMotion ? false : { opacity: 0 }}
        animate={introDone ? { opacity: 1 } : undefined}
        transition={{ delay: 0.9 }}
      >
        <span className="stack-label">MY EVERYDAY TOOLKIT</span>
        <div className="stack-list">
          {stack.map((technology, index) => (
            <motion.span
              className="stack-item"
              key={technology}
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              animate={introDone ? { opacity: 1, y: 0 } : undefined}
              transition={{ delay: 1 + index * 0.08 }}
            >
              {technology}
            </motion.span>
          ))}
        </div>
        <a href="#about" className="scroll-cue" aria-label="Scroll to about section">
          <span className="scroll-cue-track"><span /></span>
          <span>Scroll</span>
        </a>
      </motion.div>
    </section>
  );
};

export default Hero;
