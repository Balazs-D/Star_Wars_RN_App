import { radius } from '@/core/presentation/theme/tokens/primitives/radius';
import { spacing } from '@/core/presentation/theme/tokens/primitives/spacing';
import {
  fontSize,
  typographyStyle,
} from '@/core/presentation/theme/tokens/primitives/typography';
import { primitiveColors } from '@/core/presentation/theme/tokens/primitives/color';

export type Theme = {
  colors: typeof primitiveColors;
  spacing: typeof spacing;
  radius: typeof radius;
  fontSize: typeof fontSize;
  typographyStyle: typeof typographyStyle;
};

export type TypographyStyleKey = keyof typeof typographyStyle;
export type TextStyleKey = Exclude<
  TypographyStyleKey,
  'h1' | 'h2' | 'h3'
>;
export type HeadlineStyleKey = Extract<
  TypographyStyleKey,
  | 'h1'
  | 'h2'
>;
