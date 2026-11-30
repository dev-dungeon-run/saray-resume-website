import { prefersReducedMotion } from "./motion.js";

const SEEN_KEY = "saray-comic-opened";

/** The opening splash shows once per browser session, never with reduced motion. */
export function shouldShowSplash() {
  if (prefersReducedMotion()) return false;
  try {
    return sessionStorage.getItem(SEEN_KEY) !== "1";
  } catch {
    return true;
  }
}

export function markSplashSeen() {
  try {
    sessionStorage.setItem(SEEN_KEY, "1");
  } catch {
    /* storage blocked: the splash will simply show again next visit */
  }
}
