import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { CHAPTERS } from "./data/portfolio.js";
import { scrollToChapter, startEyeTracking, startReveals, startScrollEffects } from "./lib/motion.js";
import WorldDefs from "./components/WorldDefs.jsx";
import WorldNav from "./components/WorldNav.jsx";
import Companion from "./components/Companion.jsx";
import CursorFly from "./components/CursorFly.jsx";
import Portal from "./scenes/Portal.jsx";
import FieldGuide from "./scenes/FieldGuide.jsx";
import Lab from "./scenes/Lab.jsx";
import Vault from "./scenes/Vault.jsx";
import WorldMap from "./scenes/WorldMap.jsx";
import Transmitter from "./scenes/Transmitter.jsx";

/** The whole portfolio: a tour of the Weirdlands, one location at a time. */
export default function World() {
  const [active, setActive] = useState("cover");
  const { pathname } = useLocation();

  // Scroll reveals, parallax, scroll-drawn paths and cursor-following eyes
  useEffect(() => {
    const stops = [startReveals(), startScrollEffects(), startEyeTracking()];
    return () => stops.forEach((stop) => stop());
  }, []);

  // Which location is in the middle of the screen
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    CHAPTERS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  // Old links to #/resume land on the Field Guide
  useEffect(() => {
    if (pathname === "/resume") scrollToChapter("about");
  }, [pathname]);

  return (
    <>
      <a
        className="skip-link"
        href="#about"
        onClick={(e) => {
          e.preventDefault();
          scrollToChapter("about");
        }}
      >
        Skip to content
      </a>

      <WorldDefs />
      <WorldNav active={active} />
      <CursorFly />
      <Companion active={active} />

      <main className="world">
        <Portal />
        <FieldGuide />
        <Lab />
        <Vault />
        <WorldMap />
        <Transmitter />
      </main>
    </>
  );
}
