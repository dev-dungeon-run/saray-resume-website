import { useCallback, useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { CHAPTERS } from "./data/portfolio.js";
import { scrollToChapter, startReveals, startScrollEffects } from "./lib/motion.js";
import { shouldShowSplash } from "./lib/splash.js";
import Loader from "./components/Loader.jsx";
import ComicNav from "./components/ComicNav.jsx";
import ClickFx from "./components/ClickFx.jsx";
import Cover from "./sections/Cover.jsx";
import Origin from "./sections/Origin.jsx";
import Powers from "./sections/Powers.jsx";
import Missions from "./sections/Missions.jsx";
import Journey from "./sections/Journey.jsx";
import Bubbles from "./sections/Bubbles.jsx";
import Contact from "./sections/Contact.jsx";

/**
 * The whole portfolio: one scrolling comic book, chapter by chapter.
 * isFirstLoad: the opening splash only plays when the comic is the theme
 * you land on — not when you switch to it from another theme.
 */
export default function ComicBook({ isFirstLoad = true }) {
  const [showSplash] = useState(() => isFirstLoad && shouldShowSplash());
  const [opened, setOpened] = useState(!showSplash);
  const [active, setActive] = useState("cover");
  const { pathname } = useLocation();

  const handleOpen = useCallback(() => setOpened(true), []);

  // Scroll reveals + parallax start once the cover is open
  useEffect(() => {
    if (!opened) return;
    const stopReveals = startReveals();
    const stopScroll = startScrollEffects();
    return () => {
      stopReveals();
      stopScroll();
    };
  }, [opened]);

  // Highlight the chapter that's in the middle of the screen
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

  // Old links to #/resume land on the story chapter
  useEffect(() => {
    if (pathname === "/resume") scrollToChapter("origin");
  }, [pathname]);

  return (
    <>
      <a className="skip-link" href="#main" onClick={(e) => { e.preventDefault(); scrollToChapter("origin"); }}>
        Skip to content
      </a>

      {showSplash && <Loader onOpen={handleOpen} />}
      <ComicNav active={active} />
      <ClickFx />

      {/* Shared SVG filter: gives small decorations a hand-inked wobble (.wobble) */}
      <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true" focusable="false">
        <filter id="ink-wobble">
          <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="3" />
          <feDisplacementMap in="SourceGraphic" scale="3" />
        </filter>
      </svg>

      <main id="main">
        <Cover opened={opened} />
        <Origin />
        <Powers />
        <Missions />
        <Journey />
        <Bubbles />
        <Contact />
      </main>
    </>
  );
}
