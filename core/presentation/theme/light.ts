import { radius } from '@/core/presentation/theme/tokens/primitives/radius';
import { spacing } from '@/core/presentation/theme/tokens/primitives/spacing';
import {
  typographyStyle,
  fontSize,
} from '@/core/presentation/theme/tokens/primitives/typography';
import { primitiveColors } from '@/core/presentation/theme/tokens/primitives/color';
import { type Theme } from './types';

export const createLightTheme = (screenWidth: number = 0): Theme => {
  return {
    colors: primitiveColors,
    spacing,
    typographyStyle,
    radius,
    fontSize,
  };
};

// Default theme for context initialization
export const lightTheme = createLightTheme();
