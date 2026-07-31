import { ActivityIndicator, View } from "react-native";
import { makeStyle } from "@/core/presentation/style/makeStyle";
import { useTheme } from "@/core/presentation/theme/ThemeProvider";

type LoadingViewProps = {
  size?: "small" | "large";
  accessibilityLabel?: string;
  testID?: string;
};

export const LoadingView = ({
  size = "small",
  accessibilityLabel,
  testID = "loading-view",
}: LoadingViewProps) => {
  const styles = useStyles();
  const theme = useTheme();

  return (
    <View style={styles.container} testID={testID}>
      <ActivityIndicator
        size={size}
        color={theme.colors.primary}
        accessibilityLabel={accessibilityLabel}
        testID={testID}
      />
    </View>
  );
};

const useStyles = makeStyle((theme) => ({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: theme.colors.tertiary,
  },
}));
