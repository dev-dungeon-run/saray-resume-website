/**
 * Shared SVG filters + patterns for every drawing in the Weirdlands. Rendered once.
 *  • #grit    → crayon / coloured-pencil grain on fills (use on fill groups only)
 *  • #wobble  → slightly uneven, hand-inked outlines
 *  • #shade   → halftone dots for shadows (fill="url(#shade)")
 *  • #hatch   → pencil hatching for darker shadows
 */
export default function WorldDefs() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true" focusable="false">
      <defs>
        <filter id="grit" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="1.3" numOctaves="2" seed="11" result="noise" />
          <feColorMatrix in="noise" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  2.6 0 0 0 -0.45" result="mask" />
          <feComposite in="SourceGraphic" in2="mask" operator="in" />
        </filter>

        <filter id="wobble" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="5" />
          <feDisplacementMap in="SourceGraphic" scale="2.4" />
        </filter>

        <pattern id="shade" width="5" height="5" patternUnits="userSpaceOnUse">
          <circle cx="2.5" cy="2.5" r="1.15" fill="#2b1a20" opacity="0.45" />
        </pattern>

        <pattern id="hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
          <line x1="0" y1="0" x2="0" y2="6" stroke="#2b1a20" strokeWidth="1.3" opacity="0.4" />
        </pattern>
      </defs>
    </svg>
  );
}
