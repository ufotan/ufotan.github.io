"use client";

import { useId, useRef, useState } from "react";
import { track } from "./analytics";
import "./matchup.css";

const guards = [
  { name: "Guard A", points: 28, assists: 4 },
  { name: "Guard B", points: 22, assists: 9 },
];

export function Matchup() {
  const input = useId();
  const [weight, setWeight] = useState(1);
  const adjusted = useRef(false);
  const scores = guards.map(({ points, assists }) => points + assists * weight);
  const lead = Math.abs(scores[0] - scores[1]).toFixed(1);

  return (
    <figure className="matchup" id="matchup">
      {guards.map(({ name, points, assists }, index) => (
        <div className="guard" key={name}>
          <div>
            {name} <span>{points} pts · {assists} ast</span>
            <strong>{scores[index].toFixed(1)}</strong>
          </div>
          <div className="score" aria-hidden="true">
            <div style={{ transform: `scaleX(${scores[index] / 50})` }} />
          </div>
        </div>
      ))}
      <div className="weight-control">
        <label htmlFor={input}>Assist weight</label>
        <input id={input} type="range" min="0" max="3" step="0.1" value={weight}
          onChange={(event) => {
            if (!adjusted.current) {
              adjusted.current = true;
              track("CourtIQ slider used");
            }
            setWeight(event.currentTarget.valueAsNumber);
          }} />
        <output htmlFor={input}>{weight.toFixed(1)}×</output>
      </div>
      <figcaption aria-live="polite">
        {lead === "0.0" ? `Both guards tie at ${scores[0].toFixed(1)}.` :
          `Guard ${scores[0] > scores[1] ? "A" : "B"} leads by ${lead}.`}
      </figcaption>
    </figure>
  );
}
