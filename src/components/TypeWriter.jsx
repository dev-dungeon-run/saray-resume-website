import { useEffect, useState } from "react";
import { prefersReducedMotion } from "../lib/motion.js";
import "./TypeWriter.css";

/**
 * Types `text` out letter by letter once `start` is true.
 * An invisible full copy reserves the final size, so nothing jumps while typing.
 * Screen readers always get the full sentence straight away.
 */
export default function TypeWriter({ text, start = true, speed = 28 }) {
  const [count, setCount] = useState(0);
  const instant = prefersReducedMotion();

  useEffect(() => {
    if (!start || instant) return;
    const id = setInterval(() => {
      setCount((c) => {
        if (c >= text.length) {
          clearInterval(id);
          return c;
        }
        return c + 1;
      });
    }, speed);
    return () => clearInterval(id);
  }, [start, instant, text, speed]);

  const shown = instant ? text.length : count;
  const done = shown >= text.length;

  return (
    <span className="typewriter">
      <span className="visually-hidden">{text}</span>
      <span className="typewriter__ghost" aria-hidden="true">
        {text}
      </span>
      <span className="typewriter__typed" aria-hidden="true">
        {text.slice(0, shown)}
        {!done && <span className="typewriter__caret">▌</span>}
      </span>
    </span>
  );
}
