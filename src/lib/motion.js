// ============================================================
// Tiny motion engine — no animation library needed.
//
//  • Reveals:  any element with [data-reveal] gets the attribute
//              data-in the first time it scrolls into view. (An attribute,
//              not a class: React rewrites className when a component's
//              classes change, which would wipe a class added here.)
//              CSS (src/styles/motion.css) does the animating.
//  • Parallax: any element with [data-parallax="0.2"] gets a
//              --py offset based on how far its parent is from
//              the middle of the screen. Uses one rAF-throttled
//              scroll listener for the whole page.
//  • Progress: writes --scroll-progress (0..1) on <html>.
//
// Everything is skipped when the visitor prefers reduced motion.
// ============================================================

export const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export const hasFinePointer = () =>
  typeof window !== "undefined" && window.matchMedia("(hover: hover) and (pointer: fine)").matches;

/**
 * Reveal [data-reveal] elements once their top passes 88% of the viewport height.
 * Anything already scrolled past (e.g. after a reload mid-page) is revealed too.
 *
 * Why not IntersectionObserver? Several reveal styles start fully clipped
 * (clip-path), and a fully clipped element never counts as "intersecting".
 * getBoundingClientRect ignores clip-path, so we check positions ourselves,
 * reading every rect first and writing classes after (no layout thrashing).
 * Returns a cleanup fn.
 */
export function startReveals(root = document) {
  let pending = [...root.querySelectorAll("[data-reveal]")];

  if (prefersReducedMotion()) {
    pending.forEach((el) => el.setAttribute("data-in", ""));
    return () => {};
  }

  let ticking = false;
  const check = () => {
    ticking = false;
    const line = window.innerHeight * 0.88;
    const ready = pending.filter((el) => el.getBoundingClientRect().top < line);
    if (!ready.length) return;
    ready.forEach((el) => el.setAttribute("data-in", ""));
    pending = pending.filter((el) => !el.hasAttribute("data-in"));
    if (!pending.length) stop();
  };

  const onScroll = () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(check);
    }
  };

  function stop() {
    window.removeEventListener("scroll", onScroll);
    window.removeEventListener("resize", onScroll);
  }

  check();
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  return stop;
}

/**
 * Parallax, scroll-drawn paths and scroll progress, driven by a single rAF loop.
 *  • [data-parallax="0.2"]  → --py offset (see motion.css)
 *  • [data-scroll-draw]     → an SVG path with pathLength="1000" that draws
 *                             itself as its <svg> scrolls through the screen
 * Returns a cleanup fn.
 */
export function startScrollEffects(root = document) {
  const html = document.documentElement;
  const reduced = prefersReducedMotion();
  const layers = reduced ? [] : [...root.querySelectorAll("[data-parallax]")];
  const drawn = [...root.querySelectorAll("[data-scroll-draw]")];
  const isSmall = window.matchMedia("(max-width: 700px)");
  let ticking = false;

  const update = () => {
    ticking = false;
    const vh = window.innerHeight;
    const max = html.scrollHeight - vh;
    html.style.setProperty("--scroll-progress", max > 0 ? (window.scrollY / max).toFixed(4) : "0");

    for (const path of drawn) {
      const box = (path.ownerSVGElement || path).getBoundingClientRect();
      // 0 when the drawing's top reaches 80% down the screen, 1 when its bottom does
      const p = reduced ? 1 : Math.min(1, Math.max(0, (vh * 0.8 - box.top) / Math.max(box.height, 1)));
      path.style.strokeDashoffset = String(Math.round(1000 * (1 - p)));
    }

    const damp = isSmall.matches ? 0.5 : 1; // calmer parallax on phones
    for (const el of layers) {
      // Measure the (un-moved) parent so the effect never feeds back on itself
      const box = el.parentElement.getBoundingClientRect();
      if (box.bottom < -vh || box.top > vh * 2) continue; // off-screen: skip the work
      const offset = box.top + box.height / 2 - vh / 2;
      const speed = parseFloat(el.dataset.parallax) || 0;
      el.style.setProperty("--py", `${(-offset * speed * damp).toFixed(1)}px`);
    }
  };

  const onScroll = () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(update);
    }
  };

  update();
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  return () => {
    window.removeEventListener("scroll", onScroll);
    window.removeEventListener("resize", onScroll);
  };
}

/**
 * Googly eyes: every [data-eye] pupil (an SVG element) leans toward the mouse.
 * data-eye="3" sets how far it can move, in SVG units. Mouse users only.
 * Returns a cleanup fn.
 */
export function startEyeTracking(root = document) {
  if (prefersReducedMotion() || !hasFinePointer()) return () => {};
  let mx = -1;
  let my = -1;
  let ticking = false;

  const update = () => {
    ticking = false;
    const vh = window.innerHeight;
    for (const eye of root.querySelectorAll("[data-eye]")) {
      const r = eye.getBoundingClientRect();
      if (r.bottom < 0 || r.top > vh) continue; // off-screen
      const dx = mx - (r.left + r.width / 2);
      const dy = my - (r.top + r.height / 2);
      const dist = Math.hypot(dx, dy) || 1;
      const reach = parseFloat(eye.dataset.eye) || 3;
      const pull = Math.min(1, dist / 160); // close to the eye → smaller step
      eye.style.transform = `translate(${((dx / dist) * reach * pull).toFixed(2)}px, ${((dy / dist) * reach * pull).toFixed(2)}px)`;
    }
  };

  const onMove = (e) => {
    mx = e.clientX;
    my = e.clientY;
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(update);
    }
  };

  window.addEventListener("pointermove", onMove, { passive: true });
  return () => window.removeEventListener("pointermove", onMove);
}

/** Smooth-scroll to a chapter by id (instant when reduced motion is on). */
export function scrollToChapter(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "start" });
  // Move keyboard focus too, so Tab continues from the new chapter
  el.focus({ preventScroll: true });
}
