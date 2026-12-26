"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { useLang } from "@/components/LangProvider";
import FlexText from "@/components/fx/FlexText";
import { ArrowUp, ArrowUpRight, Check, Copy, Download, Github, Linkedin, Phone } from "lucide-react";
import { fill } from "@/i18n/text";

const EMAIL = "yilmazoznur53@gmail.com";

const links = [
  { icon: Linkedin, label: "LinkedIn", detail: "in/oznuryilmazz", href: "https://www.linkedin.com/in/oznuryilmazz/" },
  { icon: Github, label: "GitHub", detail: "oznuryilmazz", href: "https://github.com/oznuryilmazz" },
  { icon: Phone, label: null, detail: "+90 530 882 77 53", href: "tel:+905308827753" },
];

const useIstanbulTime = () => {
  const [time, setTime] = useState<string | null>(null);
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Europe/Istanbul" });
    const update = () => setTime(fmt.format(new Date()));
    update();
    const id = setInterval(update, 15000);
    return () => clearInterval(id);
  }, []);
  return time;
};

const Contact = () => {
  const { t } = useLang();
  const [copied, setCopied] = useState(false);
  const time = useIstanbulTime();

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  return (
    <section id="contact" className="contact">
      <div className="shell">
        <h2 className="sr-only">{t.contact.heading}</h2>
        <FlexText lines={[t.contact.big.replace(" ", "\u00a0")]} className="contact-name" maxVh={0.42} />
        <p className="lead contact-sub">{t.contact.lead}</p>

        <div className="contact-email">
          <a href={`mailto:${EMAIL}`} className="contact-email-address">
            {EMAIL}
          </a>
          <button className="button-ghost" onClick={copyEmail} aria-live="polite">
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={copied ? "y" : "n"}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.18 }}
                style={{ display: "inline-flex", gap: "0.5rem", alignItems: "center" }}
              >
                {copied ? <Check size={16} /> : <Copy size={16} />}
                {copied ? t.contact.copied : t.contact.copy}
              </motion.span>
            </AnimatePresence>
          </button>
          <a href="/oznur-yilmaz-cv.pdf" target="_blank" rel="noopener noreferrer" className="button-solid">
            <Download size={16} />
            {t.nav.cv}
          </a>
        </div>

        <ul className="contact-links">
          {links.map(({ icon: Icon, label, detail, href }) => (
            <li key={href}>
              <a href={href} {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                <Icon size={18} />
                <span className="contact-link-label">{label ?? t.contact.phone}</span>
                <span className="contact-link-detail">{detail}</span>
                <ArrowUpRight size={18} className="contact-link-arrow" />
              </a>
            </li>
          ))}
        </ul>

        <footer className="footer">
          <p>
            {t.contact.city}
            {time && `, ${fill(t.contact.time, { time })}`}
          </p>
          <p>© {new Date().getFullYear()} Öznur Yılmaz. {t.contact.made}</p>
          <a href="#home" className="icon-button" aria-label={t.contact.top}>
            <ArrowUp size={16} />
          </a>
        </footer>
      </div>
    </section>
  );
};

export default Contact;
