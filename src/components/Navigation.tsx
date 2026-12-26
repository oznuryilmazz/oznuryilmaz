"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useEffect, useState } from "react";
import { Menu, X, Sun, Moon } from "lucide-react";
import { languages } from "@/i18n/languages";
import { useLang } from "./LangProvider";
import { useMood } from "./MoodProvider";

const navIds = ["about", "experience", "projects", "play", "contact"] as const;

const ease = [0.22, 1, 0.36, 1] as const;

/** Plain links: each language is its own page. The visitor lands on the section they were reading. */
const LanguageLinks = ({ section, className = "" }: { section: string | null; className?: string }) => {
  const { lang, t } = useLang();
  return (
    <div className={`flex gap-0.5 ${className}`} role="group" aria-label={t.nav.language}>
      {languages.map((l) => (
        <a
          key={l.code}
          href={section ? `${l.path}#${section}` : l.path}
          hrefLang={l.code}
          lang={l.code}
          aria-label={l.name}
          aria-current={l.code === lang ? "page" : undefined}
          className="grid h-10 min-w-10 place-items-center rounded-(--pill) px-1.5 text-[0.9375rem] font-semibold hover:bg-[color-mix(in_srgb,currentColor_14%,transparent)] aria-[current=page]:bg-(--a2) aria-[current=page]:text-(--on-tone)"
        >
          {l.code.toUpperCase()}
        </a>
      ))}
    </div>
  );
};

const Navigation = () => {
  const { t } = useLang();
  const [isOpen, setIsOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const { mood, setMood } = useMood();
  const night = mood.name === "night";

  useEffect(() => {
    const ids = ["home", ...navIds];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id === "home" ? null : entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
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
      <motion.header className="nav" initial={{ y: -80 }} animate={{ y: 0 }} transition={{ duration: 0.7, delay: 0.2, ease }}>
        <nav className="nav-inner" aria-label={t.nav.main}>
          <a href="#home" className="nav-logo" onClick={() => setIsOpen(false)} aria-label={t.nav.top}>
            <Image src="/images/45763003.png" alt="" width={40} height={40} priority />
            Öznur Yılmaz
          </a>

          <ul className="nav-links whitespace-nowrap max-[920px]:[&_a]:px-2.5!">
            {navIds.map((id) => (
              <li key={id}>
                <a href={`#${id}`} aria-current={active === id ? "true" : undefined}>
                  {t.nav.items[id]}
                  {active === id && (
                    <motion.span
                      layoutId="nav-signal"
                      className="nav-signal"
                      transition={{ type: "spring", stiffness: 400, damping: 34 }}
                    />
                  )}
                </a>
              </li>
            ))}
          </ul>

          <div className="nav-actions">
            <LanguageLinks section={active} className="max-[860px]:hidden" />
            <a href="/oznur-yilmaz-cv.pdf" target="_blank" rel="noopener noreferrer" className="nav-cv min-[861px]:max-[1080px]:hidden">
              {t.nav.cv}
            </a>
            <button
              className="icon-button"
              onClick={(e) => {
                const box = e.currentTarget.getBoundingClientRect();
                setMood({ name: night ? "original" : "night" }, { x: box.left + box.width / 2, y: box.top + box.height / 2 });
              }}
              aria-label={night ? t.nav.toLight : t.nav.toNight}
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
              aria-label={isOpen ? t.nav.close : t.nav.open}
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
              {navIds.map((id, i) => (
                <li key={id}>
                  <motion.a
                    href={`#${id}`}
                    onClick={() => setIsOpen(false)}
                    initial={{ opacity: 0, x: -24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 + i * 0.06, duration: 0.5, ease }}
                  >
                    {t.nav.items[id]}
                  </motion.a>
                </li>
              ))}
            </ul>
            <LanguageLinks section={active} />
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
