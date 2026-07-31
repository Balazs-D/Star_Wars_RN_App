import { router } from "expo-router";
import { View } from "react-native";
import { BaseHeadline } from "@/core/presentation/components/atoms/BaseHeadline/BaseHeadline";
import { BasePressable } from "@/core/presentation/components/atoms/BasePressable/BasePressable";
import { BaseText } from "@/core/presentation/components/atoms/BaseText/BaseText";
import { useAppTranslation } from "@/core/presentation/hooks/useAppTranslation";
import { makeStyle } from "@/core/presentation/style/makeStyle";
import { useTheme } from "@/core/presentation/theme/ThemeProvider";

type ErrorViewProps = {
  accessibilityLabel?: string;
  message?: string;
  buttonLabel?: string;
};

export const ErrorView = ({
  accessibilityLabel,
  message,
  buttonLabel,
}: ErrorViewProps) => {
  const styles = useStyles();
  const theme = useTheme();
  const { t } = useAppTranslation();

  const resolvedMessage = message ?? t(($) => $.errors.generic.title);
  const resolvedButtonLabel = buttonLabel ?? t(($) => $.errors.generic.action);

  return (
    <View style={styles.container}>
      <BaseHeadline centered variant="h2">
        {resolvedMessage}
      </BaseHeadline>

      <BaseText centered style={styles.text}>
        {t(($) => $.errors.generic.description)}
      </BaseText>

      <BasePressable
        accessibilityLabel={accessibilityLabel ?? resolvedButtonLabel}
        onPress={() => router.replace("/start")}
      >
        <View style={[styles.button, { borderColor: theme.colors.secondary }]}>
          <BaseText variant="copySBold" style={styles.buttonText}>
            {resolvedButtonLabel}
          </BaseText>
        </View>
      </BasePressable>
    </View>
  );
};

const useStyles = makeStyle((theme) => ({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: theme.colors.tertiary,
    paddingHorizontal: theme.spacing.xl,
    gap: theme.spacing.m,
  },
  text: {
    textAlign: "center",
  },
  button: {
    marginTop: theme.spacing.m,
    paddingVertical: theme.spacing.m,
    paddingHorizontal: theme.spacing.xl,
    borderWidth: 1,
    borderRadius: theme.radius.base,
    backgroundColor: theme.colors.primary,
  },
  buttonText: {
    color: theme.colors.secondary,
    textAlign: "center",
  },
}));
