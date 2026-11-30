// Lookup table: critter name → drawing component (see critterArt.jsx).
// Kept in its own module so critterArt.jsx only exports components (fast refresh).
import { Inky, Pip, Blink, Noodle, Gloom, Housey } from "./critterArt.jsx";

export const CRITTER_ART = { inky: Inky, pip: Pip, blink: Blink, noodle: Noodle, gloom: Gloom, housey: Housey };
