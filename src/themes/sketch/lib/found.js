import { createContext, useContext } from "react";

/** How many hidden critters exist across the whole sketchbook (one per page). */
export const HIDDEN_TOTAL = 6;

/**
 * Shared "hidden critters" game state.
 * value: { found: Set<string>, markFound(id) }
 */
export const FoundContext = createContext({ found: new Set(), markFound: () => {} });

export const useFound = () => useContext(FoundContext);
