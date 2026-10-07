"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { useEffect, useState } from "react";
import { Menu, X, Sun, Moon, Download, ArrowUpRight } from "lucide-react";
import { useTheme } from "./ThemeProvider";
import { useIntro } from "./fx/IntroProvider";

const navItems = [
  { label: "About", href: "#about", id: "about" },
  { label: "Experience", href: "#experience", id: "experience" },
  { label: "Projects", href: "#projects", id: "projects" },
  { label: "Contact", href: "#contact", id: "contact" },
];

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const { theme, toggleTheme } = useTheme();
  const { introDone } = useIntro();
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    setScrolled(latest > 40);
    setHidden(!isOpen && latest > previous && latest > 240);
  });

  useEffect(() => {
    const sections = navItems
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => Boolean(el));

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((section) => observer.observe(section));
    const home = document.getElementById("home");
    const homeObserver = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setActive(null),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    if (home) homeObserver.observe(home);

    return () => {
      observer.disconnect();
      homeObserver.disconnect();
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
  }, [isOpen]);

  const onToggleTheme = (e: React.MouseEvent) => toggleTheme({ x: e.clientX, y: e.clientY });

  const ThemeIcon = (
    <AnimatePresence mode="wait" initial={false}>
      <motion.span
        key={theme}
        initial={{ rotate: -90, scale: 0, opacity: 0 }}
        animate={{ rotate: 0, scale: 1, opacity: 1 }}
        exit={{ rotate: 90, scale: 0, opacity: 0 }}
        transition={{ duration: 0.25 }}
        style={{ display: "grid" }}
      >
        {theme === "dark" ? <Sun size={17} /> : <Moon size={17} />}
      </motion.span>
    </AnimatePresence>
  );

  return (
    <>
      <motion.header
        className={`site-header ${scrolled ? "is-scrolled" : ""}`}
        initial={{ y: -100, opacity: 0 }}
        animate={introDone ? { y: hidden ? -110 : 0, opacity: 1 } : undefined}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      >
        <nav className="site-nav" aria-label="Main">
          <a href="#home" className="site-logo" onClick={() => setIsOpen(false)}>
            <span className="site-logo-mark">ÖY</span>
            <span className="site-logo-text">
              <span>Öznur Yılmaz</span>
              <span>Öznur Yılmaz</span>
            </span>
          </a>

          <ul className="site-nav-links">
            {navItems.map((item, i) => (
              <li key={item.id}>
                <a href={item.href} className={active === item.id ? "is-active" : ""}>
                  {active === item.id && (
                    <motion.span
                      layoutId="nav-pill"
                      className="nav-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span className="nav-index">0{i + 1}</span>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="site-nav-actions">
            <a href="/oznur-yilmaz-cv.pdf" target="_blank" rel="noopener noreferrer" className="site-cv-link">
              <Download size={13} />
              <span>CV</span>
            </a>
            <button className="theme-toggle" onClick={onToggleTheme} aria-label="Toggle theme">
              {ThemeIcon}
            </button>
            <button
              className="menu-toggle"
              onClick={() => setIsOpen(!isOpen)}
              aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={isOpen}
            >
              {isOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="mobile-menu"
            initial={{ clipPath: "circle(0% at calc(100% - 2.5rem) 2.5rem)" }}
            animate={{ clipPath: "circle(150% at calc(100% - 2.5rem) 2.5rem)" }}
            exit={{ clipPath: "circle(0% at calc(100% - 2.5rem) 2.5rem)" }}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
          >
            <ul>
              {navItems.map((item, i) => (
                <li key={item.id} className="reveal-mask">
                  <motion.a
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    initial={{ y: "110%" }}
                    animate={{ y: 0 }}
                    exit={{ y: "110%" }}
                    transition={{ delay: 0.15 + i * 0.06, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <span className="nav-index">0{i + 1}</span>
                    {item.label}
                  </motion.a>
                </li>
              ))}
            </ul>
            <motion.div
              className="mobile-menu-footer"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ delay: 0.4 }}
            >
              <a href="mailto:yilmazoznur53@gmail.com">yilmazoznur53@gmail.com <ArrowUpRight size={14} /></a>
              <span>Istanbul, TR</span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navigation;
