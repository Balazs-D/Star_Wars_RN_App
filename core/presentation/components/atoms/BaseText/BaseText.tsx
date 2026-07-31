import React from "react";
import { Text, TextProps, TextStyle } from "react-native";
import { makeStyle } from "@/core/presentation/style/makeStyle";
import { TextStyleKey } from "@/core/presentation/theme/types";

interface BaseTextProps extends TextProps {
  variant?: TextStyleKey;
  children: React.ReactNode;
  invertedColor?: boolean;
  spaceAfter?: boolean;
  centered?: boolean;
}

type TextStyles = {
  base: TextStyle;
  centered: TextStyle;
} & Record<TextStyleKey, TextStyle>;

export const BaseText = ({
  variant = "copyS",
  children,
  style,
  invertedColor,
  spaceAfter,
  centered = false,
  accessibilityLabel,
  ...rest
}: BaseTextProps) => {
  const styles = useStyles({ invertedColor, spaceAfter });
  return (
    <Text
      style={[
        styles.base,
        styles[variant],
        centered ? styles.centered : null,
        style,
      ]}
      {...rest}
      {...(accessibilityLabel && {
        accessible: true,
        accessibilityLabel,
      })}
    >
      {children}
    </Text>
  );
};

const useStyles = makeStyle<
  TextStyles,
  { invertedColor?: boolean; spaceAfter?: boolean }
>((theme) => ({
  copyS: {
    ...theme.typographyStyle.copyS,
    color: theme.colors.primary,
    paddingBottom: theme.spacing.m,
  },
  copySBold: {
    ...theme.typographyStyle.copySBold,
    color: theme.colors.primary,
  },
  copyXs: {
    ...theme.typographyStyle.copyXs,
    color: theme.colors.primary,
  },
  base: {
    color: theme.colors.primary,
    flexShrink: 1,
  },
  centered: {
    textAlign: "center",
  },
}));
