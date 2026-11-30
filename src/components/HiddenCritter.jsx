import { useFound } from "../lib/found.js";
import { CRITTER_ART } from "./critters.js";
import "./HiddenCritter.css";

/**
 * A critter peeking out from behind something. Hovering makes it duck;
 * clicking it counts as "found" (see the counter in the page tabs).
 * edge: which side it peeks from — "bottom" | "left" | "right" | "top"
 */
export default function HiddenCritter({ id, kind, edge = "bottom", size = 64, style, className = "" }) {
  const { found, markFound } = useFound();
  const isFound = found.has(id);
  const Art = CRITTER_ART[kind];

  return (
    <button
      type="button"
      className={`hidden-critter hidden-critter--${edge} ${isFound ? "is-found" : ""} ${className}`}
      style={{ ...style, "--hc-size": `${size}px` }}
      onClick={() => markFound(id)}
      aria-label={isFound ? "Hidden critter (already found!)" : "A hidden critter is peeking out — click to find it"}
    >
      <svg viewBox="0 0 120 120" width={size} height={size} aria-hidden="true" focusable="false">
        <Art />
      </svg>
      <span className="hidden-critter__found note" aria-hidden="true">
        found me!
      </span>
    </button>
  );
}
