"use client";

import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { ArrowUp, ArrowUpRight, Check, Copy, Github, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import Magnetic from "@/components/fx/Magnetic";
import Marquee from "@/components/fx/Marquee";
import { RevealText } from "@/components/fx/RevealText";

const EMAIL = "yilmazoznur53@gmail.com";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
];

const socialLinks = [
  { icon: Github, label: "Github", href: "https://github.com/oznuryilmazz" },
  { icon: Linkedin, label: "Linkedin", href: "https://www.linkedin.com/in/oznuryilmazz/" },
  { icon: Mail, label: "E-mail", href: `mailto:${EMAIL}` },
  { icon: Phone, label: "Phone", href: "tel:+905308827753" },
];

const useIstanbulTime = () => {
  const [time, setTime] = useState<string | null>(null);
  useEffect(() => {
    const format = () =>
      new Intl.DateTimeFormat("en-GB", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        timeZone: "Europe/Istanbul",
      }).format(new Date());
    setTime(format());
    const id = setInterval(() => setTime(format()), 1000);
    return () => clearInterval(id);
  }, []);
  return time;
};

const Contact = () => {
  const reduceMotion = useReducedMotion();
  const [copied, setCopied] = useState(false);
  const time = useIstanbulTime();
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start end", "start start"] });
  const ctaRotate = useTransform(scrollYProgress, [0, 1], [-90, 0]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  return (
    <section id="contact" className="contact-section" ref={sectionRef}>
      <div className="contact-marquee" aria-hidden>
        <Marquee items={["Let's work together", "Say hello", "Let's work together", "Build something great"]} speed={30} />
      </div>

      <div className="px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="contact-hero">
            <div>
              <span className="section-label contact-label">04 — Contact</span>
              <RevealText as="h2" text="Have an idea? Let's make it real." className="contact-title" />
              <p className="contact-sub">
                Interested in working together? Let&apos;s connect! My inbox is always open — whether it&apos;s a
                project, a role, or just a hello.
              </p>
            </div>

            <motion.div style={reduceMotion ? undefined : { rotate: ctaRotate }}>
              <Magnetic strength={0.4}>
                <a href={`mailto:${EMAIL}`} className="contact-cta" data-cursor-label="Write ✉">
                  <span>Get in</span>
                  <span>touch</span>
                  <ArrowUpRight size={22} />
                </a>
              </Magnetic>
            </motion.div>
          </div>

          <div className="contact-grid">
            <div className="contact-card">
              <span className="contact-card-label"><Mail size={14} /> Email</span>
              <button className="contact-email" onClick={copyEmail} data-cursor-label={copied ? "Copied!" : "Copy"}>
                <span>{EMAIL}</span>
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={copied ? "check" : "copy"}
                    initial={{ scale: 0, rotate: -45 }}
                    animate={{ scale: 1, rotate: 0 }}
                    exit={{ scale: 0, rotate: 45 }}
                    className="contact-copy-icon"
                  >
                    {copied ? <Check size={15} /> : <Copy size={15} />}
                  </motion.span>
                </AnimatePresence>
              </button>
              <span className="contact-hint" aria-live="polite">{copied ? "Copied to clipboard ✓" : "Click to copy"}</span>
            </div>

            <div className="contact-card">
              <span className="contact-card-label"><Phone size={14} /> Phone</span>
              <a href="tel:+905308827753" className="contact-value">+90 530 882 77 53</a>
            </div>

            <div className="contact-card">
              <span className="contact-card-label"><MapPin size={14} /> Location</span>
              <span className="contact-value">Istanbul, Turkey</span>
              <span className="contact-hint">
                <span className="status-dot" /> Local time {time ?? "--:--:--"}
              </span>
            </div>
          </div>

          <div className="contact-socials">
            {socialLinks.map((social, i) => (
              <motion.a
                key={social.label}
                href={social.href}
                {...(social.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="social-row"
                initial={reduceMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
              >
                <span className="social-row-index">0{i + 1}</span>
                <span className="social-row-label">
                  <social.icon size={18} /> {social.label}
                </span>
                <ArrowUpRight className="social-row-arrow" size={20} />
              </motion.a>
            ))}
          </div>

          <footer className="site-footer">
            <div className="footer-brand">
              <span className="footer-name">
                Öznur <em>Yılmaz</em>
              </span>
              <span className="footer-role">Full-Stack Developer</span>
            </div>

            <nav className="footer-nav" aria-label="Footer">
              {navLinks.map((link) => (
                <a key={link.label} href={link.href} className="underline-animation">
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="footer-bottom">
              <p>© {new Date().getFullYear()} Öznur Yılmaz. All rights reserved.</p>
              <p>
                Designed &amp; Built by <span>Öznur Yılmaz</span> · Powered by <span>Next.js</span> &amp;{" "}
                <span>Tailwind CSS</span>
              </p>
              <Magnetic>
                <a href="#home" className="back-to-top" aria-label="Back to top">
                  <ArrowUp size={18} />
                </a>
              </Magnetic>
            </div>
          </footer>
        </div>
      </div>
    </section>
  );
};

export default Contact;
