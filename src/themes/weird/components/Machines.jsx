// Project "inventions" (viewBox 0 0 220 220). Animated through CSS classes
// on the parent (.machine.is-running) — see Vault.css.

const INK = { fill: "none", stroke: "var(--ink)", strokeWidth: 4, strokeLinecap: "round", strokeLinejoin: "round" };

function Eye({ cx, cy, r }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill="var(--cream)" stroke="var(--ink)" strokeWidth="3" />
      <circle data-eye={r * 0.4} cx={cx} cy={cy} r={r * 0.45} fill="var(--ink)" />
    </g>
  );
}

/** Toon Cafe → a coffee machine with eyes, teeth and a cup that fills up. */
export function CoffeeBeast() {
  return (
    <svg className="machine-art" viewBox="0 0 220 220" aria-hidden="true" focusable="false">
      <g className="machine-art__steam" {...INK} strokeWidth="3">
        <path d="M150 168 C 142 156 158 150 150 138" />
        <path d="M166 168 C 158 154 174 148 166 134" />
      </g>
      <g className="machine-art__body">
        <g filter="url(#grit)">
          <path d="M40 30 C 40 16 180 16 180 30 L176 150 L44 150 Z" fill="var(--salmon)" />
          <path d="M150 26 C 172 30 176 60 172 146 L160 146 C 166 90 164 50 150 26 Z" fill="url(#shade)" />
          <rect x="36" y="150" width="148" height="24" rx="6" fill="var(--maroon)" />
          <path className="machine-art__mouth" d="M62 96 Q110 128 158 96 Q150 124 110 126 Q70 124 62 96 Z" fill="var(--maroon)" />
        </g>
        <path d="M40 30 C 40 16 180 16 180 30 L176 150 L44 150 Z" {...INK} />
        <rect x="36" y="150" width="148" height="24" rx="6" {...INK} />
        <path className="machine-art__mouth-line" d="M62 96 Q110 128 158 96" {...INK} />
        {/* teeth */}
        <g fill="var(--cream)" stroke="var(--ink)" strokeWidth="2.2" strokeLinejoin="round">
          <path d="M74 103 L80 114 L86 107 Z M92 110 L98 121 L104 112 Z M116 112 L122 121 L128 110 Z M134 107 L140 114 L146 103 Z" />
        </g>
        <Eye cx={82} cy={58} r={16} />
        <Eye cx={138} cy={58} r={16} />
        {/* dials */}
        <circle cx="60" cy="134" r="7" fill="var(--chartreuse)" stroke="var(--ink)" strokeWidth="3" />
        <circle cx="160" cy="134" r="7" fill="var(--teal)" stroke="var(--ink)" strokeWidth="3" />
        {/* nozzle */}
        <rect x="100" y="174" width="20" height="12" fill="var(--ink)" />
      </g>
      {/* cup */}
      <g className="machine-art__cup">
        <path d="M88 196 L132 196 L128 216 L92 216 Z" fill="var(--cream)" stroke="var(--ink)" strokeWidth="3.5" strokeLinejoin="round" />
        <rect className="machine-art__coffee" x="92" y="198" width="36" height="16" fill="var(--maroon)" />
        <path d="M132 200 C 142 200 142 210 130 212" {...INK} strokeWidth="3" />
      </g>
      <path className="machine-art__stream" d="M110 186 L110 198" stroke="var(--maroon)" strokeWidth="6" strokeLinecap="round" />
    </svg>
  );
}

/** Flappy Bird → a cannon on wheels that launches a very surprised bird. */
export function BirdCannon() {
  return (
    <svg className="machine-art" viewBox="0 0 220 220" aria-hidden="true" focusable="false">
      {/* the bird (sits in the barrel until launched) */}
      <g className="machine-art__bird">
        <ellipse cx="160" cy="70" rx="17" ry="14" fill="var(--butter)" stroke="var(--ink)" strokeWidth="3" />
        <path d="M175 68 L188 72 L175 76 Z" fill="var(--orange)" stroke="var(--ink)" strokeWidth="2.5" strokeLinejoin="round" />
        <circle cx="166" cy="65" r="5" fill="var(--cream)" stroke="var(--ink)" strokeWidth="2" />
        <circle cx="167" cy="65" r="2.2" fill="var(--ink)" />
        <path className="machine-art__wing" d="M148 70 C 140 58 154 54 158 66 Z" fill="var(--cream)" stroke="var(--ink)" strokeWidth="2.5" strokeLinejoin="round" />
      </g>
      <g className="machine-art__body">
        <g filter="url(#grit)">
          <path d="M36 150 L150 66 C 160 60 176 74 168 86 L66 176 Z" fill="var(--teal)" />
          <path d="M60 168 L160 82 L168 86 L66 176 Z" fill="url(#shade)" />
          <ellipse cx="159" cy="76" rx="14" ry="20" transform="rotate(-38 159 76)" fill="var(--teal-dark)" />
          <circle cx="62" cy="178" r="26" fill="var(--hotpink)" />
          <circle cx="120" cy="184" r="20" fill="var(--hotpink)" />
        </g>
        <path d="M36 150 L150 66 C 160 60 176 74 168 86 L66 176 Z" {...INK} />
        <ellipse cx="159" cy="76" rx="14" ry="20" transform="rotate(-38 159 76)" {...INK} strokeWidth="3" />
        <circle cx="62" cy="178" r="26" {...INK} />
        <circle cx="120" cy="184" r="20" {...INK} />
        <path d="M62 160 L62 196 M44 178 L80 178 M120 168 L120 200 M104 184 L136 184" {...INK} strokeWidth="2.5" />
        <Eye cx={92} cy={118} r={13} />
        <Eye cx={116} cy={100} r={11} />
        {/* fuse */}
        <path d="M40 148 C 28 140 30 124 20 118" {...INK} strokeWidth="3" />
        <circle className="machine-art__spark" cx="20" cy="116" r="6" fill="var(--chartreuse)" stroke="var(--ink)" strokeWidth="2" />
      </g>
    </svg>
  );
}
