import { useEffect } from "react";
import { hasFinePointer, prefersReducedMotion } from "../lib/motion.js";
import "./ClickFx.css";

const WORDS = ["POW!", "ZAP!", "CLICK!", "BAM!", "POP!", "WHAM!", "BOOP!"];
const COLORS = ["var(--yellow)", "var(--pink)", "var(--sky)", "var(--orange)"];

/**
 * Pops a little sound effect where you click any link or button.
 * Mouse users only, and never with reduced motion. Purely visual.
 */
export default function ClickFx() {
  useEffect(() => {
    if (prefersReducedMotion() || !hasFinePointer()) return;
    let n = 0;

    const onPointerDown = (e) => {
      if (e.button !== 0 || !e.target.closest("a, button, [role='button']")) return;
      const el = document.createElement("span");
      el.className = "click-fx sfx";
      el.textContent = WORDS[n % WORDS.length];
      el.style.left = `${e.clientX}px`;
      el.style.top = `${e.clientY}px`;
      el.style.setProperty("--sfx-fill", COLORS[n % COLORS.length]);
      el.style.setProperty("--fx-rot", `${(n % 2 ? 1 : -1) * (8 + (n % 3) * 4)}deg`);
      el.setAttribute("aria-hidden", "true");
      n++;
      document.body.appendChild(el);
      el.addEventListener("animationend", () => el.remove(), { once: true });
    };

    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, []);

  return null;
}
