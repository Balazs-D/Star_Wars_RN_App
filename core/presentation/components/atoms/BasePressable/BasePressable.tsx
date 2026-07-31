import React, { ComponentRef, Ref } from "react";
import { Pressable, PressableProps } from "react-native";
import { makeStyle } from "@/core/presentation/style/makeStyle";

export type BasePressableProps = PressableProps & {
  withoutPressEffect?: boolean;
  withoutDisabledEffect?: boolean;
  ref?: Ref<ComponentRef<typeof Pressable>>;
};

export const BasePressable = ({
  style,
  disabled,
  importantForAccessibility,
  withoutPressEffect,
  withoutDisabledEffect,
  accessible = true,
  hitSlop = 0,
  onAccessibilityTap,
  accessibilityRole,
  ref,
  ...props
}: BasePressableProps) => {
  const styles = useStyle();

  const isAccessible = accessible && !disabled;
  const effectiveImportantForAccessibility =
    importantForAccessibility ?? (isAccessible ? "yes" : "no-hide-descendants");

  return (
    <Pressable
      {...props}
      ref={ref}
      disabled={disabled}
      aria-disabled={!!disabled}
      accessibilityRole={accessibilityRole ?? "button"}
      accessible={isAccessible}
      importantForAccessibility={effectiveImportantForAccessibility}
      onAccessibilityTap={
        isAccessible && effectiveImportantForAccessibility !== "no"
          ? onAccessibilityTap
          : undefined
      }
      hitSlop={hitSlop}
      style={(state) => [
        state.pressed && !withoutPressEffect && styles.pressed,
        disabled && !withoutDisabledEffect && styles.disabled,
        typeof style === "function" ? style(state) : style,
      ]}
    />
  );
};

BasePressable.displayName = "BasePressable";

const useStyle = makeStyle(() => ({
  pressed: {
    opacity: 0.7,
  },
  disabled: {
    opacity: 0.4,
  },
}));
