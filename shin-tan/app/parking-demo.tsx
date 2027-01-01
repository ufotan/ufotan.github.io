"use client";

import { ArrowRight, RotateCcw } from "lucide-react";
import { useState } from "react";
import { track } from "./analytics";

const openings = ["A3", "A8", "B3", "B7"];
const rows = ["A", "B"];
const columns = 9;

export function ParkingDemo() {
  const [detected, setDetected] = useState(false);
  const Icon = detected ? RotateCcw : ArrowRight;
  return (
    <>
      <figure className="parking">
        <svg viewBox="-1 -1 434 182" aria-hidden="true">
          <path className="lane" d="M0 90H432" />
          {rows.map((row, i) => (
            <g key={row} transform={`translate(0 ${i * 110})`}>
              <path className="bay" d={`M0 ${i * 70}H432 M432 0V70`} />
              {Array.from({ length: columns }, (_, j) => {
                const label = `${row}${j + 1}`;
                const empty = openings.includes(label);
                return (
                  <g key={label} transform={`translate(${48 * j} 0)`}>
                    <path className="bay" d="M0 0V70" />
                    {empty && detected && (
                      <g className="open-space">
                        <rect x="4" y="4" width="40" height="62" rx="3" />
                        <text x="24" y="40" textAnchor="middle">{label}</text>
                      </g>
                    )}
                    {!empty && (
                      <g className="car" transform={`rotate(${i * 180} 24 35)`}>
                        <rect x="10" y="8" width="28" height="54" rx="7" />
                        <path d="M13 22Q24 19 35 22L33 30H15Z M15 47H33L35 53Q24 55 13 53Z" />
                      </g>
                    )}
                  </g>
                );
              })}
            </g>
          ))}
          {detected && <path className="scanner" d="M0 0V180" />}
        </svg>
        <figcaption aria-live="polite">
          {detected ? `${openings.length} open spaces: ${openings.join(", ")}` : `${rows.length * columns} parking spaces`}
        </figcaption>
      </figure>
      <button className="text-link" type="button" onClick={() => {
        if (!detected) track("FuturePark scan");
        setDetected(!detected);
      }}>
        {detected ? "Reset scan" : "Scan for spaces"} <Icon size={17} aria-hidden="true" />
      </button>
    </>
  );
}
