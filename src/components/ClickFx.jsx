import { useEffect } from "react";
import { hasFinePointer, prefersReducedMotion } from "../lib/motion.js";
import "./ClickFx.css";

// Tiny doodles that get scribbled where you click
const SHAPES = [
  "M50 8 C 54 40, 60 46, 92 50 C 60 54, 54 60, 50 92 C 46 60, 40 54, 8 50 C 40 46, 46 40, 50 8 Z", // sparkle
  "M50 86 C 10 60, 6 30, 28 20 C 40 15, 48 24, 50 32 C 52 24, 60 15, 72 20 C 94 30, 90 60, 50 86 Z", // heart
  "M50 6 L61 38 L95 38 L67 58 L78 92 L50 71 L22 92 L33 58 L5 38 L39 38 Z", // star
  "M50 50 m-4 0 a4 4 0 1 1 8 0 a10 10 0 1 1 -18 0 a18 18 0 1 1 30 0", // swirl
];
const COLORS = ["var(--tomato)", "var(--pink)", "var(--teal)", "var(--mustard)"];

/**
 * Scribbles a little doodle wherever you click (mouse users only, never with
 * reduced motion). Purely decorative.
 */
export default function ClickFx() {
  useEffect(() => {
    if (prefersReducedMotion() || !hasFinePointer()) return;
    let n = 0;

    const onPointerDown = (e) => {
      if (e.button !== 0) return;
      const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      svg.setAttribute("viewBox", "0 0 100 100");
      svg.setAttribute("class", "click-fx");
      svg.setAttribute("aria-hidden", "true");
      svg.style.left = `${e.clientX}px`;
      svg.style.top = `${e.clientY}px`;
      svg.style.setProperty("--fx-rot", `${(n % 2 ? 1 : -1) * (10 + (n % 3) * 8)}deg`);

      const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
      path.setAttribute("d", SHAPES[n % SHAPES.length]);
      path.setAttribute("pathLength", "100");
      path.setAttribute("fill", "none");
      path.setAttribute("stroke", COLORS[n % COLORS.length]);
      path.setAttribute("stroke-width", "7");
      path.setAttribute("stroke-linecap", "round");
      path.setAttribute("stroke-linejoin", "round");
      svg.appendChild(path);
      n++;

      document.body.appendChild(svg);
      // The path's own draw animation also fires animationend (it bubbles), so wait for the svg's
      svg.addEventListener("animationend", (ev) => ev.target === svg && svg.remove());
    };

    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, []);

  return null;
}
