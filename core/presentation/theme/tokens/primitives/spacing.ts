export const spacingPrimitives = {
  s: 8,
  m: 16,
  l: 24,
  xl: 32,

} as const;

export const spacing = {
  ...spacingPrimitives,
};

export type Spacing = typeof spacing;
