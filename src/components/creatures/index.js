// Lookup: creature kind → drawing. (Kept apart from creatureArt.jsx so that
// file only exports components, which keeps React fast refresh happy.)
import { Gloop, Molar, Trio, Snoot, Stalky, Skully, Peepers, Longneck, Floater, Tentacle } from "./creatureArt.jsx";

export const CREATURES = {
  gloop: Gloop,
  molar: Molar,
  trio: Trio,
  snoot: Snoot,
  stalky: Stalky,
  skully: Skully,
  peepers: Peepers,
  longneck: Longneck,
  floater: Floater,
  tentacle: Tentacle,
};
