import { useEffect, useId, useRef, useState } from "react";
import { THEMES } from "./registry.js";
import { useThemeSwitch } from "./ThemeContext.js";
import "./ThemeSwitcher.css";

/** A little four-colour palette icon. */
function PaletteIcon() {
  return (
    <svg className="ts__icon" viewBox="0 0 20 20" aria-hidden="true" focusable="false">
      <circle cx="6" cy="6" r="4" fill="#ffd23f" />
      <circle cx="14" cy="6" r="4" fill="#e4513a" />
      <circle cx="6" cy="14" r="4" fill="#4fb0a3" />
      <circle cx="14" cy="14" r="4" fill="#3d5afe" />
    </svg>
  );
}

/**
 * "Theme" button + panel listing all four themes. Lives inside each theme's
 * navigation; each theme styles it through --ts-* custom properties.
 *
 * Keyboard: Enter/Space opens · arrows move between themes · Enter picks ·
 * Escape closes and returns focus to the button.
 */
export default function ThemeSwitcher({ className = "" }) {
  const { themeId, switchTo, busy } = useThemeSwitch();
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);
  const buttonRef = useRef(null);
  const optionRefs = useRef([]);
  const panelId = useId();
  const active = THEMES.find((t) => t.id === themeId);

  // Focus the current theme when the panel opens; close on outside click / Escape
  useEffect(() => {
    if (!open) return;
    const idx = Math.max(0, THEMES.findIndex((t) => t.id === themeId));
    optionRefs.current[idx]?.focus();

    const onDown = (e) => {
      if (!rootRef.current?.contains(e.target)) setOpen(false);
    };
    const onKey = (e) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open, themeId]);

  const onOptionKey = (e, i) => {
    const step = e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : e.key === "ArrowUp" || e.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    optionRefs.current[(i + step + THEMES.length) % THEMES.length]?.focus();
  };

  const pick = (id) => {
    setOpen(false);
    if (id !== themeId) switchTo(id);
  };

  return (
    <div ref={rootRef} className={`ts ${open ? "is-open" : ""} ${className}`}>
      <button
        ref={buttonRef}
        type="button"
        className="ts__button"
        aria-haspopup="true"
        aria-expanded={open}
        aria-controls={panelId}
        disabled={busy}
        onClick={() => setOpen((o) => !o)}
      >
        <PaletteIcon />
        <span className="ts__button-label">Theme</span>
        <span className="ts__button-current">{active?.name}</span>
      </button>

      {open && (
        <div id={panelId} className="ts__panel">
          <p className="ts__title">Choose a theme</p>
          <p className="ts__subtitle">Same portfolio, four personalities.</p>

          <div className="ts__options" role="radiogroup" aria-label="Portfolio theme">
            {THEMES.map((t, i) => {
              const selected = t.id === themeId;
              return (
                <button
                  key={t.id}
                  ref={(el) => (optionRefs.current[i] = el)}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  tabIndex={selected ? 0 : -1}
                  className={`ts__option ${selected ? "is-selected" : ""}`}
                  onClick={() => pick(t.id)}
                  onKeyDown={(e) => onOptionKey(e, i)}
                >
                  <span className="ts__swatches" aria-hidden="true">
                    {t.swatches.map((c) => (
                      <i key={c} style={{ background: c }} />
                    ))}
                  </span>
                  <span className="ts__text">
                    <span className="ts__name">
                      <span className="ts__num">{t.number}</span> {t.name}
                    </span>
                    <span className="ts__blurb">{t.blurb}</span>
                  </span>
                  <span className="ts__check" aria-hidden="true">
                    {selected ? "✓" : ""}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
