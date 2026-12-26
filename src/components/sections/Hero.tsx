"use client";

import { ArrowRight } from "lucide-react";
import { useRef, useState } from "react";
import Character from "@/components/Character";
import FlexText from "@/components/fx/FlexText";
import { useLang } from "@/components/LangProvider";
import { useMood } from "@/components/MoodProvider";
import { classify, openAssistant } from "@/data/assistant";
import { presets, readMood, type Mood } from "@/data/moods";

const Hero = () => {
  const { t } = useLang();
  const { mood, setMood } = useMood();
  const [draft, setDraft] = useState("");
  const [reply, setReply] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const apply = (next: Mood, message: string, from: Element | null) => {
    const box = from?.getBoundingClientRect();
    setMood(next, box && { x: box.left + box.width / 2, y: box.top + box.height / 2 });
    setReply(message);
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = draft.trim();
    if (!text) return inputRef.current?.focus();
    const wish = readMood(text);
    if (wish) {
      apply(wish, t.moods[wish.name].reply, inputRef.current);
      setDraft("");
    } else if (classify(text)) {
      openAssistant(text);
      setReply("");
      setDraft("");
    } else {
      setReply(t.hero.unknown);
    }
  };

  return (
    <section id="home" className="hero">
      <h1 className="sr-only">{t.hero.heading}</h1>
      <FlexText lines={["ÖZNUR", "YILMAZ"]} className="hero-name" maxVh={0.325} />

      <div className="hero-foot">
        <div className="hero-copy">
          <p className="hero-intro">{t.hero.intro}</p>

          <form className="wish" onSubmit={submit}>
            <label htmlFor="wish">{t.hero.wish}</label>
            <div className="wish-field">
              <input
                id="wish"
                ref={inputRef}
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                placeholder={t.hero.placeholder}
                autoComplete="off"
                enterKeyHint="go"
              />
              <button type="submit" aria-label={t.hero.submit}>
                <ArrowRight size={20} />
              </button>
            </div>
          </form>

          <div className="wish-presets" role="group" aria-label={t.hero.presets}>
            {presets.map((p) => (
              <button
                key={p.name}
                type="button"
                aria-pressed={mood.name === p.name}
                onClick={(e) => apply({ name: p.name }, t.moods[p.name].reply, e.currentTarget)}
              >
                {t.moods[p.name].label}
              </button>
            ))}
          </div>
          <p className="wish-reply" role="status">
            {reply}
          </p>
        </div>
        <Character className="hero-character" />
      </div>
    </section>
  );
};

export default Hero;
