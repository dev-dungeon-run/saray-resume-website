import { useEffect, useState } from "react";
import { markSplashSeen } from "../lib/splash.js";
import "./Loader.css";

const MIN_SHOW_MS = 1300;
const OPEN_MS = 800;

/**
 * Opening splash: a comic cover whose two halves swing open to reveal the site.
 * Render it only when shouldShowSplash() is true. Skippable with a click or any key.
 * Calls onOpen the moment the halves start opening, so the page can start its
 * own entrance animations right then.
 */
export default function Loader({ onOpen }) {
  const [phase, setPhase] = useState("show");

  // While showing: wait for the minimum time + fonts, or a skip
  useEffect(() => {
    if (phase !== "show") return;
    document.documentElement.classList.add("is-loading");

    let cancelled = false;
    const minDelay = new Promise((r) => setTimeout(r, MIN_SHOW_MS));
    const fontsReady = document.fonts?.ready ?? Promise.resolve();
    Promise.all([minDelay, fontsReady]).then(() => !cancelled && setPhase("open"));

    const skip = () => setPhase("open");
    window.addEventListener("keydown", skip);
    return () => {
      cancelled = true;
      window.removeEventListener("keydown", skip);
    };
  }, [phase]);

  // Opening: release the page, then unmount after the animation
  useEffect(() => {
    if (phase !== "open") return;
    document.documentElement.classList.remove("is-loading");
    markSplashSeen();
    onOpen?.();
    const t = setTimeout(() => setPhase("done"), OPEN_MS);
    return () => clearTimeout(t);
  }, [phase, onOpen]);

  if (phase === "done") return null;

  return (
    <div className={`loader loader--${phase}`} onClick={() => setPhase("open")} role="presentation">
      <div className="loader__half loader__half--left pop-dots" />
      <div className="loader__half loader__half--right halftone" />

      <div className="loader__content">
        <p className="loader__issue">Issue #01</p>
        <p className="loader__title sfx">SARAY</p>
        <p className="loader__sub">An interactive comic portfolio</p>
        <div className="loader__ink" aria-hidden="true">
          <span />
        </div>
        <p className="loader__hint">Opening the cover… (click to skip)</p>
      </div>
    </div>
  );
}
