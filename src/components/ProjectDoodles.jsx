import { useState } from "react";

const INK = { fill: "none", stroke: "var(--ink)", strokeWidth: 3, strokeLinecap: "round", strokeLinejoin: "round" };

/** A steaming cartoon coffee cup (Toon Cafe). Steam curls drift up forever. */
export function CafeCup() {
  return (
    <svg className="project-doodle project-doodle--cup" viewBox="0 0 120 120" aria-hidden="true" focusable="false">
      <g className="steam" {...INK} strokeWidth="2.6">
        <path d="M46 34 C 40 26 52 20 46 10" />
        <path d="M60 32 C 54 22 66 16 60 4" />
        <path d="M74 34 C 68 26 80 20 74 10" />
      </g>
      <g className="fill" filter="url(#pencil)">
        <path d="M30 44 L90 44 L84 98 C 82 106 38 106 36 98 Z" fill="var(--paper-light)" />
        <path d="M33 60 L87 60 L85 74 L35 74 Z" fill="var(--tomato)" />
        <ellipse cx="60" cy="108" rx="40" ry="7" fill="var(--pink)" />
      </g>
      <g {...INK}>
        <path d="M30 44 L90 44 L84 98 C 82 106 38 106 36 98 Z" />
        <path d="M89 54 C 104 52 106 74 86 78" />
        <ellipse cx="60" cy="108" rx="40" ry="7" />
      </g>
      {/* a happy face on the cup */}
      <circle data-eye="1.5" cx="50" cy="86" r="2.6" fill="var(--ink)" />
      <circle data-eye="1.5" cx="70" cy="86" r="2.6" fill="var(--ink)" />
      <path d="M54 92 Q60 97 66 92" {...INK} strokeWidth="2.2" />
    </svg>
  );
}

/** A little bird between two pipes (Flappy Bird). Click it to make it flap. */
export function FlappyScene() {
  const [flaps, setFlaps] = useState(0);

  return (
    <button
      type="button"
      className="project-doodle project-doodle--flappy"
      onClick={() => setFlaps((n) => n + 1)}
      aria-label={`Make the bird flap (flapped ${flaps} times)`}
    >
      <svg viewBox="0 0 160 120" aria-hidden="true" focusable="false">
        <g className="fill" filter="url(#pencil)">
          <rect x="10" y="-4" width="26" height="40" fill="var(--grass)" />
          <rect x="6" y="30" width="34" height="10" fill="var(--grass)" />
          <rect x="10" y="84" width="26" height="40" fill="var(--grass)" />
          <rect x="6" y="80" width="34" height="10" fill="var(--grass)" />
          <rect x="124" y="-4" width="26" height="56" fill="var(--grass)" />
          <rect x="120" y="48" width="34" height="10" fill="var(--grass)" />
          <rect x="124" y="98" width="26" height="30" fill="var(--grass)" />
          <rect x="120" y="94" width="34" height="10" fill="var(--grass)" />
        </g>
        <g {...INK} strokeWidth="2.6">
          <path d="M10 -4 V30 M36 -4 V30 M6 30 H40 V40 H6 Z M10 90 V124 M36 90 V124 M6 80 H40 V90 H6 Z" />
          <path d="M124 -4 V48 M150 -4 V48 M120 48 H154 V58 H120 Z M124 104 V124 M150 104 V124 M120 94 H154 V104 H120 Z" />
        </g>

        {/* the bird; key change restarts the flap animation */}
        <g key={flaps} className={`bird ${flaps ? "is-flapping" : ""}`}>
          <g className="fill" filter="url(#pencil)">
            <ellipse cx="80" cy="62" rx="17" ry="14" fill="var(--mustard)" />
            <path d="M95 62 L108 66 L95 70 Z" fill="var(--tomato)" />
          </g>
          <ellipse cx="80" cy="62" rx="17" ry="14" {...INK} />
          <path d="M95 62 L108 66 L95 70" {...INK} />
          <circle cx="86" cy="57" r="5" fill="#fff" stroke="var(--ink)" strokeWidth="2" />
          <circle data-eye="1.6" cx="87" cy="57" r="2.2" fill="var(--ink)" />
          <path className="wing" d="M66 62 C 60 52 72 48 78 60 Z" fill="var(--paper-light)" stroke="var(--ink)" strokeWidth="2.6" strokeLinejoin="round" />
        </g>
      </svg>
      <span className="project-doodle__hint note note--ink" aria-hidden="true">
        {flaps ? `flaps: ${flaps}` : "click the bird!"}
      </span>
    </button>
  );
}
