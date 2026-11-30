import { useEffect, useRef } from "react";
import { fly, FLY_EATEN } from "../lib/fly.js";
import { hasFinePointer, prefersReducedMotion } from "../lib/motion.js";
import "./CursorFly.css";

/**
 * A small fly that lazily follows the mouse pointer, buzzing in little loops.
 * Mouse users only; never with reduced motion. Gloop the frog sometimes eats it.
 */
export default function CursorFly() {
  const ref = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion() || !hasFinePointer()) return;
    const el = ref.current;
    let tx = window.innerWidth / 2;
    let ty = window.innerHeight / 2;
    let x = tx;
    let y = ty;
    let t = 0;
    let frame = 0;
    let respawn = 0;

    fly.alive = true;
    el.classList.add("is-alive");

    const onMove = (e) => {
      tx = e.clientX;
      ty = e.clientY;
    };

    const loop = () => {
      t += 0.06;
      // lag behind the pointer, plus a small figure-eight buzz around it
      x += (tx + 34 + Math.cos(t * 2) * 14 - x) * 0.06;
      y += (ty - 26 + Math.sin(t * 3) * 10 - y) * 0.06;
      fly.x = x;
      fly.y = y;
      el.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) rotate(${Math.cos(t * 2) * 20}deg)`;
      frame = requestAnimationFrame(loop);
    };

    const onEaten = () => {
      fly.alive = false;
      el.classList.remove("is-alive");
      clearTimeout(respawn);
      respawn = setTimeout(() => {
        fly.alive = true;
        el.classList.add("is-alive");
      }, 3500);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener(FLY_EATEN, onEaten);
    frame = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(respawn);
      fly.alive = false;
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener(FLY_EATEN, onEaten);
    };
  }, []);

  return (
    <div ref={ref} className="cursor-fly" aria-hidden="true">
      <svg viewBox="0 0 40 30" width="30" height="22">
        <ellipse className="cursor-fly__wing" cx="14" cy="8" rx="9" ry="6" fill="rgba(245,231,207,0.75)" stroke="#2b1a20" strokeWidth="1.5" />
        <ellipse className="cursor-fly__wing cursor-fly__wing--b" cx="24" cy="8" rx="9" ry="6" fill="rgba(245,231,207,0.75)" stroke="#2b1a20" strokeWidth="1.5" />
        <ellipse cx="20" cy="18" rx="9" ry="7" fill="#3b2340" stroke="#2b1a20" strokeWidth="1.5" />
        <circle cx="25" cy="16" r="3.2" fill="#d63a6a" />
        <circle cx="25.6" cy="15.4" r="1" fill="#fff" />
      </svg>
    </div>
  );
}
