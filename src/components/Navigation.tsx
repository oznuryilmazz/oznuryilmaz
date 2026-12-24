"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useEffect, useState } from "react";
import { Menu, X, Sun, Moon } from "lucide-react";
import { useMood } from "./MoodProvider";

const navItems = [
  { label: "About", id: "about" },
  { label: "Experience", id: "experience" },
  { label: "Projects", id: "projects" },
  { label: "Play", id: "play" },
  { label: "Contact", id: "contact" },
];

const ease = [0.22, 1, 0.36, 1] as const;

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const { mood, setMood } = useMood();
  const night = mood.name === "night";

  useEffect(() => {
    const ids = ["home", ...navItems.map((n) => n.id)];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id === "home" ? null : entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setIsOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen]);

  return (
    <>
      <motion.header
        className="nav"
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.7, delay: 0.2, ease }}
      >
        <nav className="nav-inner" aria-label="Main">
          <a href="#home" className="nav-logo" onClick={() => setIsOpen(false)} aria-label="Öznur Yılmaz, back to top">
            <Image src="/images/45763003.png" alt="" width={40} height={40} priority />
            Öznur Yılmaz
          </a>

          <ul className="nav-links">
            {navItems.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`} aria-current={active === item.id ? "true" : undefined}>
                  {item.label}
                  {active === item.id && (
                    <motion.span layoutId="nav-signal" className="nav-signal" transition={{ type: "spring", stiffness: 400, damping: 34 }} />
                  )}
                </a>
              </li>
            ))}
          </ul>

          <div className="nav-actions">
            <a href="/oznur-yilmaz-cv.pdf" target="_blank" rel="noopener noreferrer" className="nav-cv">
              Download CV
            </a>
            <button
              className="icon-button"
              onClick={(e) => {
                const box = e.currentTarget.getBoundingClientRect();
                setMood({ name: night ? "original" : "night" }, { x: box.left + box.width / 2, y: box.top + box.height / 2 });
              }}
              aria-label={night ? "Switch to light colours" : "Switch to night colours"}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={String(night)}
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  style={{ display: "grid" }}
                >
                  {night ? <Sun size={16} /> : <Moon size={16} />}
                </motion.span>
              </AnimatePresence>
            </button>
            <button
              className="icon-button nav-menu-toggle"
              onClick={() => setIsOpen(!isOpen)}
              aria-label={isOpen ? "Close menu" : "Open menu"}
              aria-expanded={isOpen}
            >
              {isOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <ul>
              {navItems.map((item, i) => (
                <li key={item.id}>
                  <motion.a
                    href={`#${item.id}`}
                    onClick={() => setIsOpen(false)}
                    initial={{ opacity: 0, x: -24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 + i * 0.06, duration: 0.5, ease }}
                  >
                    {item.label}
                  </motion.a>
                </li>
              ))}
            </ul>
            <a className="mobile-menu-mail" href="mailto:yilmazoznur53@gmail.com">
              yilmazoznur53@gmail.com
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navigation;
