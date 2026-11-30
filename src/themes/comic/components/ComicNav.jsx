import { useEffect, useRef, useState } from "react";
import { CHAPTERS } from "../data/portfolio.js";
import { scrollToChapter } from "../lib/motion.js";
import ThemeSwitcher from "../../ThemeSwitcher.jsx";
/**
 * Fixed top navigation: a cover badge, numbered chapter tabs (desktop),
 * a full-screen panel menu (mobile) and an ink "reading progress" bar.
 */
export default function ComicNav({ active }) {
  const [open, setOpen] = useState(false);
  const pendingJump = useRef(null);

  // Close the mobile menu with Escape, and stop the page scrolling behind it.
  // A chapter picked from the menu is jumped to here, once the scroll lock is released.
  useEffect(() => {
    if (!open) {
      if (pendingJump.current) {
        scrollToChapter(pendingJump.current);
        pendingJump.current = null;
      }
      return;
    }
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.documentElement.classList.add("menu-open");
    return () => {
      document.removeEventListener("keydown", onKey);
      document.documentElement.classList.remove("menu-open");
    };
  }, [open]);

  const go = (id) => {
    if (!open) {
      scrollToChapter(id);
      return;
    }
    // Close the menu first; the effect above does the jump after unlocking the page
    pendingJump.current = id;
    setOpen(false);
  };

  const chapters = CHAPTERS.filter((c) => c.id !== "cover");

  return (
    <nav className="comic-nav" aria-label="Chapters">
      <div className="comic-nav__bar">
        <button type="button" className="comic-nav__logo" onClick={() => go("cover")} aria-label="Back to the cover">
          <span className="comic-nav__logo-name">SARAY</span>
          <span className="comic-nav__logo-issue">#01</span>
        </button>

        <ul className="comic-nav__tabs">
          {chapters.map((c) => (
            <li key={c.id}>
              <button
                type="button"
                className={`comic-nav__tab ${active === c.id ? "is-active" : ""}`}
                aria-current={active === c.id ? "true" : undefined}
                onClick={() => go(c.id)}
              >
                <span className="comic-nav__num" aria-hidden="true">
                  {c.short}
                </span>
                {c.label}
              </button>
            </li>
          ))}
        </ul>

        <ThemeSwitcher className="comic-nav__theme" />

        <button
          type="button"
          className="comic-nav__menu-btn"
          aria-expanded={open}
          aria-controls="comic-menu"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      {/* Reading progress, filled by --scroll-progress from the scroll loop */}
      <div className="comic-nav__progress" aria-hidden="true">
        <span />
      </div>

      {/* Mobile: chapters as a page of panels */}
      <div id="comic-menu" className={`comic-menu halftone ${open ? "is-open" : ""}`} hidden={!open}>
        <ul className="comic-menu__grid">
          {CHAPTERS.map((c, i) => (
            <li key={c.id} style={{ "--i": i }}>
              <button type="button" className={`comic-menu__panel ${active === c.id ? "is-active" : ""}`} onClick={() => go(c.id)}>
                <span className="comic-menu__num">{c.id === "cover" ? "#01" : `Ch. ${c.short}`}</span>
                <span className="comic-menu__label">{c.label}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
