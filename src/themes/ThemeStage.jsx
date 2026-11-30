import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { getTheme, readSavedTheme, saveTheme } from "./registry.js";
import { ThemeContext } from "./ThemeContext.js";
import { prefersReducedMotion } from "../lib/motion.js";
import "./ThemeStage.css";

const CURTAIN_MS = 380;
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

/** The single <style> element that holds the active theme's CSS. */
function applyStyles(css) {
  let el = document.getElementById("theme-styles");
  if (!el) {
    el = document.createElement("style");
    el.id = "theme-styles";
    document.head.appendChild(el);
  }
  el.textContent = css;
}

/** Fonts, page colour and browser chrome colour for a theme. */
function applyChrome(theme) {
  const href = theme.fonts;
  if (href && !document.querySelector(`link[data-theme-fonts="${theme.id}"]`)) {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = href;
    link.dataset.themeFonts = theme.id;
    document.head.appendChild(link);
  }
  document.documentElement.dataset.theme = theme.id;
  document.documentElement.style.backgroundColor = theme.bg;
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", theme.themeColor);
}

/** Which shared section (intro, about, projects…) is currently in view. */
function sectionInView(theme) {
  const probe = window.innerHeight * 0.35;
  let found = "intro";
  for (const [key, id] of Object.entries(theme.sections)) {
    const el = document.getElementById(id);
    if (el && el.getBoundingClientRect().top <= probe) found = key;
  }
  return found;
}

/**
 * Renders the active theme and handles switching between themes:
 *   curtain in → load the next theme → swap styles + component →
 *   jump back to the same section → curtain out.
 * No page reload; the choice is remembered in localStorage.
 */
export default function ThemeStage() {
  const [current, setCurrent] = useState(null); // { theme, Component, firstLoad }
  const [curtain, setCurtain] = useState(null); // { colors, phase: "in" | "out" }
  const [busy, setBusy] = useState(false);
  const [announce, setAnnounce] = useState("");
  const pendingSection = useRef(null);
  const currentRef = useRef(null); // latest theme, for switchTo (which is created once)

  useEffect(() => {
    currentRef.current = current;
  }, [current]);

  // ---------- First load ----------
  useEffect(() => {
    let cancelled = false;
    const theme = getTheme(readSavedTheme());
    theme.load().then(([mod, css]) => {
      if (cancelled) return;
      applyStyles(css.default);
      applyChrome(theme);
      setCurrent({ theme, Component: mod.default, firstLoad: true });
    });
    return () => {
      cancelled = true;
    };
  }, []);

  // ---------- Switching ----------
  const switchTo = useCallback(async (id) => {
    const from = currentRef.current;
    if (!from || from.theme.id === id) return;
    const next = getTheme(id);
    const animate = !prefersReducedMotion();

    setBusy(true);
    pendingSection.current = sectionInView(from.theme);
    saveTheme(next.id);

    // Start loading straight away; the curtain covers the wait
    const loading = next.load();
    if (animate) {
      setCurtain({ colors: next.swatches, phase: "in" });
      await wait(CURTAIN_MS);
    }
    const [mod, css] = await loading;

    applyStyles(css.default);
    applyChrome(next);
    setCurrent({ theme: next, Component: mod.default, firstLoad: false });
    setAnnounce(`Theme changed to ${next.name}.`);
  }, []);

  // After the new theme has rendered: return to the same section, then lift the curtain
  useLayoutEffect(() => {
    if (!current || current.firstLoad || pendingSection.current === null) return;
    const key = pendingSection.current;
    pendingSection.current = null;

    const id = key === "intro" ? null : current.theme.sections[key] ?? current.theme.sections.about;
    const jump = () => {
      const el = id && document.getElementById(id);
      const html = document.documentElement;
      const prevBehavior = html.style.scrollBehavior;
      html.style.scrollBehavior = "auto"; // jump, don't smooth-scroll, while hidden
      if (el) el.scrollIntoView({ block: "start" });
      else window.scrollTo(0, 0);
      html.style.scrollBehavior = prevBehavior;
    };
    jump();

    // The new theme's web fonts can still be arriving and shift the layout,
    // so jump once more after they're ready (or after a short wait), then lift the curtain.
    let cancelled = false;
    let t = 0;
    Promise.race([document.fonts?.ready ?? Promise.resolve(), wait(700)]).then(() =>
      requestAnimationFrame(() => {
        if (cancelled) return;
        jump();
        setCurtain((c) => (c ? { ...c, phase: "out" } : null));
        t = setTimeout(() => {
          setCurtain(null);
          setBusy(false);
        }, CURTAIN_MS + 40);
      })
    );
    return () => {
      cancelled = true;
      clearTimeout(t);
    };
  }, [current]);

  const value = useMemo(() => ({ themeId: current?.theme.id ?? null, switchTo, busy }), [current, switchTo, busy]);

  const { Component, theme, firstLoad } = current ?? {};

  return (
    <ThemeContext.Provider value={value}>
      {Component && <Component key={theme.id} isFirstLoad={firstLoad} />}

      {curtain && (
        <div className={`theme-curtain is-${curtain.phase}`} aria-hidden="true">
          {curtain.colors.map((c, i) => (
            <span key={i} style={{ "--c": c, "--i": i }} />
          ))}
        </div>
      )}

      <p className="theme-announce" role="status" aria-live="polite">
        {announce}
      </p>
    </ThemeContext.Provider>
  );
}
