"use client";

import { ArrowRight } from "lucide-react";
import { useRef, useState } from "react";
import Character from "@/components/Character";
import FlexText from "@/components/fx/FlexText";
import { useMood } from "@/components/MoodProvider";
import { classify, fallback, openAssistant } from "@/data/assistant";
import { presets, readMood, type Mood } from "@/data/moods";

const Hero = () => {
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
    const result = readMood(text);
    if (result) {
      apply(result.mood, result.reply, inputRef.current);
      setDraft("");
    } else if (classify(text) !== fallback) {
      openAssistant(text);
      setReply("");
      setDraft("");
    } else {
      setReply("I don't know that one yet. Try a colour, or a word like calm, loud or dark.");
    }
  };

  return (
    <section id="home" className="hero">
      <h1 className="sr-only">Öznur Yılmaz, senior frontend developer in Istanbul</h1>
      <FlexText lines={["ÖZNUR", "YILMAZ"]} className="hero-name" maxVh={0.325} />

      <div className="hero-foot">
        <div className="hero-copy">
          <p className="hero-intro">
            Senior frontend developer in Istanbul. I build fast, accessible interfaces with React, Next.js and
            Vue. This one takes requests.
          </p>

          <form className="wish" onSubmit={submit}>
            <label htmlFor="wish">Make this page feel</label>
            <div className="wish-field">
              <input
                id="wish"
                ref={inputRef}
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                placeholder="calm, retro, ocean blue"
                autoComplete="off"
                enterKeyHint="go"
              />
              <button type="submit" aria-label="Restyle the page">
                <ArrowRight size={20} />
              </button>
            </div>
          </form>

          <div className="wish-presets" role="group" aria-label="Page moods">
            {presets.map((p) => (
              <button
                key={p.name}
                type="button"
                aria-pressed={mood.name === p.name}
                onClick={(e) => apply({ name: p.name }, p.reply, e.currentTarget)}
              >
                {p.label}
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
