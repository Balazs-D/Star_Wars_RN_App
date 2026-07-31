import { StyleProp, View, ViewStyle } from "react-native";
import { makeStyle } from "@/core/presentation/style/makeStyle";

interface PageContentProps {
  children: React.ReactNode;
  padded?: boolean;
  style?: StyleProp<ViewStyle>;
}

export const PageContentStatic = ({
  children,
  padded = false,
  style,
}: PageContentProps) => {
  const styles = useStyles();

  return (
    <View style={[styles.content, padded && styles.padded, style]}>
      {children}
    </View>
  );
};

const useStyles = makeStyle((theme) => ({
  content: {
    flex: 1,
  },
  padded: {
    paddingHorizontal: theme.spacing.m,
  },
}));
