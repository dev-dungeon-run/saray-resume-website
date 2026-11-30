import { useEffect, useId, useState } from "react";
import { CRITTER_ART } from "./critters.js";
import "./Critter.css";

/**
 * A little interactive character.
 *  • idle:   wobbles like a hand-drawn animation, and blinks
 *  • hover:  changes expression and does a jelly squish
 *  • click:  says something in a speech bubble (click again to hide)
 *
 * kind:  inky | pip | blink | noodle | gloom | housey
 * says:  what it says when clicked
 * name:  its name, read out to screen readers
 * side:  which side the bubble appears on ("left" | "right")
 */
export default function Critter({ kind, says, name, size = 110, side = "right", className = "", style }) {
  const [talking, setTalking] = useState(false);
  const bubbleId = useId();
  const Art = CRITTER_ART[kind];

  // The bubble closes itself after a few seconds
  useEffect(() => {
    if (!talking) return;
    const t = setTimeout(() => setTalking(false), 4200);
    return () => clearTimeout(t);
  }, [talking]);

  return (
    <span className={`critter critter--${kind} ${talking ? "is-talking" : ""} ${className}`} style={style}>
      <button
        type="button"
        className="critter__btn"
        onClick={() => setTalking((t) => !t)}
        aria-label={`${name} — click to hear what it says`}
        aria-describedby={talking ? bubbleId : undefined}
      >
        <svg className="critter__art" viewBox="0 0 120 120" width={size} height={size} aria-hidden="true" focusable="false">
          <Art />
        </svg>
      </button>
      <span id={bubbleId} className={`critter__bubble say critter__bubble--${side}`} role="status">
        {talking ? says : ""}
      </span>
    </span>
  );
}
