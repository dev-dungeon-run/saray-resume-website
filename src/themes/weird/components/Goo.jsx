// A wobbly, dripping top edge for a scene. It takes its colour from the
// scene's --scene-bg, so it looks like the new location oozing over the last.

const EDGES = [
  "M0 90 L0 46 C 90 20 170 64 260 44 C 350 24 430 58 520 40 C 610 22 700 60 790 42 C 880 26 970 56 1060 38 C 1120 28 1170 40 1200 36 L1200 90 Z",
  "M0 90 L0 30 C 120 60 200 18 320 40 C 440 62 520 22 640 38 C 760 54 840 16 960 34 C 1060 50 1140 30 1200 44 L1200 90 Z",
  "M0 90 L0 52 C 70 30 150 30 230 48 C 330 70 400 26 500 30 C 620 36 690 64 800 54 C 900 44 980 20 1080 30 C 1140 36 1180 50 1200 48 L1200 90 Z",
];

// Drips hang below the edge (x position, width, length)
const DRIPS = [
  [140, 26, 40],
  [430, 18, 30],
  [690, 30, 52],
  [980, 20, 34],
];

export default function Goo({ variant = 0 }) {
  return (
    <svg className="goo" viewBox="0 0 1200 90" preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <path d={EDGES[variant % EDGES.length]} />
      {DRIPS.map(([x, w, h], i) => (
        <path
          key={i}
          className="drip"
          style={{ "--dd": `${-i * 1.1}s` }}
          d={`M${x - w / 2} 80 C ${x - w / 2} ${80 + h * 0.6}, ${x - w * 0.15} ${80 + h}, ${x} ${80 + h} C ${x + w * 0.15} ${80 + h}, ${x + w / 2} ${80 + h * 0.6}, ${x + w / 2} 80 Z`}
        />
      ))}
    </svg>
  );
}
