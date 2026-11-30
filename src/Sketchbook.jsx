import { useCallback, useEffect, useMemo, useState } from "react";
import { useLocation } from "react-router-dom";
import { CHAPTERS } from "./data/portfolio.js";
import { FoundContext } from "./lib/found.js";
import { scrollToChapter, startEyeTracking, startReveals, startScrollEffects } from "./lib/motion.js";
import SketchFilters from "./components/SketchFilters.jsx";
import PageTabs from "./components/PageTabs.jsx";
import ClickFx from "./components/ClickFx.jsx";
import Opening from "./pages/Opening.jsx";
import About from "./pages/About.jsx";
import Toolbox from "./pages/Toolbox.jsx";
import Projects from "./pages/Projects.jsx";
import Path from "./pages/Path.jsx";
import Letter from "./pages/Letter.jsx";

/** The whole portfolio: one hand-drawn sketchbook, page by page. */
export default function Sketchbook() {
  const [active, setActive] = useState("cover");
  const [found, setFound] = useState(() => new Set());
  const { pathname } = useLocation();

  const markFound = useCallback((id) => {
    setFound((prev) => (prev.has(id) ? prev : new Set(prev).add(id)));
  }, []);
  const foundValue = useMemo(() => ({ found, markFound }), [found, markFound]);

  // Scroll reveals, parallax, scroll-drawn paths and googly eyes
  useEffect(() => {
    const stops = [startReveals(), startScrollEffects(), startEyeTracking()];
    return () => stops.forEach((stop) => stop());
  }, []);

  // Which page is in the middle of the screen → highlights its index tab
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

  // Old links to #/resume land on the About page
  useEffect(() => {
    if (pathname === "/resume") scrollToChapter("about");
  }, [pathname]);

  return (
    <FoundContext.Provider value={foundValue}>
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

      <SketchFilters />
      <PageTabs active={active} />
      <ClickFx />

      <main className="sketchbook">
        <Opening />
        <About />
        <Toolbox />
        <Projects />
        <Path />
        <Letter />
      </main>
    </FoundContext.Provider>
  );
}
