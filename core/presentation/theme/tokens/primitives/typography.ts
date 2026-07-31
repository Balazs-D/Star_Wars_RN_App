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
    fontFamily: "HelveticaNeue-Bold",
    fontSize: fontSize.xxl,
    lineHeight: lineHeight.xxl,
    fontWeight: "bold",
  },
  h2: {
    fontFamily: "HelveticaNeue-Bold",
    fontSize: fontSize.lg,
    lineHeight: lineHeight.lg,
    fontWeight: "bold",
  },
  h3: {
    fontFamily: "HelveticaNeue-Bold",
    fontSize: fontSize.md,
    lineHeight: lineHeight.md,
    fontWeight: "bold",
  },
  copyS: {
    fontFamily: "HelveticaNeue",
    fontSize: fontSize.sm,
    lineHeight: lineHeight.md,
  },
  copySBold: {
    fontFamily: "HelveticaNeue",
    fontSize: fontSize.sm,
    lineHeight: lineHeight.md,
  },
  copyXs: {
    fontFamily: "HelveticaNeue",
    fontSize: 14,
    lineHeight: lineHeight.sm,
  },
} as const;
