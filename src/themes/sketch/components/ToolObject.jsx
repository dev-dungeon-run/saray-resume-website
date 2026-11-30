// Hand-drawn objects for the Toolbox page (viewBox 0 0 120 100).
// Same structure as the critters: pencil-textured fills + ink outlines.

const INK = { fill: "none", stroke: "var(--ink)", strokeWidth: 3, strokeLinecap: "round", strokeLinejoin: "round" };

const DRAWINGS = {
  // Pencil cup → programming languages
  pencils: (
    <>
      <g className="fill" filter="url(#pencil)">
        <path d="M44 10 L52 8 L56 52 L48 54 Z" fill="var(--mustard)" />
        <path d="M60 4 L68 4 L68 52 L60 52 Z" fill="var(--tomato)" />
        <path d="M74 12 L82 14 L76 54 L68 52 Z" fill="var(--sky)" />
        <path d="M36 50 L84 50 L78 96 L42 96 Z" fill="var(--mint)" />
      </g>
      <g {...INK}>
        <path d="M44 10 L48 0 L52 8 M44 10 L52 8 L56 52 M44 10 L48 54" />
        <path d="M60 4 L64 -6 L68 4 Z M60 4 L60 52 M68 4 L68 52" />
        <path d="M74 12 L80 4 L82 14 Z M74 12 L68 52 M82 14 L76 54" />
        <path d="M36 50 L84 50 L78 96 L42 96 Z" />
        <path d="M40 66 L80 66 M42 80 L78 80" strokeDasharray="4 6" />
      </g>
    </>
  ),
  // Potted plant → frameworks
  plant: (
    <>
      <g className="fill" filter="url(#pencil)">
        <path d="M60 58 C 40 50 30 30 38 18 C 50 26 58 40 60 58 Z" fill="var(--grass)" />
        <path d="M60 58 C 66 34 80 22 92 24 C 90 40 76 52 60 58 Z" fill="var(--mint)" />
        <path d="M60 58 C 58 36 60 14 66 6 C 72 20 68 40 60 58 Z" fill="var(--teal)" />
        <path d="M38 58 L82 58 L76 96 L44 96 Z" fill="var(--tomato)" />
      </g>
      <g {...INK}>
        <path d="M60 58 C 40 50 30 30 38 18 C 50 26 58 40 60 58 M60 58 C 66 34 80 22 92 24 C 90 40 76 52 60 58 M60 58 C 58 36 60 14 66 6 C 72 20 68 40 60 58" />
        <path d="M34 58 L86 58 M38 58 L44 96 L76 96 L82 58" />
      </g>
    </>
  ),
  // Toolbox with a wrench → dev tools
  toolbox: (
    <>
      <g className="fill" filter="url(#pencil)">
        <path d="M70 34 L92 6 L100 12 L80 40 Z" fill="#c9c9c9" />
        <rect x="20" y="44" width="80" height="48" rx="4" fill="var(--tomato)" />
        <rect x="52" y="58" width="16" height="10" fill="var(--mustard)" />
      </g>
      <g {...INK}>
        <path d="M70 34 L92 6 M80 40 L100 12 M88 4 C 92 0 100 2 102 8 L96 10 L98 16 C 104 14 106 8 104 4" />
        <path d="M44 44 L44 32 L76 32 L76 44" />
        <rect x="20" y="44" width="80" height="48" rx="4" />
        <path d="M20 62 L100 62" />
        <rect x="52" y="58" width="16" height="10" />
      </g>
    </>
  ),
  // Jars of data → databases
  jars: (
    <>
      <g className="fill" filter="url(#pencil)">
        <rect x="22" y="36" width="34" height="58" rx="8" fill="var(--powder)" />
        <rect x="64" y="22" width="36" height="72" rx="8" fill="var(--powder)" />
        <rect x="20" y="28" width="38" height="10" rx="3" fill="var(--mustard)" />
        <rect x="62" y="14" width="40" height="10" rx="3" fill="var(--pink)" />
        <circle cx="34" cy="70" r="5" fill="var(--tomato)" />
        <circle cx="44" cy="82" r="4" fill="var(--teal)" />
        <circle cx="76" cy="52" r="5" fill="var(--mustard)" />
        <circle cx="88" cy="70" r="6" fill="var(--tomato)" />
        <circle cx="78" cy="84" r="4" fill="var(--teal)" />
      </g>
      <g {...INK}>
        <rect x="22" y="36" width="34" height="58" rx="8" />
        <rect x="64" y="22" width="36" height="72" rx="8" />
        <rect x="20" y="28" width="38" height="10" rx="3" />
        <rect x="62" y="14" width="40" height="10" rx="3" />
        <path d="M28 46 L28 58 M70 32 L70 46" strokeWidth="2" opacity="0.5" />
      </g>
    </>
  ),
  // Paint palette + brush → design tools
  palette: (
    <>
      <g className="fill" filter="url(#pencil)">
        <path d="M60 14 C 96 12 112 38 102 58 C 96 70 84 62 78 70 C 72 80 82 92 62 92 C 28 92 10 72 14 50 C 18 28 36 16 60 14 Z" fill="var(--paper-light)" />
        <circle cx="40" cy="40" r="7" fill="var(--tomato)" />
        <circle cx="62" cy="32" r="7" fill="var(--mustard)" />
        <circle cx="84" cy="40" r="7" fill="var(--mint)" />
        <circle cx="34" cy="64" r="7" fill="var(--pink)" />
        <path d="M86 86 L112 56 L116 60 L92 90 Z" fill="var(--kraft-dark)" />
      </g>
      <g {...INK}>
        <path d="M60 14 C 96 12 112 38 102 58 C 96 70 84 62 78 70 C 72 80 82 92 62 92 C 28 92 10 72 14 50 C 18 28 36 16 60 14 Z" />
        <circle cx="56" cy="70" r="6" />
        <path d="M86 86 L112 56 M92 90 L116 60 M86 86 C 80 92 82 98 90 96 L92 90" />
      </g>
    </>
  ),
  // Gamepad → game development
  gamepad: (
    <>
      <g className="fill" filter="url(#pencil)">
        <path d="M30 34 L90 34 C 106 34 114 60 110 76 C 106 92 92 90 84 78 L76 68 L44 68 L36 78 C 28 90 14 92 10 76 C 6 60 14 34 30 34 Z" fill="var(--lilac)" />
        <circle cx="84" cy="48" r="5" fill="var(--tomato)" />
        <circle cx="94" cy="58" r="5" fill="var(--mustard)" />
      </g>
      <g {...INK}>
        <path d="M30 34 L90 34 C 106 34 114 60 110 76 C 106 92 92 90 84 78 L76 68 L44 68 L36 78 C 28 90 14 92 10 76 C 6 60 14 34 30 34 Z" />
        <path d="M24 54 L42 54 M33 45 L33 63" />
        <circle cx="84" cy="48" r="5" />
        <circle cx="94" cy="58" r="5" />
        <path d="M60 34 C 60 22 70 22 70 12" />
      </g>
    </>
  ),
  // Magnifying glass over a bug → testing
  magnifier: (
    <>
      <g className="fill" filter="url(#pencil)">
        <ellipse cx="48" cy="48" rx="10" ry="13" fill="var(--teal)" />
        <circle cx="48" cy="32" r="6" fill="var(--ink)" />
        <circle cx="50" cy="46" r="30" fill="var(--powder)" opacity="0.55" />
        <path d="M72 68 L102 94 L94 100 L66 74 Z" fill="var(--kraft-dark)" />
      </g>
      <g {...INK}>
        <ellipse cx="48" cy="48" rx="10" ry="13" />
        <path d="M38 42 L30 38 M38 50 L28 50 M38 58 L30 62 M58 42 L66 38 M58 50 L68 50 M58 58 L66 62 M45 27 L42 20 M51 27 L54 20" strokeWidth="2.2" />
        <circle cx="50" cy="46" r="30" />
        <path d="M72 68 L102 94 L94 100 L66 74" />
      </g>
    </>
  ),
};

DRAWINGS.robot = (
  // Little robot → AI tools
  <>
    <g className="fill" filter="url(#pencil)">
      <rect x="34" y="34" width="52" height="40" rx="10" fill="var(--sky)" />
      <rect x="40" y="76" width="40" height="22" rx="6" fill="var(--mint)" />
      <circle cx="60" cy="14" r="6" fill="var(--tomato)" />
      <rect x="44" y="60" width="32" height="6" rx="3" fill="var(--paper-light)" />
    </g>
    <g fill="none" stroke="var(--ink)" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round">
      <rect x="34" y="34" width="52" height="40" rx="10" />
      <rect x="40" y="76" width="40" height="22" rx="6" />
      <path d="M60 20 L60 34 M34 50 L24 46 M86 50 L96 46" />
      <circle cx="60" cy="14" r="6" />
      <path d="M48 60 L48 66 M56 60 L56 66 M64 60 L64 66 M72 60 L72 66" strokeWidth={2} />
    </g>
    <circle cx="49" cy="48" r="5" fill="var(--ink)" />
    <circle cx="71" cy="48" r="5" fill="var(--ink)" />
    <circle cx="50.5" cy="46.5" r="1.6" fill="#fff" />
    <circle cx="72.5" cy="46.5" r="1.6" fill="#fff" />
  </>
);

export default function ToolObject({ kind, size = 120 }) {
  return (
    <svg className="tool-object" viewBox="-4 -10 128 112" width={size} height={size * 0.875} aria-hidden="true" focusable="false">
      {DRAWINGS[kind]}
    </svg>
  );
}
