import { Platform } from "react-native";

const sansFamily = Platform.select({
  ios: "Helvetica Neue",
  android: "sans-serif",
  default: "System",
});

const monoFamily = Platform.select({
  ios: "Menlo",
  android: "monospace",
  default: "monospace",
});

export const fontSize = {
  sm: 16,
  md: 18,
  lg: 20,
  xl: 24,
  xxl: 28,
} as const;

export const lineHeight = {
  sm: 16,
  md: 18,
  lg: 20,
  xl: 24,
  xxl: 28,
} as const;

export const typographyStyle = {
  h1: {
    fontFamily: sansFamily,
    fontSize: fontSize.xxl,
    lineHeight: lineHeight.xxl,
    fontWeight: "700",
  },
  h2: {
    fontFamily: sansFamily,
    fontSize: fontSize.lg,
    lineHeight: lineHeight.lg,
    fontWeight: "700",
  },
  h3: {
    fontFamily: sansFamily,
    fontSize: fontSize.md,
    lineHeight: lineHeight.md,
    fontWeight: "700",
  },
  copyS: {
    fontFamily: sansFamily,
    fontSize: fontSize.sm,
    lineHeight: lineHeight.md,
  },
  copySBold: {
    fontFamily: sansFamily,
    fontSize: fontSize.sm,
    lineHeight: lineHeight.md,
    fontWeight: "700",
  },
  copyXs: {
    fontFamily: sansFamily,
    fontSize: 14,
    lineHeight: lineHeight.sm,
  },
  mono: {
    fontFamily: monoFamily,
    fontSize: fontSize.sm,
    lineHeight: lineHeight.md,
  },
} as const;
