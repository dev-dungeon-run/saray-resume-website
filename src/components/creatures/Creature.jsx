import { useEffect, useId, useRef, useState } from "react";
import { hasFinePointer, prefersReducedMotion } from "../../lib/motion.js";
import { CREATURES } from "./index.js";
import "./Creature.css";

/**
 * A resident of the Weirdlands.
 *  • idle:    hand-drawn "boil" jitter, random blinking, optional drift/waddle
 *  • hover:   happy face
 *  • click:   shocked face + squish, and it says the next line from `says`
 *  • skittish: runs away from the mouse when it gets too close
 *
 * kind:   gloop | molar | trio | snoot | stalky | skully | peepers | longneck | floater | tentacle
 * says:   a line, or a list of lines to cycle through
 * motion: "none" | "drift" | "waddle"
 * side:   which side the speech bubble opens on
 */
export default function Creature({
  kind,
  name,
  says,
  size = 140,
  motion = "none",
  skittish = false,
  side = "right",
  className = "",
  style,
}) {
  const Art = CREATURES[kind];
  const lines = Array.isArray(says) ? says : says ? [says] : [];
  const [line, setLine] = useState(-1); // index of the line being said, -1 = quiet
  const [shocked, setShocked] = useState(false);
  const bubbleId = useId();
  const rootRef = useRef(null);
  const count = useRef(0);

  // Bubble closes itself; shock face is brief
  useEffect(() => {
    if (line < 0) return;
    const t = setTimeout(() => setLine(-1), 4200);
    return () => clearTimeout(t);
  }, [line]);

  useEffect(() => {
    if (!shocked) return;
    const t = setTimeout(() => setShocked(false), 700);
    return () => clearTimeout(t);
  }, [shocked]);

  // Skittish creatures scoot away from the cursor (mouse users, motion allowed)
  useEffect(() => {
    if (!skittish || prefersReducedMotion() || !hasFinePointer()) return;
    const el = rootRef.current;
    let frame = 0;
    const onMove = (e) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        const cx = r.left + r.width / 2 - (parseFloat(el.dataset.fx) || 0);
        const cy = r.top + r.height / 2 - (parseFloat(el.dataset.fy) || 0);
        const dx = cx - e.clientX;
        const dy = cy - e.clientY;
        const dist = Math.hypot(dx, dy) || 1;
        const radius = r.width * 1.3;
        const push = dist < radius ? (1 - dist / radius) * radius * 0.9 : 0;
        const fx = (dx / dist) * push;
        const fy = (dy / dist) * push * 0.6;
        el.dataset.fx = fx;
        el.dataset.fy = fy;
        el.style.setProperty("--flee-x", `${fx.toFixed(1)}px`);
        el.style.setProperty("--flee-y", `${fy.toFixed(1)}px`);
        el.classList.toggle("is-fleeing", push > 4);
      });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
    };
  }, [skittish]);

  const onClick = () => {
    setShocked(true);
    if (lines.length) {
      setLine(count.current % lines.length);
      count.current += 1;
    }
  };

  const talking = line >= 0;

  return (
    <span
      ref={rootRef}
      className={`creature creature--${kind} creature--${motion} ${skittish ? "creature--skittish" : ""} ${className}`}
      style={{ ...style, "--size": `${size}px` }}
    >
      <button
        type="button"
        className={`creature__btn ${shocked ? "is-shocked" : ""} ${talking ? "is-talking" : ""}`}
        onClick={onClick}
        aria-label={`${name}${lines.length ? " — click and it'll say something" : ""}`}
        aria-describedby={talking ? bubbleId : undefined}
      >
        <svg className="creature__art" viewBox="0 0 160 160" width={size} height={size} aria-hidden="true" focusable="false">
          <Art />
        </svg>
      </button>
      <span id={bubbleId} className={`creature__bubble speech creature__bubble--${side}`} role="status">
        {talking ? lines[line] : ""}
      </span>
    </span>
  );
}
