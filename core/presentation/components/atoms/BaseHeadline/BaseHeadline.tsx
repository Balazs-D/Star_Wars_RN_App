import { ComponentRef, ReactNode, Ref } from "react";
import { Text, TextProps, TextStyle } from "react-native";
import { makeStyle } from "@/core/presentation/style/makeStyle";
import { spacing } from "@/core/presentation/theme/tokens/primitives/spacing";
import { HeadlineStyleKey, Theme } from "@/core/presentation/theme/types";

export type BaseHeadlineStyles = {
  base: TextStyle;
  margined: TextStyle;
  centered: TextStyle;
} & Record<HeadlineStyleKey, TextStyle>;

interface BaseHeadlineProps extends TextProps {
  children: ReactNode;
  variant?: HeadlineStyleKey;
  ref?: Ref<BaseHeadlineRef>;
  centered?: boolean;
}

type BaseHeadlineRef = ComponentRef<typeof Text>;

export const BaseHeadline = ({
  variant = "h2",
  children,
  style,
  ref,
  centered = false,
  ...rest
}: BaseHeadlineProps) => {
  const styles = useStyles();

  return (
    <Text
      ref={ref}
      {...rest}
      accessibilityRole={rest.accessibilityRole ?? "header"}
      accessibilityLanguage={rest.accessibilityLanguage ?? "de"}
      style={[
        styles.base,
        centered ? styles.centered : null,
        styles[variant],
        style,
      ]}
    >
      {children}
    </Text>
  );
};

BaseHeadline.displayName = "BaseHeadline";

const useStyles = makeStyle<BaseHeadlineStyles>((theme: Theme) => ({
  h1: {
    ...theme.typographyStyle.h1,
    color: theme.colors.primary,
  },

  h2: {
    ...theme.typographyStyle.h2,
    color: theme.colors.primary,
  },

  h3: {
    ...theme.typographyStyle.h3,
    color: theme.colors.primary,
  },

  base: {
    color: theme.colors.primary,
  },
  margined: {
    marginVertical: spacing.m,
  },
  centered: {
    textAlign: "center",
  },
}));
