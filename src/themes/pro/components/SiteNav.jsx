import { useEffect, useRef, useState } from "react";
import { FiArrowDownRight, FiMenu, FiX } from "react-icons/fi";
import { CHAPTERS, CONTACT, PROFILE } from "../data/portfolio.js";
import { scrollToChapter } from "../lib/motion.js";
import ThemeSwitcher from "../../ThemeSwitcher.jsx";
const LINKS = CHAPTERS.filter((c) => c.id !== "top");

/**
 * Sticky top bar: name, numbered section links with an active indicator,
 * a résumé button, and a hairline reading-progress bar. On small screens
 * the links move into a full-screen menu.
 */
export default function SiteNav({ active }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pendingJump = useRef(null);

  // Solid background once you leave the hero
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Mobile menu: Escape closes it, the page doesn't scroll behind it, and a
  // chosen section is scrolled to once the scroll lock has been released.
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
    if (!open) return scrollToChapter(id);
    pendingJump.current = id;
    setOpen(false);
  };

  // Light text while over the dark hero (and the dark contact section)
  const onDark = !open && (active === "top" || active === "contact");

  return (
    <header className={`site-nav ${scrolled ? "is-scrolled" : ""} ${onDark ? "on-dark" : ""} ${open ? "is-open" : ""}`}>
      <div className="site-nav__bar">
        <button type="button" className="site-nav__brand" onClick={() => go("top")}>
          <span className="site-nav__mark" aria-hidden="true">
            SM
          </span>
          <span className="site-nav__name">{PROFILE.fullName}</span>
        </button>

        <nav aria-label="Sections">
          <ul className="site-nav__links">
            {LINKS.map((c) => (
              <li key={c.id}>
                <button
                  type="button"
                  className={`site-nav__link ${active === c.id ? "is-active" : ""}`}
                  aria-current={active === c.id ? "true" : undefined}
                  onClick={() => go(c.id)}
                >
                  <span className="site-nav__index">{c.index}</span>
                  {c.label}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <ThemeSwitcher className="site-nav__theme" />

        <a className="btn site-nav__cv" href={CONTACT.cv.href} download={CONTACT.cv.fileName}>
          Résumé <FiArrowDownRight aria-hidden="true" className="btn__down" />
        </a>

        <button
          type="button"
          className="site-nav__toggle"
          aria-expanded={open}
          aria-controls="site-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <FiX aria-hidden="true" /> : <FiMenu aria-hidden="true" />}
        </button>
      </div>

      <div className="site-nav__progress" aria-hidden="true">
        <span />
      </div>

      <div id="site-menu" className="site-menu" hidden={!open}>
        <ol className="site-menu__list">
          {LINKS.map((c, i) => (
            <li key={c.id} style={{ "--i": i }}>
              <button type="button" className={active === c.id ? "is-active" : ""} onClick={() => go(c.id)}>
                <span className="site-menu__index">{c.index}</span>
                {c.label}
              </button>
            </li>
          ))}
        </ol>
        <a className="btn site-menu__cv" href={CONTACT.cv.href} download={CONTACT.cv.fileName}>
          Download résumé <FiArrowDownRight aria-hidden="true" />
        </a>
      </div>
    </header>
  );
}
