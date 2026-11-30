import { createContext, useContext } from "react";

/**
 * Theme state shared with every theme's navigation (for the switcher).
 * value: { themeId, switchTo(id), busy }
 */
export const ThemeContext = createContext({ themeId: null, switchTo: () => {}, busy: false });

export const useThemeSwitch = () => useContext(ThemeContext);
