import { useCallback } from "react";
import { hasFinePointer, prefersReducedMotion } from "./motion.js";

/**
 * 3D "lift the panel off the page" tilt that follows the mouse.
 * Writes --rx / --ry / --gx / --gy on the element; CSS decides how to use them.
 * Only active for mouse users without reduced motion (touch gets tap feedback instead).
 */
export function useTilt(maxDeg = 8) {
  const onPointerMove = useCallback(
    (e) => {
      if (e.pointerType !== "mouse" || !hasFinePointer() || prefersReducedMotion()) return;
      const el = e.currentTarget;
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width; // 0..1
      const y = (e.clientY - r.top) / r.height;
      el.style.setProperty("--ry", `${((x - 0.5) * 2 * maxDeg).toFixed(2)}deg`);
      el.style.setProperty("--rx", `${((0.5 - y) * 2 * maxDeg).toFixed(2)}deg`);
      el.style.setProperty("--gx", `${(x * 100).toFixed(1)}%`);
      el.style.setProperty("--gy", `${(y * 100).toFixed(1)}%`);
    },
    [maxDeg]
  );

  const onPointerLeave = useCallback((e) => {
    const el = e.currentTarget;
    el.style.removeProperty("--rx");
    el.style.removeProperty("--ry");
  }, []);

  return { onPointerMove, onPointerLeave };
}
