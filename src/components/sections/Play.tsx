"use client";

import dynamic from "next/dynamic";
import { useState } from "react";

const loading = () => <div className="game-card" />;
const games = [
  { name: "Coffee run", hint: "Catch every cup", Game: dynamic(() => import("@/components/games/CoffeeRun"), { loading }) },
  { name: "Full stack", hint: "One tap, stack it high", Game: dynamic(() => import("@/components/games/FullStack"), { loading }) },
  { name: "Bug hunt", hint: "20 seconds, be quick", Game: dynamic(() => import("@/components/games/BugHunt"), { loading }) },
];

const Play = () => {
  const [active, setActive] = useState(0);
  const { Game } = games[active];

  return (
    <section id="play" className="play">
      <div className="shell play-layout">
        <div>
          <h2 className="title">Take a break.</h2>
          <p className="lead play-lead">Three tiny games about coffee, stacks and bugs.</p>
          <div className="play-list" role="group" aria-label="Choose a game">
            {games.map((g, i) => (
              <button key={g.name} type="button" aria-pressed={active === i} onClick={() => setActive(i)}>
                <span>{g.name}</span>
                <small>{g.hint}</small>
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
