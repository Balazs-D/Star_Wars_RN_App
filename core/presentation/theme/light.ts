import { radius } from "@/core/presentation/theme/tokens/primitives/radius";
import { spacing } from "@/core/presentation/theme/tokens/primitives/spacing";
import {
  typographyStyle,
  fontSize,
} from "@/core/presentation/theme/tokens/primitives/typography";
import { primitiveColors } from "@/core/presentation/theme/tokens/primitives/color";
import { type Theme } from "./types";

/**
 * Theme
 *
 * Current approach: Direct use of primitive design tokens.
 * Primitives (colors, spacing, typography, radius) provide low-level
 * building blocks and are applied throughout the component tree.
 *
 * Scalable design system approach (for larger projects):
 * - Primitives: Raw, foundational values (e.g. blue-500, spacing-16)
 * - Semantic tokens: Intent-based aliases (e.g. colors.primary, colors.error)
 * - Component tokens: Component-scoped overrides (e.g. Button.bgColor)
 *
 * This layering isolates impact when design decisions change: updating
 * semantic tokens cascades to all components, while primitives remain stable.
 * For this showcase, primitives suffice; a design system would add semantic
 * and component layers for maintainability and design consistency.
 */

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
