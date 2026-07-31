import { BaseHeadline } from "@/core/presentation/components/atoms/BaseHeadline/BaseHeadline";
import { capitaliseFirstLetter } from "@/core/utils/string";
import { View } from "react-native";
import { makeStyle } from "@/core/presentation/style/makeStyle";

interface TitleHeaderProps {
  title: string;
  subline: string;
}

export const TitleHeader = ({ title, subline }: TitleHeaderProps) => {
  const styles = useStyles();

  return (
    <View style={styles.header}>
      <BaseHeadline noMargin variant="h1">
        {capitaliseFirstLetter(title)}
      </BaseHeadline>
      <BaseHeadline noMargin>{subline}</BaseHeadline>
    </View>
  );
};

const useStyles = makeStyle((theme) => ({
  header: {
    marginVertical: theme.spacing.xl,
    gap: theme.spacing.s,
  },
}));
