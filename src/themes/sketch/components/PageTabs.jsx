import { useEffect, useRef, useState } from "react";
import { FaPencilAlt, FaTimes } from "react-icons/fa";
import { CHAPTERS } from "../data/portfolio.js";
import { HIDDEN_TOTAL, useFound } from "../lib/found.js";
import { scrollToChapter } from "../lib/motion.js";
import ThemeSwitcher from "../../ThemeSwitcher.jsx";
const TAB_COLORS = ["var(--mustard)", "var(--pink)", "var(--mint)", "var(--sky)", "var(--lilac)", "var(--tomato)"];

function FoundCounter() {
  const { found } = useFound();
  const n = found.size;
  return (
    <p className={`found-counter ${n === HIDDEN_TOTAL ? "is-complete" : ""}`} aria-live="polite">
      <span className="found-counter__label">hidden lil' guys found</span>
      <span className="found-counter__count">
        {n}/{HIDDEN_TOTAL}
      </span>
    </p>
  );
}

/**
 * Navigation as coloured index tabs sticking out of the right edge (desktop),
 * or a pencil button that opens a sticky-note contents page (mobile).
 */
export default function PageTabs({ active }) {
  const [open, setOpen] = useState(false);
  const pendingJump = useRef(null);

  // Mobile menu: Escape closes it, the page doesn't scroll behind it,
  // and a page picked from it is jumped to once the scroll lock is released.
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
    <nav className="page-tabs" aria-label="Sketchbook pages">
      {/* Reading progress: a highlighter stroke across the top */}
      <div className="page-tabs__progress" aria-hidden="true">
        <span />
      </div>

      {/* Theme switcher, pinned top-right like a corner tab */}
      <div className="page-tabs__theme">
        <ThemeSwitcher />
      </div>

      {/* Desktop: index tabs */}
      <ul className="page-tabs__list">
        {CHAPTERS.map((c, i) => (
          <li key={c.id}>
            <button
              type="button"
              className={`page-tab ${active === c.id ? "is-active" : ""}`}
              style={{ "--tab-c": TAB_COLORS[i % TAB_COLORS.length], "--i": i }}
              aria-current={active === c.id ? "true" : undefined}
              onClick={() => go(c.id)}
            >
              <span className="page-tab__num">{c.page}</span>
              <span className="page-tab__label">{c.label}</span>
            </button>
          </li>
        ))}
      </ul>

      <div className="page-tabs__counter">
        <FoundCounter />
      </div>

      {/* Mobile: pencil button + sticky-note contents */}
      <button
        type="button"
        className="page-tabs__toggle"
        aria-expanded={open}
        aria-controls="contents-note"
        onClick={() => setOpen((o) => !o)}
      >
        {open ? <FaTimes aria-hidden="true" /> : <FaPencilAlt aria-hidden="true" />}
        <span>{open ? "close" : "pages"}</span>
      </button>

      <div id="contents-note" className={`contents-note ${open ? "is-open" : ""}`} hidden={!open}>
        <div className="contents-note__paper sticky">
          <p className="contents-note__title">contents :)</p>
          <ol>
            {CHAPTERS.map((c, i) => (
              <li key={c.id} style={{ "--i": i }}>
                <button type="button" className={active === c.id ? "is-active" : ""} onClick={() => go(c.id)}>
                  <span className="contents-note__num">p.{c.page}</span> {c.label}
                </button>
              </li>
            ))}
          </ol>
          <FoundCounter />
        </div>
      </div>
    </nav>
  );
}
