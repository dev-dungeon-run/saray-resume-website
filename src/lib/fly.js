// Shared state for the little fly that follows the cursor, so the frog
// companion can find it (and occasionally eat it).
//   fly.x / fly.y   → current position on screen (px)
//   fly.alive       → false while it's "been eaten" (it respawns)
export const fly = { x: -100, y: -100, alive: false };

export const FLY_EATEN = "weirdlands:fly-eaten";
