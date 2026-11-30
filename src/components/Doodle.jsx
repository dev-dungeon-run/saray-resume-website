// Hand-drawn SVG doodles that "draw themselves" when scrolled into view
// (data-reveal="draw" + stroke-dashoffset in motion.css).

const PATHS = {
  star: "M50 6 L61 38 L95 38 L67 58 L78 92 L50 71 L22 92 L33 58 L5 38 L39 38 Z",
  sparkle: "M50 8 C 54 40, 60 46, 92 50 C 60 54, 54 60, 50 92 C 46 60, 40 54, 8 50 C 40 46, 46 40, 50 8 Z",
  swirl: "M50 50 m-4 0 a4 4 0 1 1 8 0 a10 10 0 1 1 -18 0 a18 18 0 1 1 30 0 a26 26 0 1 1 -44 0 a34 34 0 1 1 60 0",
  arrow: "M8 70 C 30 20, 70 20, 88 50 M88 50 L70 46 M88 50 L84 32",
  "arrow-down": "M50 6 C 30 30, 70 50, 50 90 M50 90 L36 76 M50 90 L62 74",
  "arrow-left": "M94 40 C 70 70, 40 20, 10 52 M10 52 L28 50 M10 52 L18 68",
  underline: "M4 60 C 25 48, 45 70, 65 55 S 90 50, 96 58",
  loop: "M4 60 C 20 40, 30 80, 40 56 S 50 30, 56 58 S 70 76, 78 50 S 90 40, 96 60",
  heart: "M50 86 C 10 60, 6 30, 28 20 C 40 15, 48 24, 50 32 C 52 24, 60 15, 72 20 C 94 30, 90 60, 50 86 Z",
  zigzag: "M4 50 L20 30 L36 70 L52 30 L68 70 L84 30 L96 50",
  cloud: "M20 66 C 6 66 6 46 22 46 C 22 30 44 28 50 40 C 56 26 80 28 80 44 C 96 42 98 66 82 66 Z",
  flower: "M50 50 m0 -6 a10 10 0 1 1 6 6 a10 10 0 1 1 -6 6 a10 10 0 1 1 -6 -6 a10 10 0 1 1 6 -6 M50 56 C 50 70, 46 84, 50 96",
  bolt: "M58 4 L28 54 L50 54 L40 96 L74 40 L52 40 Z",
  scribble: "M10 20 C 30 10, 60 30, 90 18 M8 40 C 40 28, 60 50, 92 38 M10 60 C 36 48, 66 70, 90 58 M12 80 C 40 68, 64 90, 88 78",
  "circle-scribble": "M50 12 C 82 10 96 34 92 56 C 88 82 60 92 38 88 C 14 84 4 60 10 38 C 16 18 40 8 62 14 C 70 16 76 20 80 24",
  dots: "M20 30 l0 0 M50 18 l0 0 M80 34 l0 0 M34 64 l0 0 M66 70 l0 0 M50 90 l0 0",
  grass: "M20 90 C 22 70 18 60 14 54 M30 90 C 30 66 34 56 40 50 M42 90 C 44 72 48 64 56 60",
};

/**
 * shape:  any key of PATHS
 * color:  stroke colour (CSS)
 * size:   px (square); pass width/height via style for other aspect ratios
 * delay:  ms before it starts drawing
 * stretch: fill the box instead of staying square (for underlines)
 */
export default function Doodle({ shape = "star", color = "var(--ink)", size = 60, stroke = 4, className = "", style, delay = 0, fill = "none", stretch = false }) {
  return (
    <svg
      className={`doodle ${className}`}
      viewBox={stretch ? "0 25 100 60" : "0 0 100 100"}
      preserveAspectRatio={stretch ? "none" : undefined}
      width={size}
      height={size}
      data-reveal="draw"
      style={{ "--d": `${delay}ms`, overflow: "visible", ...style }}
      aria-hidden="true"
      focusable="false"
    >
      <path
        d={PATHS[shape]}
        fill={fill}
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
