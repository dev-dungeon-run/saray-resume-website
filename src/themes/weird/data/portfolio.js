// Shared portfolio content, plus this theme's own navigation list.
export * from "../../../data/portfolio.js";

// Locations in the Weirdlands, in scroll order (used by the navigation).
export const CHAPTERS = [
  { id: "cover", label: "The Portal", color: "var(--bubblegum)" },
  { id: "about", label: "Field Guide", color: "var(--butter)" },
  { id: "lab", label: "The Lab", color: "var(--teal)" },
  { id: "vault", label: "Invention Vault", color: "var(--salmon)" },
  { id: "map", label: "The Map", color: "var(--sage)" },
  { id: "transmitter", label: "Transmitter", color: "var(--lavender)" },
];
