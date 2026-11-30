// ============================================================
// The four themes. Each one is a complete design system living in
// its own folder; they all render the same content from
// src/data/portfolio.js.
//
//   load()    → the theme's root component + its stylesheet (as a
//               string). Loaded on demand, so visitors only download
//               the themes they actually look at.
//   sections  → which element id plays each shared role in this
//               theme, so switching themes keeps you on the same
//               part of the portfolio.
//   fonts     → the theme's Google Fonts stylesheet.
//
// NOTE: index.html has a tiny copy of { id, bg, themeColor, fonts }
// so the saved theme's colours/fonts apply before React starts.
// Keep the two in sync if you change them.
// ============================================================

export const THEMES = [
  {
    id: "comic",
    number: "01",
    name: "Comic Book",
    blurb: "Issue #01 — pop-art panels, POW!s and a comic you scroll through.",
    swatches: ["#ffd23f", "#e2362f", "#2b59c3", "#15110f"],
    bg: "#fff6e0",
    themeColor: "#ffd23f",
    fonts: "https://fonts.googleapis.com/css2?family=Bangers&family=Comic+Neue:ital,wght@0,400;0,700;1,400&display=swap",
    load: () => Promise.all([import("./comic/ComicBook.jsx"), import("./comic/styles.css?inline")]),
    sections: {
      intro: "cover",
      about: "origin",
      skills: "powers",
      projects: "missions",
      experience: "journey",
      extras: "bubbles",
      contact: "contact",
    },
  },
  {
    id: "sketch",
    number: "02",
    name: "Sketchbook",
    blurb: "A hand-drawn journal — doodles, washi tape and critters who talk back.",
    swatches: ["#f6efe2", "#e4513a", "#74cbb6", "#e7ae35"],
    bg: "#e9dfcd",
    themeColor: "#f6efe2",
    fonts: "https://fonts.googleapis.com/css2?family=Caveat:wght@500;700&family=Patrick+Hand&family=Rubik+Doodle+Shadow&display=swap",
    load: () => Promise.all([import("./sketch/Sketchbook.jsx"), import("./sketch/styles.css?inline")]),
    sections: {
      intro: "cover",
      about: "about",
      skills: "toolbox",
      projects: "projects",
      experience: "path",
      contact: "letter",
    },
  },
  {
    id: "weird",
    number: "03",
    name: "The Weirdlands",
    blurb: "A strange little planet of creatures, portals and a frog in a necktie.",
    swatches: ["#3b2340", "#e8758f", "#d4cf4c", "#4fb0a3"],
    bg: "#3b2340",
    themeColor: "#3b2340",
    fonts: "https://fonts.googleapis.com/css2?family=Bagel+Fat+One&family=Gochi+Hand&family=Nunito:wght@500;700;800&display=swap",
    load: () => Promise.all([import("./weird/World.jsx"), import("./weird/styles.css?inline")]),
    sections: {
      intro: "cover",
      about: "about",
      skills: "lab",
      projects: "vault",
      experience: "map",
      contact: "transmitter",
    },
  },
  {
    id: "pro",
    number: "04",
    name: "Professional",
    blurb: "Sophisticated, technical and polished — an editorial engineering portfolio.",
    swatches: ["#0b1220", "#f5f4f0", "#3d5afe", "#93a0b5"],
    bg: "#0b1220",
    themeColor: "#0b1220",
    fonts: "https://fonts.googleapis.com/css2?family=Inter+Tight:wght@500;600;700&family=Inter:wght@400;500;600&family=Instrument+Serif:ital@0;1&family=JetBrains+Mono:wght@400;500&display=swap",
    load: () => Promise.all([import("./pro/Portfolio.jsx"), import("./pro/styles.css?inline")]),
    sections: {
      intro: "top",
      about: "about",
      skills: "skills",
      projects: "work",
      experience: "experience",
      contact: "contact",
    },
  },
];

/** First-time visitors see the Professional theme. */
export const DEFAULT_THEME = "pro";

export const STORAGE_KEY = "saray-portfolio-theme";

export const getTheme = (id) => THEMES.find((t) => t.id === id) ?? THEMES.find((t) => t.id === DEFAULT_THEME);

/** The visitor's saved theme, or the default. Storage can be blocked, so never throw. */
export function readSavedTheme() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (THEMES.some((t) => t.id === saved)) return saved;
  } catch {
    /* storage unavailable */
  }
  return DEFAULT_THEME;
}

export function saveTheme(id) {
  try {
    localStorage.setItem(STORAGE_KEY, id);
  } catch {
    /* storage unavailable: the choice just won't survive a refresh */
  }
}
