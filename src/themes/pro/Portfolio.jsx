import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { CHAPTERS } from "./data/portfolio.js";
import { scrollToChapter, startReveals, startScrollEffects } from "./lib/motion.js";
import SiteNav from "./components/SiteNav.jsx";
import Hero from "./sections/Hero.jsx";
import About from "./sections/About.jsx";
import Skills from "./sections/Skills.jsx";
import Work from "./sections/Work.jsx";
import Experience from "./sections/Experience.jsx";
import Contact from "./sections/Contact.jsx";

/** The whole portfolio: a single, editorial page. */
export default function Portfolio() {
  const [active, setActive] = useState("top");
  const { pathname } = useLocation();

  // Scroll reveals + reading progress
  useEffect(() => {
    const stops = [startReveals(), startScrollEffects()];
    return () => stops.forEach((stop) => stop());
  }, []);

  // Which section is in the middle of the screen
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

  // Old links to #/resume land on About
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

      <SiteNav active={active} />

      <main>
        <Hero />
        <About />
        <Skills />
        <Work />
        <Experience />
        <Contact />
      </main>
    </>
  );
}
