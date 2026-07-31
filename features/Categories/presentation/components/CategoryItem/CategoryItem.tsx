import { BasePressable } from "@/core/presentation/components/atoms/BasePressable/BasePressable";
import { BaseText } from "@/core/presentation/components/atoms/BaseText/BaseText";
import { CategoryKey } from "@/core/infrastructure/api/types";
import { useAppTranslation } from "@/core/presentation/hooks/useAppTranslation";
import { View } from "react-native";
import { makeStyle } from "@/core/presentation/style/makeStyle";
import { router } from "expo-router";
import { getCategoryLabel } from "@/features/Categories/domain/resolveCategoryLabel";

interface CategoryItemProps {
  name: CategoryKey;
}

export const CategoryItem = ({ name }: CategoryItemProps) => {
  const styles = useStyle();
  const { t } = useAppTranslation();
  const translatedLabel = getCategoryLabel(name, t);

  return (
    <BasePressable
      onPress={() =>
        router.push({
          pathname: "/start/[category]",
          params: { category: name },
        })
      }
      accessibilityLabel={t(($) => $.categories.accessibleButtonLabel, {
        category: translatedLabel,
      })}
    >
      <View style={styles.container}>
        <BaseText style={styles.text} variant="copySBold">
          {translatedLabel.toUpperCase()}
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
