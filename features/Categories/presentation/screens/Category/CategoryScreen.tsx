import { BasePage } from "@/core/presentation/components/templates/BasePage/BasePage";
import { useCategoryScreenViewModel } from "@/features/Categories/presentation/screens/Category/useCategoryScreenViewModel";
import { CategoryKey } from "@/core/infrastructure/api/types";
import { useAppTranslation } from "@/core/presentation/hooks/useAppTranslation";
import { Stack } from "expo-router";
import { CategoryItems } from "@/features/Categories/presentation/components/CategoryItems/CategoryItems";
import { BaseContainer } from "@/core/presentation/components/templates/BaseContainer/BaseContainer";
import { QueryStateBoundary } from "@/core/presentation/components/templates/QueryStateBoundary/QueryStateBoundary";
import { getCategoryLabel } from "@/features/Categories/domain/resolveCategoryLabel";

interface CategoryScreenProps {
  category: CategoryKey;
}

export const CategoryScreen = ({ category }: CategoryScreenProps) => {
  const { t } = useAppTranslation();
  const { data, isError, isLoading } = useCategoryScreenViewModel(category);

  const categoryLabel = getCategoryLabel(category, t);

  return (
    <>
      <Stack.Screen
        options={{
          title: categoryLabel,
          headerBackTitle: t(($) => $.navigation.categoriesBack),
        }}
      />
      <BasePage edges={[]}>
        <BaseContainer hasFlex>
          <QueryStateBoundary
            data={data}
            isLoading={isLoading}
            isError={isError}
            isEmpty={() => false}
            loadingAccessibilityLabel={t(
              ($) => $.categories.loadingAccessibility,
              {
                category: categoryLabel,
              },
            )}
          >
            <CategoryItems data={data ?? []} title={category} />
          </QueryStateBoundary>
        </BaseContainer>
      </BasePage>
    </>
  );
};
