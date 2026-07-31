import { ComponentRef, ReactNode, Ref } from "react";
import { Text, TextProps, TextStyle } from "react-native";
import { makeStyle } from "@/core/presentation/style/makeStyle";
import { HeadlineStyleKey, Theme } from "@/core/presentation/theme/types";

export type BaseHeadlineStyles = {
  base: TextStyle;
  centered: TextStyle;
  margined: TextStyle;
} & Record<HeadlineStyleKey, TextStyle>;

interface BaseHeadlineProps extends TextProps {
  children: ReactNode;
  variant?: HeadlineStyleKey;
  ref?: Ref<BaseHeadlineRef>;
  centered?: boolean;
  noMargin?: boolean;
}

type BaseHeadlineRef = ComponentRef<typeof Text>;

export const BaseHeadline = ({
  variant = "h2",
  children,
  style,
  ref,
  noMargin,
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
        noMargin ? undefined : styles.margined,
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
  centered: {
    textAlign: "center",
  },
  margined: {
    marginVertical: theme.spacing.l,
  },
}));
