"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { useLang } from "@/components/LangProvider";

const loading = () => <div className="game-card" />;
const games = [
  { id: "coffee" as const, Game: dynamic(() => import("@/components/games/CoffeeRun"), { loading }) },
  { id: "stack" as const, Game: dynamic(() => import("@/components/games/FullStack"), { loading }) },
  { id: "bugs" as const, Game: dynamic(() => import("@/components/games/BugHunt"), { loading }) },
];

const Play = () => {
  const { t } = useLang();
  const [active, setActive] = useState(0);
  const { Game } = games[active];

  return (
    <section id="play" className="play">
      <div className="shell play-layout">
        <div>
          <h2 className="title">{t.play.title}</h2>
          <p className="lead play-lead">{t.play.lead}</p>
          <div className="play-list" role="group" aria-label={t.play.choose}>
            {games.map((g, i) => (
              <button key={g.id} type="button" aria-pressed={active === i} onClick={() => setActive(i)}>
                <span>{t.play[g.id].name}</span>
                <small>{t.play[g.id].hint}</small>
              </button>
            ))}
          </div>
        </div>
        <div className="stage">
          <Game key={active} />
        </div>
      </div>
    </section>
  );
};

export default Play;
