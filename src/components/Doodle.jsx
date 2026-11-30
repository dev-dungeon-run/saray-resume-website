// Hand-drawn SVG doodles that "draw themselves" when scrolled into view
// (via data-reveal="draw" + stroke-dashoffset in motion.css).

const PATHS = {
  star: "M50 6 L61 38 L95 38 L67 58 L78 92 L50 71 L22 92 L33 58 L5 38 L39 38 Z",
  swirl: "M50 50 m-4 0 a4 4 0 1 1 8 0 a10 10 0 1 1 -18 0 a18 18 0 1 1 30 0 a26 26 0 1 1 -44 0 a34 34 0 1 1 60 0",
  arrow: "M8 70 C 30 20, 70 20, 88 50 M88 50 L70 46 M88 50 L84 32",
  underline: "M4 60 C 25 48, 45 70, 65 55 S 90 50, 96 58",
  heart: "M50 86 C 10 60, 6 30, 28 20 C 40 15, 48 24, 50 32 C 52 24, 60 15, 72 20 C 94 30, 90 60, 50 86 Z",
  sparkle: "M50 8 C 54 40, 60 46, 92 50 C 60 54, 54 60, 50 92 C 46 60, 40 54, 8 50 C 40 46, 46 40, 50 8 Z",
  zigzag: "M4 50 L20 30 L36 70 L52 30 L68 70 L84 30 L96 50",
};

export default function Doodle({ shape = "star", color = "var(--ink)", size = 60, stroke = 4, className = "", style, delay = 0 }) {
  return (
    <svg
      className={`doodle ${className}`}
      viewBox="0 0 100 100"
      width={size}
      height={size}
      data-reveal="draw"
      style={{ "--d": `${delay}ms`, ...style }}
      aria-hidden="true"
      focusable="false"
    >
      <path
        d={PATHS[shape]}
        fill="none"
        stroke={color}
        strokeWidth={stroke}
        strokeLinecap="round"
        strokeLinejoin="round"
        pathLength="600"
        style={{ "--len": 600 }}
      />
    </svg>
  );
}
