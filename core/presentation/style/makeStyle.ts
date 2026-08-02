import { StyleSheet } from "react-native";
import { useTheme } from "@/core/presentation/theme/ThemeProvider";
import { Theme } from "@/core/presentation/theme/types";

/**
 * Flexible Style Factory
 *
 * Custom hook-based style creation that improves on `useStyles` patterns by:
 * - Injecting theme at creation time, eliminating prop-drilling
 * - Supporting optional dynamic parameters for conditional/computed styles
 * - Maintaining React Native `StyleSheet.create()` performance benefits
 *
 * This provides a scalable way to bind theme and optional runtime values
 * to component styles while keeping the API simple and type-safe.
 */
export const makeStyle = <
  T extends StyleSheet.NamedStyles<T> | StyleSheet.NamedStyles<any>,
  P = void, // extra params type
>(
  styles: (theme: Theme, params: P) => T,
) => {
  return (params: P): T => {
    const theme = useTheme();
    return StyleSheet.create(styles(theme, params)) as T;
  };
};
