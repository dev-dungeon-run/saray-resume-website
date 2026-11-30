/**
 * SVG filters shared by every drawing on the page. Rendered once.
 *  • #pencil  → speckled, colored-pencil fill (put it on fill groups only,
 *               so the ink outlines stay crisp)
 *  • #wobble  → slightly uneven, hand-inked outlines
 */
export default function SketchFilters() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true" focusable="false">
      <defs>
        <filter id="pencil" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="1.1" numOctaves="2" seed="7" result="noise" />
          {/* Turn the noise into an alpha mask: mostly solid, with small paper-white gaps */}
          <feColorMatrix in="noise" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  3.2 0 0 0 -0.75" result="mask" />
          <feComposite in="SourceGraphic" in2="mask" operator="in" />
        </filter>

        <filter id="wobble" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="2" seed="3" />
          <feDisplacementMap in="SourceGraphic" scale="2.6" />
        </filter>
      </defs>
    </svg>
  );
}
