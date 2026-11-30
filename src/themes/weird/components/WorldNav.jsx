import { useEffect, useRef, useState } from "react";
import { FaMapMarkedAlt, FaTimes } from "react-icons/fa";
import { CHAPTERS } from "../data/portfolio.js";
import { scrollToChapter } from "../lib/motion.js";
import ThemeSwitcher from "../../ThemeSwitcher.jsx";
/**
 * Top navigation: a gooey pill of locations (desktop) or a "map" button
 * that opens a full-screen map of the Weirdlands (phones).
 */
export default function WorldNav({ active }) {
  const [open, setOpen] = useState(false);
  const pendingJump = useRef(null);

  // Mobile map: Escape closes it, the page doesn't scroll behind it,
  // and the chosen location is jumped to once the scroll lock is released.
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

  return (
    <nav className="world-nav" aria-label="Locations">
      <div className="world-nav__slime" aria-hidden="true">
        <span />
      </div>

      <div className="world-nav__bar">
        <button type="button" className="world-nav__home" onClick={() => go("cover")} aria-label="Back to the portal">
          <span className="world-nav__eye" aria-hidden="true">
            <span />
          </span>
          the Weirdlands
        </button>

        <ul className="world-nav__list">
          {CHAPTERS.map((c) => (
            <li key={c.id}>
              <button
                type="button"
                className={`world-nav__link ${active === c.id ? "is-active" : ""}`}
                style={{ "--loc": c.color }}
                aria-current={active === c.id ? "location" : undefined}
                onClick={() => go(c.id)}
              >
                {c.label}
              </button>
            </li>
          ))}
        </ul>

        <ThemeSwitcher className="world-nav__theme" />

        <button
          type="button"
          className="world-nav__map-btn"
          aria-expanded={open}
          aria-controls="world-map-menu"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <FaTimes aria-hidden="true" /> : <FaMapMarkedAlt aria-hidden="true" />}
          {open ? "close" : "map"}
        </button>
      </div>

      <div id="world-map-menu" className={`world-map ${open ? "is-open" : ""}`} hidden={!open}>
        <p className="world-map__title">where to?</p>
        <ul className="world-map__list">
          {CHAPTERS.map((c, i) => (
            <li key={c.id} style={{ "--i": i, "--loc": c.color }}>
              <button type="button" className={active === c.id ? "is-active" : ""} onClick={() => go(c.id)}>
                <span className="world-map__num">{i + 1}</span>
                {c.label}
                {active === c.id && <span className="world-map__here">you are here</span>}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
