"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowDownRight, CornerDownLeft, X } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { useStream } from "@/components/fx/useStream";
import { useLang } from "@/components/LangProvider";
import { classify, intents } from "@/data/assistant";
import type { IntentId } from "@/i18n/en";

type Turn = { id: number; question: string; intent: IntentId | null };

const ease = [0.22, 1, 0.36, 1] as const;

/** Streams the newest answer; earlier answers render in full. */
function Answer({ turn, live, onDone }: { turn: Turn; live: boolean; onDone: () => void }) {
  const reduce = useReducedMotion() ?? false;
  const { t } = useLang();
  const intent = turn.intent && t.ask.intents[turn.intent];
  const { shown, done } = useStream(intent ? intent.answer : t.ask.fallback, { run: live, instant: !live || reduce, speed: 15, id: turn.id });
  useEffect(() => {
    if (done && live) onDone();
  }, [done, live, onDone]);
  return (
    <div className="ask-a">
      <p>
        {shown}
        {!done && <span className="caret" />}
      </p>
      {done && intent && (
        <motion.a
          href={intents.find((i) => i.id === turn.intent)?.href}
          className="ask-link"
          initial={live ? { opacity: 0, y: 6 } : false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease }}
        >
          {intent.link}
          <ArrowDownRight size={15} />
        </motion.a>
      )}
    </div>
  );
}

export default function AskPanel() {
  const { t } = useLang();
  const [open, setOpen] = useState(false);
  const [turns, setTurns] = useState<Turn[]>([]);
  const [draft, setDraft] = useState("");
  const [streaming, setStreaming] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const logRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const ask = useCallback((q: string, intent = classify(q)) => {
    if (!q.trim()) return;
    setTurns((all) => [...all, { id: (all.at(-1)?.id ?? 0) + 1, question: q.trim(), intent }].slice(-6));
    setDraft("");
    setStreaming(true);
  }, []);

  // Open from anywhere: hero button, keyboard shortcut.
  useEffect(() => {
    const onOpen = (e: Event) => {
      setOpen(true);
      const q = (e as CustomEvent<{ question?: string }>).detail?.question;
      if (q) ask(q);
    };
    const onKey = (e: KeyboardEvent) => {
      const typing = (e.target as HTMLElement)?.closest("input, textarea, [contenteditable]");
      if (e.key === "/" && !typing) {
        e.preventDefault();
        setOpen(true);
      }
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("assistant:open", onOpen);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("assistant:open", onOpen);
      window.removeEventListener("keydown", onKey);
    };
  }, [ask]);

  const wasOpen = useRef(false);
  useEffect(() => {
    if (open) {
      wasOpen.current = true;
      setTimeout(() => inputRef.current?.focus(), 250);
    } else if (wasOpen.current) {
      triggerRef.current?.focus({ preventScroll: true });
    }
  }, [open]);

  useEffect(() => {
    logRef.current?.scrollTo({ top: logRef.current.scrollHeight, behavior: "smooth" });
  });

  const onDone = useCallback(() => setStreaming(false), []);

  return (
    <>
      <motion.button
        ref={triggerRef}
        className="ask-trigger"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls="ask-panel"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.6, duration: 0.5, ease }}
      >
        <Image className="ask-face" src="/images/45763003.png" alt="" width={40} height={40} />
        <span>{t.ask.trigger}</span>
        <kbd aria-hidden>/</kbd>
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            id="ask-panel"
            className="ask-panel"
            role="dialog"
            aria-label={t.ask.title}
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.4, ease }}
          >
            <header className="ask-head">
              <Image className="ask-face" src="/images/45763003.png" alt="" width={40} height={40} />
              <div>
                <p className="ask-title">{t.ask.title}</p>
                <p className="ask-subtitle">{t.ask.subtitle}</p>
              </div>
              <button className="icon-button" onClick={() => setOpen(false)} aria-label={t.ask.close}>
                <X size={16} />
              </button>
            </header>

            <div className="ask-log" ref={logRef} aria-live="polite">
              {turns.length === 0 && (
                <div className="ask-a ask-hello">
                  <p>{t.ask.hello}</p>
                </div>
              )}
              {turns.map((turn, i) => (
                <div key={turn.id} className="ask-turn">
                  <p className="ask-q">{turn.question}</p>
                  <Answer turn={turn} live={i === turns.length - 1} onDone={onDone} />
                </div>
              ))}
            </div>

            <div className="ask-suggestions" aria-label={t.ask.suggestions}>
              {intents.map(({ id }) => (
                <button key={id} type="button" onClick={() => ask(t.ask.intents[id].prompt, id)} disabled={streaming}>
                  {t.ask.intents[id].prompt}
                </button>
              ))}
            </div>

            <form
              className="ask-input"
              onSubmit={(e) => {
                e.preventDefault();
                if (!streaming) ask(draft);
              }}
            >
              <label htmlFor="ask-field" className="sr-only">
                {t.ask.label}
              </label>
              <input
                id="ask-field"
                ref={inputRef}
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                placeholder={t.ask.placeholder}
                autoComplete="off"
              />
              <button type="submit" aria-label={t.ask.send} disabled={!draft.trim() || streaming}>
                <CornerDownLeft size={16} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
