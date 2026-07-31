import { BasePressable } from "@/core/presentation/components/atoms/BasePressable/BasePressable";
import { BaseText } from "@/core/presentation/components/atoms/BaseText/BaseText";
import { View } from "react-native";
import { makeStyle } from "@/core/presentation/style/makeStyle";
import { router } from "expo-router";

interface CategoryItemProps {
  name: string;
}

export const CategoryItem = ({ name }: CategoryItemProps) => {
  const styles = useStyle();

  return (
    <BasePressable
      onPress={() =>
        router.push({
          pathname: "/start/[category]",
          params: { category: name },
        })
      }
    >
      <View style={styles.container}>
        <BaseText style={styles.text} variant="copySBold">
          {name.toUpperCase()}
        </BaseText>
      </View>
    </BasePressable>
  );
};

const useStyle = makeStyle((theme) => ({
  container: {
    padding: theme.spacing.xl,
    border: theme.colors.secondary,
    borderWidth: 1,
    borderRadius: theme.radius.base,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: theme.colors.primary,
  },
  text: {
    color: theme.colors.secondary,
  },
}));
