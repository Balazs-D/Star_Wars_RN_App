import { StyleSheet } from "react-native";
import { useTheme } from "@/core/presentation/theme/ThemeProvider";
import { Theme } from "@/core/presentation/theme/types";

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
