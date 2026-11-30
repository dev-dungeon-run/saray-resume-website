import { useId } from "react";

// Three glassware shapes (viewBox 0 0 120 150). "inside" is the liquid's clip area.
const SHAPES = {
  erlenmeyer: {
    glass: "M46 10 L74 10 L74 50 L106 128 C 110 140 102 146 92 146 L28 146 C 18 146 10 140 14 128 L46 50 Z",
    inside: "M49 13 L71 13 L71 51 L103 129 C 106 138 100 143 92 143 L28 143 C 20 143 14 138 17 129 L49 51 Z",
    neck: "M40 6 L80 6 L80 14 L40 14 Z",
  },
  round: {
    glass: "M48 8 L72 8 L72 58 C 100 66 112 88 110 108 C 108 132 86 148 60 148 C 34 148 12 132 10 108 C 8 88 20 66 48 58 Z",
    inside: "M51 11 L69 11 L69 60 C 96 68 108 88 107 108 C 105 130 84 145 60 145 C 36 145 15 130 13 108 C 12 88 24 68 51 60 Z",
    neck: "M42 4 L78 4 L78 12 L42 12 Z",
  },
  beaker: {
    glass: "M18 14 L102 14 L98 140 C 98 145 94 148 88 148 L32 148 C 26 148 22 145 22 140 Z",
    inside: "M21 17 L99 17 L95 139 C 95 143 92 145 88 145 L32 145 C 28 145 25 143 25 139 Z",
    neck: "M12 10 L108 10 L108 16 L12 16 Z",
  },
};

/**
 * A bubbling piece of glassware with a creature's eyes peeking out of the liquid.
 * shape: erlenmeyer | round | beaker   ·   liquid: CSS colour   ·   level: 0..1
 */
export default function Flask({ shape = "erlenmeyer", liquid = "var(--teal)", level = 0.55 }) {
  const id = useId().replace(/:/g, "");
  const s = SHAPES[shape];
  const top = 150 - level * 130; // liquid surface height

  return (
    <svg className="flask" viewBox="0 0 120 150" aria-hidden="true" focusable="false">
      <defs>
        <clipPath id={`in-${id}`}>
          <path d={s.inside} />
        </clipPath>
      </defs>

      {/* glass */}
      <path d={s.glass} fill="rgba(245,231,207,0.18)" />

      <g clipPath={`url(#in-${id})`}>
        {/* liquid with a sloshing surface (wave slides sideways forever) */}
        <g className="flask__liquid">
          <path
            d={`M-120 ${top} q15 -8 30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0 V160 H-120 Z`}
            fill={liquid}
            filter="url(#grit)"
          />
        </g>
        <rect x="0" y={top + 6} width="120" height="160" fill="url(#shade)" opacity="0.5" />
        {/* bubbles */}
        <circle className="flask__bubble" cx="40" cy="140" r="5" fill="rgba(255,255,255,0.6)" stroke="var(--ink)" strokeWidth="1.5" />
        <circle className="flask__bubble flask__bubble--2" cx="70" cy="140" r="3.5" fill="rgba(255,255,255,0.6)" stroke="var(--ink)" strokeWidth="1.5" />
        <circle className="flask__bubble flask__bubble--3" cx="84" cy="140" r="4.5" fill="rgba(255,255,255,0.6)" stroke="var(--ink)" strokeWidth="1.5" />
        {/* something lives in here */}
        <g className="flask__critter" transform={`translate(0 ${Math.max(top + 14, 92) - 104})`}>
          <ellipse cx="48" cy="112" rx="9" ry="10" fill="var(--cream)" stroke="var(--ink)" strokeWidth="2.5" />
          <ellipse cx="70" cy="112" rx="9" ry="10" fill="var(--cream)" stroke="var(--ink)" strokeWidth="2.5" />
          <circle data-eye="3" cx="48" cy="113" r="4" fill="var(--ink)" />
          <circle data-eye="3" cx="70" cy="113" r="4" fill="var(--ink)" />
        </g>
      </g>

      {/* glass outline, rim and shine */}
      <path d={s.glass} fill="none" stroke="var(--ink)" strokeWidth="4" strokeLinejoin="round" />
      <path d={s.neck} fill="var(--cream)" stroke="var(--ink)" strokeWidth="3" strokeLinejoin="round" />
      <path d="M30 120 C 28 106 32 96 38 88" fill="none" stroke="rgba(255,255,255,0.7)" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}
