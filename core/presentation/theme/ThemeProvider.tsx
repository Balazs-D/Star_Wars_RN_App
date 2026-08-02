import React, { createContext, use } from "react";
import { useWindowDimensions } from "react-native";
import { createLightTheme } from "./light";
import { type Theme } from "./types";

/**
 * Theme Provider & Context
 *
 * Current implementation: Light theme only.
 *
 * Extensible approach (for apps with theme selection):
 * - Detect system preference: `useColorScheme()` from 'react-native'
 * - Store user preference: Persist selected theme to async storage
 * - Theme toggling: Expose context method to switch between themes
 *
 * Example with dark theme support:
 *   const colorScheme = useColorScheme();
 *   const theme = colorScheme === 'dark' ? createDarkTheme(width) : createLightTheme(width);
 *
 * This provider would then instantiate the selected theme and expose
 * a method to switch themes at runtime. For this showcase, we keep it simple
 * with a single light theme; production apps would leverage this structure
 * to support system and user theme preferences.
 */

const ThemeContext = createContext<Theme | undefined>(undefined);

export const ThemeProvider = ({ children }: { children: React.ReactNode }) => {
  const { width } = useWindowDimensions();

  const theme = createLightTheme(width);

  return <ThemeContext value={theme}>{children}</ThemeContext>;
};

export const useTheme = () => {
  const context = use(ThemeContext);

  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }

  return context;
};
