import { View, ViewStyle } from "react-native";
import { makeStyle } from "@/core/presentation/style/makeStyle";

interface BaseContainerProps {
  children: React.ReactNode;
  padded?: boolean;
  hasFlex?: boolean;
}

interface UseStylesParams {
  padded?: boolean;
  hasFlex: boolean;
}

export const BaseContainer = ({
  children,
  padded = true,
  hasFlex = false,
}: BaseContainerProps) => {
  const styles = useStyles({ padded, hasFlex });
  return <View style={[styles.contentContainer]}>{children}</View>;
};

const useStyles = makeStyle((theme, { padded, hasFlex }: UseStylesParams) => ({
  contentContainer: {
    alignSelf: "center",
    width: "100%",
    paddingHorizontal: theme.spacing.l,
    flex: hasFlex ? 1 : undefined,
  } satisfies ViewStyle,
}));
