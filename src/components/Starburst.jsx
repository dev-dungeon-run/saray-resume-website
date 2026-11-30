import "./Starburst.css";

/** Points of a spiky "explosion" polygon inside a 200x200 box. */
function burstPoints(spikes, inner, outer, jitter) {
  const pts = [];
  for (let i = 0; i < spikes * 2; i++) {
    const angle = (Math.PI * i) / spikes - Math.PI / 2;
    // Deterministic wobble so the shape looks hand-cut but never changes between renders
    const wobble = i % 2 === 0 ? 1 + Math.sin(i * 12.9898) * jitter : 1;
    const r = (i % 2 === 0 ? outer : inner) * wobble;
    pts.push(`${(100 + Math.cos(angle) * r).toFixed(1)},${(100 + Math.sin(angle) * r).toFixed(1)}`);
  }
  return pts.join(" ");
}

/**
 * Comic explosion shape with lettering in the middle.
 * color: any CSS colour for the fill. size: CSS length.
 */
export default function Starburst({
  children,
  color = "var(--yellow)",
  size = "160px",
  spikes = 14,
  className = "",
  decorative = false,
}) {
  return (
    <div
      className={`starburst ${className}`}
      style={{ "--burst-fill": color, "--burst-size": size }}
      aria-hidden={decorative || undefined}
    >
      <svg viewBox="0 0 200 200" className="starburst__shape" aria-hidden="true" focusable="false">
        <polygon points={burstPoints(spikes, 62, 96, 0.08)} className="starburst__back" />
        <polygon points={burstPoints(spikes, 62, 96, 0.08)} className="starburst__front" />
      </svg>
      {children && <span className="starburst__text">{children}</span>}
    </div>
  );
}
