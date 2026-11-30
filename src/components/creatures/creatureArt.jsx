// ============================================================
// The Weirdlands' residents — original characters, drawn as SVG
// (viewBox 0 0 160 160). Shared structure:
//   .grit group     → coloured fills with crayon grain (#grit)
//   ink outlines    → dark brown strokes
//   [data-eye]      → pupils that follow the cursor (lib/motion.js)
//   .lid            → eyelids that blink
//   .mood-idle / .mood-happy / .mood-shock → expressions, swapped by CSS
// ============================================================

const INK = { fill: "none", stroke: "var(--ink)", strokeWidth: 3.5, strokeLinecap: "round", strokeLinejoin: "round" };
const THIN = { ...INK, strokeWidth: 2.5 };

/** One cartoon eyeball with a pupil that tracks the cursor. */
function Eye({ cx, cy, r, pupil = r * 0.48, reach = r * 0.4, lidFill, white = "var(--cream)", veins = false }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill={white} />
      {veins && (
        <path
          d={`M${cx - r * 0.9} ${cy - r * 0.2} q ${r * 0.3} ${r * 0.1} ${r * 0.45} ${-r * 0.05} M${cx + r * 0.85} ${cy + r * 0.3} q ${-r * 0.3} 0 ${-r * 0.4} ${-r * 0.15}`}
          stroke="var(--hotpink)"
          strokeWidth="1.4"
          fill="none"
        />
      )}
      <g data-eye={reach}>
        <circle cx={cx} cy={cy} r={pupil} fill="var(--ink)" />
        <circle cx={cx - pupil * 0.35} cy={cy - pupil * 0.35} r={pupil * 0.3} fill="#fff" />
      </g>
      <circle cx={cx} cy={cy} r={r} {...THIN} />
      {lidFill && <ellipse className="lid" cx={cx} cy={cy} rx={r + 1.5} ry={r + 1.5} fill={lidFill} stroke="var(--ink)" strokeWidth="2.5" />}
    </g>
  );
}

/** Gloop — a cheerful frog in a tiny necktie. The site's companion. */
export function Gloop() {
  const body = "M28 118 C 18 88 40 70 80 70 C 120 70 142 88 132 118 C 126 140 102 150 80 150 C 58 150 34 140 28 118 Z";
  return (
    <>
      <g className="grit" filter="url(#grit)">
        <circle cx="52" cy="64" r="24" fill="var(--frog)" />
        <circle cx="108" cy="64" r="24" fill="var(--frog)" />
        <path d={body} fill="var(--frog)" />
        <ellipse cx="80" cy="124" rx="32" ry="21" fill="var(--butter)" />
        <path d="M118 84 C 136 96 136 124 120 140 C 128 120 128 100 118 84 Z" fill="url(#shade)" />
        <circle cx="44" cy="102" r="7" fill="var(--bubblegum)" opacity="0.8" />
        <circle cx="116" cy="102" r="7" fill="var(--bubblegum)" opacity="0.8" />
        {/* the tie */}
        <path d="M74 112 L86 112 L83 118 L77 118 Z" fill="var(--hotpink)" />
        <path d="M77 118 L83 118 L88 140 L80 148 L72 140 Z" fill="var(--hotpink)" />
        <path d="M76 126 L85 124 M74 134 L86 132" stroke="var(--butter)" strokeWidth="2.5" />
      </g>
      <g {...INK}>
        <path d="M30 70 C 28 46 46 36 60 42 M100 42 C 114 36 132 46 130 70" />
        <path d={body} />
        <path d="M74 112 L86 112 L83 118 L77 118 Z M77 118 L72 140 L80 148 L88 140 L83 118" strokeWidth="2.6" />
        <path d="M44 148 C 40 154 30 154 28 150 M116 148 C 120 154 130 154 132 150" />
      </g>
      <Eye cx={52} cy={62} r={15} pupil={7.5} reach={5} lidFill="var(--frog)" />
      <Eye cx={108} cy={62} r={15} pupil={7.5} reach={5} lidFill="var(--frog)" />
      <path className="mood-idle" d="M48 96 Q80 116 112 96" {...INK} />
      <g className="mood-happy">
        <path d="M46 94 Q80 132 114 94 Z" fill="var(--maroon)" stroke="var(--ink)" strokeWidth="3.5" strokeLinejoin="round" />
        <path d="M66 112 Q80 102 94 112 Q88 122 80 122 Q72 122 66 112 Z" fill="var(--bubblegum)" />
      </g>
      <ellipse className="mood-shock" cx="80" cy="104" rx="9" ry="11" fill="var(--maroon)" stroke="var(--ink)" strokeWidth="3" />
    </>
  );
}

/** Molar — a pink grin with one veiny eye and far too many teeth. */
export function Molar() {
  const body = "M24 96 C 18 52 50 22 88 24 C 128 26 146 60 138 96 C 132 128 108 148 80 146 C 50 144 28 126 24 96 Z";
  const teeth = [];
  for (let i = 0; i < 9; i++) {
    const x = 36 + i * 10.5;
    teeth.push(`M${x} 96 L${x + 5} ${108 + (i % 2) * 3} L${x + 10} 96 Z`);
  }
  return (
    <>
      <g className="grit" filter="url(#grit)">
        <path d={body} fill="var(--bubblegum)" />
        <path d="M120 40 C 144 64 142 110 118 136 C 132 108 134 70 120 40 Z" fill="url(#shade)" />
        <path d="M30 94 C 60 102 104 102 132 94 C 124 128 104 140 80 140 C 54 140 36 124 30 94 Z" fill="var(--maroon)" />
        <path d="M58 128 Q80 112 102 128 Q92 138 80 138 Q68 138 58 128 Z" fill="var(--hotpink)" />
        {teeth.map((d, i) => <path key={i} d={d} fill="var(--cream)" />)}
        <circle cx="40" cy="58" r="5" fill="var(--hotpink)" opacity="0.7" />
        <circle cx="50" cy="44" r="3.5" fill="var(--hotpink)" opacity="0.7" />
      </g>
      <g {...INK}>
        <path d={body} />
        <path d="M30 94 C 60 102 104 102 132 94 C 124 128 104 140 80 140 C 54 140 36 124 30 94 Z" />
        {teeth.map((d, i) => <path key={i} d={d} strokeWidth="2" />)}
      </g>
      <Eye cx={84} cy={58} r={22} pupil={9} reach={7} lidFill="var(--bubblegum)" veins />
      <path className="mood-happy" d="M60 30 Q70 22 80 30 M90 30 Q100 22 110 30" {...THIN} />
    </>
  );
}

/** Trio — a worried three-eyed bean holding a mug of something. */
export function Trio() {
  const body = "M52 30 C 76 14 112 26 112 62 L 112 120 C 112 146 52 150 48 120 L 46 62 C 46 46 46 36 52 30 Z";
  return (
    <>
      <g className="grit" filter="url(#grit)">
        <path d={body} fill="var(--sage)" />
        <path d="M100 34 C 116 52 116 120 106 142 C 110 110 110 60 100 34 Z" fill="url(#shade)" />
        <rect x="104" y="96" width="26" height="28" rx="4" fill="var(--salmon)" />
        <ellipse cx="117" cy="98" rx="13" ry="3" fill="var(--maroon)" />
      </g>
      <g {...INK}>
        <path d={body} />
        <rect x="104" y="96" width="26" height="28" rx="4" />
        <path d="M130 104 C 140 104 140 118 130 118" />
        <path d="M110 92 C 106 84 116 82 112 74 M120 92 C 116 84 126 82 122 74" {...THIN} opacity="0.6" />
        <path d="M96 110 C 100 106 104 106 106 108" />
        <path d="M62 146 L60 156 M96 146 L98 156" />
      </g>
      <Eye cx={66} cy={56} r={11} reach={4} lidFill="var(--sage)" />
      <Eye cx={94} cy={52} r={11} reach={4} lidFill="var(--sage)" />
      <Eye cx={80} cy={78} r={9} reach={3} lidFill="var(--sage)" />
      {/* worried brows */}
      <path d="M56 40 L74 44 M104 38 L86 42" {...INK} />
      <path className="mood-idle" d="M68 104 q4 -5 8 0 q4 5 8 0 q4 -5 8 0" {...THIN} />
      <path className="mood-happy" d="M66 100 Q80 116 94 100" {...INK} />
      <ellipse className="mood-shock" cx="80" cy="106" rx="6" ry="8" fill="var(--maroon)" stroke="var(--ink)" strokeWidth="3" />
    </>
  );
}

/** Snoot — a salmon alien with a pig snout, tiny horns and an underbite. */
export function Snoot() {
  const head = "M22 88 C 18 50 50 28 82 30 C 118 32 144 56 140 92 C 136 128 110 146 80 146 C 48 146 26 124 22 88 Z";
  return (
    <>
      <g className="grit" filter="url(#grit)">
        <path d="M40 40 L30 14 L56 32 Z M120 40 L132 14 L104 32 Z" fill="var(--butter)" />
        <path d={head} fill="var(--salmon)" />
        <path d="M118 44 C 144 70 140 118 112 140 C 128 110 132 74 118 44 Z" fill="url(#shade)" />
        <ellipse cx="80" cy="88" rx="30" ry="22" fill="var(--hotpink)" />
        <ellipse cx="68" cy="88" rx="7" ry="10" fill="var(--maroon)" />
        <ellipse cx="92" cy="88" rx="7" ry="10" fill="var(--maroon)" />
        <path d="M54 122 Q80 132 106 122 L102 130 Q80 140 58 130 Z" fill="var(--maroon)" />
        <path d="M60 122 L64 110 L68 124 Z M92 124 L96 110 L100 122 Z" fill="var(--cream)" />
      </g>
      <g {...INK}>
        <path d="M40 40 L30 14 L56 32 M120 40 L132 14 L104 32" />
        <path d={head} />
        <ellipse cx="80" cy="88" rx="30" ry="22" />
        <path d="M54 122 Q80 132 106 122" />
        <path d="M60 122 L64 110 L68 124 M92 124 L96 110 L100 122" strokeWidth="2.4" />
        <path d="M40 104 l-6 4 M38 112 l-6 2 M120 104 l6 4 M122 112 l6 2" {...THIN} />
      </g>
      <Eye cx={58} cy={58} r={8} pupil={4} reach={2.5} white="var(--chartreuse)" lidFill="var(--salmon)" />
      <Eye cx={102} cy={58} r={8} pupil={4} reach={2.5} white="var(--chartreuse)" lidFill="var(--salmon)" />
      <path className="mood-happy" d="M46 44 Q58 38 70 44 M90 44 Q102 38 114 44" {...THIN} />
    </>
  );
}

/** Stalky — a lavender alien who keeps its three eyes on stalks. */
export function Stalky() {
  const body = "M44 150 C 36 120 44 84 80 82 C 116 84 124 120 116 150 Z";
  return (
    <>
      <g {...INK}>
        <path d="M64 86 C 58 64 44 54 38 40 M80 82 C 80 60 82 44 80 26 M96 86 C 104 66 116 58 124 44" strokeWidth="4" />
      </g>
      <g className="grit" filter="url(#grit)">
        <path d={body} fill="var(--lavender)" />
        <path d="M104 92 C 122 108 122 136 114 150 L104 150 C 112 130 112 110 104 92 Z" fill="url(#shade)" />
        <path d="M58 122 Q80 136 102 122 Q100 134 80 136 Q60 134 58 122 Z" fill="var(--maroon)" />
      </g>
      <path d={body} {...INK} />
      <path d="M58 122 Q80 136 102 122" {...INK} />
      <Eye cx={38} cy={34} r={12} reach={4} lidFill="var(--lavender)" />
      <Eye cx={80} cy={20} r={14} reach={5} lidFill="var(--lavender)" />
      <Eye cx={124} cy={38} r={12} reach={4} lidFill="var(--lavender)" />
      <path className="mood-idle" d="M62 120 L98 120" {...THIN} opacity="0" />
      <path className="mood-happy" d="M60 112 L68 108 M100 112 L92 108" {...THIN} />
    </>
  );
}

/** Skully — a cheerful little skull scuttling around on spider legs. */
export function Skully() {
  return (
    <>
      <g {...INK} strokeWidth="3.2">
        <path className="leg leg--a" d="M50 104 C 34 98 22 106 14 124 M48 114 C 34 114 26 126 22 142 M56 122 C 46 130 42 140 42 154" />
        <path className="leg leg--b" d="M110 104 C 126 98 138 106 146 124 M112 114 C 126 114 134 126 138 142 M104 122 C 114 130 118 140 118 154" />
      </g>
      <g className="grit" filter="url(#grit)">
        <path d="M34 72 C 30 40 54 20 80 20 C 106 20 130 40 126 72 C 124 92 112 98 108 108 L108 124 L52 124 L52 108 C 48 98 36 92 34 72 Z" fill="var(--butter)" />
        <path d="M110 34 C 130 50 130 86 110 104 C 120 82 120 54 110 34 Z" fill="url(#shade)" />
        <path d="M74 90 L80 80 L86 90 Z" fill="var(--ink)" />
      </g>
      <g {...INK}>
        <path d="M34 72 C 30 40 54 20 80 20 C 106 20 130 40 126 72 C 124 92 112 98 108 108 L108 124 L52 124 L52 108 C 48 98 36 92 34 72 Z" />
        <path d="M64 124 L64 112 M80 124 L80 112 M96 124 L96 112" strokeWidth="2.6" />
        <path d="M74 90 L80 80 L86 90 Z" strokeWidth="2.4" />
      </g>
      <Eye cx={60} cy={64} r={15} pupil={5.5} reach={6} white="var(--ink)" />
      <Eye cx={100} cy={64} r={15} pupil={5.5} reach={6} white="var(--ink)" />
      <path className="mood-happy" d="M58 104 Q80 118 102 104" {...INK} />
    </>
  );
}

/** Peepers — a potted plant whose buds are eyeballs. They blink out of sync. */
export function Peepers() {
  return (
    <>
      <g {...INK} stroke="var(--frog-dark)" strokeWidth="4">
        <path d="M80 110 C 78 80 60 66 44 54 M80 110 C 82 76 84 56 82 30 M80 110 C 86 84 104 70 120 58" />
      </g>
      <g className="grit" filter="url(#grit)">
        <path d="M80 110 C 66 96 54 98 46 104 C 58 106 70 108 80 110 Z" fill="var(--sage)" />
        <path d="M80 110 C 96 94 108 96 116 102 C 104 106 92 108 80 110 Z" fill="var(--frog)" />
        <path d="M46 108 L114 108 L104 152 L56 152 Z" fill="var(--orange)" />
        <path d="M100 112 L112 112 L104 150 L96 150 Z" fill="url(#hatch)" />
        <rect x="42" y="104" width="76" height="12" rx="4" fill="var(--salmon)" />
      </g>
      <g {...INK}>
        <path d="M46 116 L56 152 L104 152 L114 116" />
        <rect x="42" y="104" width="76" height="12" rx="4" />
      </g>
      <Eye cx={44} cy={52} r={13} reach={4} lidFill="var(--frog)" />
      <Eye cx={82} cy={28} r={15} reach={5} lidFill="var(--frog)" />
      <Eye cx={120} cy={56} r={12} reach={4} lidFill="var(--frog)" />
    </>
  );
}

/** Longneck — a very tall creature with a very small head and very round glasses. */
export function Longneck() {
  return (
    <>
      <g className="grit" filter="url(#grit)">
        <path d="M56 150 C 52 128 60 116 72 112 L72 50 C 72 40 88 40 88 50 L88 112 C 100 116 108 128 104 150 Z" fill="var(--chartreuse)" />
        <ellipse cx="80" cy="36" rx="22" ry="18" fill="var(--chartreuse)" />
        <path d="M84 50 L88 50 L88 112 L84 112 Z" fill="url(#shade)" />
        <circle cx="72" cy="128" r="4" fill="var(--orange)" />
        <circle cx="90" cy="138" r="5" fill="var(--orange)" />
        <circle cx="80" cy="90" r="3" fill="var(--orange)" />
      </g>
      <g {...INK}>
        <path d="M56 150 C 52 128 60 116 72 112 L72 50 M88 50 L88 112 C 100 116 108 128 104 150" />
        <ellipse cx="80" cy="36" rx="22" ry="18" />
        <path d="M64 16 L60 4 M96 16 L100 4" />
      </g>
      <Eye cx={72} cy={34} r={7} pupil={3.2} reach={2} />
      <Eye cx={90} cy={34} r={7} pupil={3.2} reach={2} />
      {/* round glasses */}
      <g {...THIN}>
        <circle cx="72" cy="34" r="9.5" />
        <circle cx="90" cy="34" r="9.5" />
        <path d="M81.5 34 L80.5 34 M62.5 32 L58 30 M99.5 32 L104 30" />
      </g>
      <path className="mood-idle" d="M76 46 Q82 49 88 45" {...THIN} />
      <path className="mood-happy" d="M72 44 Q81 54 90 44" {...THIN} />
    </>
  );
}

/** Floater — a jellyfish alien that drifts through the air trailing tentacles. */
export function Floater() {
  return (
    <>
      <g {...INK} stroke="var(--lavender)" strokeWidth="4">
        <path className="tent" d="M54 92 C 48 112 60 124 52 146" />
        <path className="tent" d="M72 96 C 68 116 80 128 74 152" />
        <path className="tent" d="M90 96 C 96 116 84 128 92 150" />
        <path className="tent" d="M108 92 C 114 110 104 122 112 142" />
      </g>
      <g className="grit" filter="url(#grit)">
        <path d="M30 88 C 24 48 52 20 82 20 C 112 20 140 46 132 88 C 110 98 54 98 30 88 Z" fill="var(--teal)" opacity="0.92" />
        <path d="M112 30 C 136 50 136 80 128 90 C 122 70 122 50 112 30 Z" fill="url(#shade)" />
        <circle cx="58" cy="42" r="6" fill="var(--cream)" opacity="0.7" />
      </g>
      <path d="M30 88 C 24 48 52 20 82 20 C 112 20 140 46 132 88 C 110 98 54 98 30 88 Z" {...INK} />
      <Eye cx={66} cy={62} r={10} reach={3.5} lidFill="var(--teal)" />
      <Eye cx={98} cy={62} r={10} reach={3.5} lidFill="var(--teal)" />
      <path className="mood-happy" d="M74 78 Q82 86 90 78" {...THIN} />
    </>
  );
}

/** Tentacle — just a curious tentacle. Lives behind things. */
export function Tentacle() {
  const arm = "M60 160 C 56 120 70 100 92 88 C 116 76 124 50 108 36 C 96 26 80 34 84 48 C 88 58 100 56 98 48";
  return (
    <>
      <path d={arm} fill="none" stroke="var(--ink)" strokeWidth="30" strokeLinecap="round" />
      <path d={arm} fill="none" stroke="var(--teal)" strokeWidth="24" strokeLinecap="round" filter="url(#grit)" />
      <g fill="var(--bubblegum)" stroke="var(--ink)" strokeWidth="2">
        <circle cx="70" cy="128" r="4.5" />
        <circle cx="78" cy="106" r="4.5" />
        <circle cx="96" cy="94" r="4" />
        <circle cx="112" cy="78" r="4" />
        <circle cx="118" cy="56" r="3.5" />
      </g>
    </>
  );
}
