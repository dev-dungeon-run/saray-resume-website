// ============================================================
// Original little characters, drawn as SVG (viewBox 0 0 120 120).
// Each drawing has:
//   .fill   group → coloured with the #pencil filter
//   .ink    group → the black outlines
//   [data-eye]    → pupils that follow the cursor (see lib/motion.js)
//   .mood-idle / .mood-happy → swapped when the critter is hovered
//   .lid          → eyelids for blinking
// ============================================================

const INK = { fill: "none", stroke: "var(--ink)", strokeWidth: 3, strokeLinecap: "round", strokeLinejoin: "round" };

/** Inky — an ink-blot kid with a leafy tuft and a heart on its chest. */
export function Inky() {
  const body = "M60 30 C 88 30 98 54 96 76 C 94 98 80 108 60 108 C 40 108 26 98 24 76 C 22 54 32 30 60 30 Z";
  return (
    <>
      <g className="fill" filter="url(#pencil)">
        <path d="M60 32 C 50 12 34 10 30 18 C 40 20 50 26 60 32 Z" fill="var(--mint)" />
        <path d="M60 32 C 60 10 64 4 70 6 C 70 16 66 24 60 32 Z" fill="var(--teal)" />
        <path d="M60 32 C 72 14 88 14 92 22 C 82 24 70 28 60 32 Z" fill="var(--mint)" />
        <path d={body} fill="var(--ink)" />
        <ellipse cx="60" cy="68" rx="25" ry="21" fill="var(--paper-light)" />
        <circle cx="45" cy="75" r="4.5" fill="var(--pink)" />
        <circle cx="75" cy="75" r="4.5" fill="var(--pink)" />
        <path d="M60 100 l-5 -5 a3 3 0 0 1 5 -3 a3 3 0 0 1 5 3 z" fill="var(--tomato)" />
      </g>
      <g {...INK}>
        <path d="M60 32 C 50 12 34 10 30 18 C 40 20 50 26 60 32 M60 32 C 60 10 64 4 70 6 C 70 16 66 24 60 32 M60 32 C 72 14 88 14 92 22 C 82 24 70 28 60 32" />
        <path d={body} />
        <path d="M48 106 L46 116 M72 106 L74 116" />
      </g>
      <g>
        <ellipse data-eye="2.2" cx="51" cy="65" rx="3.6" ry="4.6" fill="var(--ink)" />
        <ellipse data-eye="2.2" cx="69" cy="65" rx="3.6" ry="4.6" fill="var(--ink)" />
        <rect className="lid" x="44" y="58" width="32" height="13" fill="var(--paper-light)" />
      </g>
      <path className="mood-idle" d="M55 77 Q60 81 65 77" {...INK} strokeWidth="2.5" />
      <path className="mood-happy" d="M52 75 Q60 86 68 75 Z" fill="var(--tomato)" stroke="var(--ink)" strokeWidth="2.5" strokeLinejoin="round" />
    </>
  );
}

/** Pip — a polka-dot egg in a curly red hat. */
export function Pip() {
  const body = "M60 36 C 84 36 96 62 94 82 C 92 100 78 110 60 110 C 42 110 28 100 26 82 C 24 62 36 36 60 36 Z";
  const hat = "M36 48 C 44 32 56 22 68 18 C 80 14 92 18 88 30 C 84 24 76 24 74 30 C 80 36 84 42 86 50 C 70 43 52 43 36 48 Z";
  return (
    <>
      <g className="fill" filter="url(#pencil)">
        <path d={body} fill="var(--paper-light)" />
        <circle cx="40" cy="88" r="6" fill="var(--pink)" />
        <circle cx="62" cy="98" r="5" fill="var(--pink)" />
        <circle cx="80" cy="84" r="6.5" fill="var(--pink)" />
        <circle cx="78" cy="62" r="4" fill="var(--pink)" />
        <path d={hat} fill="var(--tomato)" />
      </g>
      <g {...INK}>
        <path d={body} />
        <path d={hat} />
        <path d="M30 98 C 24 104 20 104 16 100 M90 98 C 96 104 100 104 104 100" />
      </g>
      <g data-eye="2">
        <path d="M43 68 a7 7 0 0 1 14 0 Z" fill="var(--ink)" />
      </g>
      <g data-eye="2">
        <path d="M63 68 a7 7 0 0 1 14 0 Z" fill="var(--ink)" />
      </g>
      <path className="mood-idle" d="M56 80 Q60 83 64 80" {...INK} strokeWidth="2.5" />
      <ellipse className="mood-happy" cx="60" cy="82" rx="4" ry="5" fill="var(--ink)" />
    </>
  );
}

/** Blink — a round red bird that is mostly one big eye. */
export function Blink() {
  return (
    <>
      <g className="fill" filter="url(#pencil)">
        <path d="M60 38 C 50 20 52 8 58 6 C 62 16 62 26 60 38 Z" fill="var(--mustard)" />
        <path d="M60 38 C 66 20 76 14 82 18 C 76 26 68 32 60 38 Z" fill="var(--mint)" />
        <path d="M60 38 C 48 24 36 22 34 28 C 42 30 52 34 60 38 Z" fill="var(--teal)" />
        <circle cx="60" cy="68" r="30" fill="var(--tomato)" />
        <circle cx="60" cy="64" r="15" fill="#fff" />
        <path d="M88 70 L102 74 L88 78 Z" fill="var(--mustard)" />
      </g>
      <g {...INK}>
        <path d="M60 38 C 50 20 52 8 58 6 C 62 16 62 26 60 38 M60 38 C 66 20 76 14 82 18 C 76 26 68 32 60 38 M60 38 C 48 24 36 22 34 28 C 42 30 52 34 60 38" />
        <circle cx="60" cy="68" r="30" />
        <circle cx="60" cy="64" r="15" />
        <path d="M88 70 L102 74 L88 78" />
        <path d="M50 97 L46 114 L40 116 M46 114 L50 117 M70 97 L74 114 L80 116 M74 114 L70 117" />
      </g>
      <circle data-eye="5" cx="60" cy="64" r="6.5" fill="var(--ink)" />
      <ellipse className="lid lid--blink" cx="60" cy="64" rx="16" ry="16" fill="var(--tomato)" stroke="var(--ink)" strokeWidth="3" />
      <path className="mood-happy" d="M46 66 Q60 54 74 66" {...INK} />
    </>
  );
}

/** Noodle — a spotty caterpillar with a little panda face. */
export function Noodle() {
  const segs = [
    { cx: 18, c: "var(--pink)" },
    { cx: 36, c: "var(--mint)" },
    { cx: 54, c: "var(--mustard)" },
    { cx: 72, c: "var(--mint)" },
  ];
  return (
    <>
      {segs.map((s, i) => (
        <g key={i} className="seg" style={{ "--i": i }}>
          <g className="fill" filter="url(#pencil)">
            <circle cx={s.cx} cy="80" r="13" fill={s.c} />
            <circle cx={s.cx - 3} cy="76" r="3" fill="var(--ink)" />
          </g>
          <circle cx={s.cx} cy="80" r="13" {...INK} />
          <path d={`M${s.cx - 5} 92 l-2 9 M${s.cx + 5} 92 l2 9`} {...INK} strokeWidth="2.5" />
        </g>
      ))}
      <g className="seg seg--head" style={{ "--i": 4 }}>
        <g className="fill" filter="url(#pencil)">
          <circle cx="82" cy="54" r="7" fill="var(--ink)" />
          <circle cx="108" cy="54" r="7" fill="var(--ink)" />
          <circle cx="95" cy="70" r="18" fill="var(--paper-light)" />
          <ellipse cx="88" cy="68" rx="5" ry="6" fill="var(--ink)" opacity="0.85" />
          <ellipse cx="102" cy="68" rx="5" ry="6" fill="var(--ink)" opacity="0.85" />
        </g>
        <circle cx="95" cy="70" r="18" {...INK} />
        <circle data-eye="1.5" cx="88" cy="68" r="2.2" fill="#fff" />
        <circle data-eye="1.5" cx="102" cy="68" r="2.2" fill="#fff" />
        <path className="mood-idle" d="M91 78 Q95 81 99 78" {...INK} strokeWidth="2.2" />
        <path className="mood-happy" d="M89 77 Q95 86 101 77 Z" fill="var(--tomato)" stroke="var(--ink)" strokeWidth="2.2" strokeLinejoin="round" />
      </g>
    </>
  );
}

/** Gloom — a sleepy black raincloud. Wakes up (and rains) when you visit. */
export function Gloom() {
  const cloud = "M22 72 C 10 72 8 54 22 52 C 20 36 40 30 48 42 C 54 26 78 26 82 42 C 96 36 110 48 102 60 C 114 64 110 80 96 78 C 80 80 40 80 22 72 Z";
  return (
    <>
      <g className="rain" {...INK} stroke="var(--sky)" strokeWidth="3">
        <path d="M38 86 l-4 12 M60 88 l-4 12 M82 86 l-4 12" />
      </g>
      <g className="fill" filter="url(#pencil)">
        <path d={cloud} fill="var(--ink)" />
      </g>
      <path d={cloud} {...INK} />
      <path className="mood-idle" d="M44 60 Q50 64 56 60 M66 60 Q72 64 78 60" stroke="#fff" strokeWidth="2.6" fill="none" strokeLinecap="round" />
      <g className="mood-happy">
        <circle cx="50" cy="59" r="4.5" fill="#fff" />
        <circle cx="72" cy="59" r="4.5" fill="#fff" />
        <circle data-eye="1.8" cx="50" cy="59" r="2" fill="var(--ink)" />
        <circle data-eye="1.8" cx="72" cy="59" r="2" fill="var(--ink)" />
      </g>
    </>
  );
}

/** Housey — a striped little house growing plants out of its roof. */
export function Housey() {
  return (
    <>
      <g className="fill" filter="url(#pencil)">
        <path d="M54 40 C 46 24 50 10 56 8 C 58 20 58 30 56 40 Z" fill="var(--grass)" />
        <path d="M62 40 C 70 22 82 20 86 26 C 76 30 68 36 62 40 Z" fill="var(--tomato)" />
        <path d="M30 56 L60 34 L90 56 Z" fill="var(--ink)" />
        <rect x="34" y="56" width="52" height="50" fill="var(--blush)" />
        <path d="M44 56 v50 M54 56 v50 M66 56 v50 M76 56 v50" stroke="var(--pink)" strokeWidth="3" />
        <rect x="52" y="82" width="16" height="24" rx="8" fill="var(--ink)" />
        <circle cx="60" cy="68" r="7" fill="#fff" />
      </g>
      <g {...INK}>
        <path d="M54 40 C 46 24 50 10 56 8 C 58 20 58 30 56 40 M62 40 C 70 22 82 20 86 26 C 76 30 68 36 62 40" />
        <path d="M28 57 L60 32 L92 57" />
        <rect x="34" y="56" width="52" height="50" />
        <path d="M22 108 C 40 104 80 104 98 108" />
        <circle cx="60" cy="68" r="7" />
      </g>
      <circle data-eye="2.6" cx="60" cy="68" r="3" fill="var(--ink)" />
      <path className="mood-happy" d="M52 67 Q60 60 68 67" {...INK} strokeWidth="2.5" />
    </>
  );
}

