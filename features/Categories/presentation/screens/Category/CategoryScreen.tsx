import { BasePage } from "@/core/presentation/components/templates/BasePage/BasePage";
import { useCategoryScreenViewModel } from "@/features/Categories/presentation/screens/Category/useCategoryScreenViewModel";
import { CategoryKey } from "@/core/infrastructure/api/types";
import { LoadingView } from "@/core/presentation/components/atoms/LoadingView/LoadingView";
import { ErrorView } from "@/core/presentation/components/atoms/ErrorView/ErrorView";
import { useAppTranslation } from "@/core/presentation/hooks/useAppTranslation";
import { Stack } from "expo-router";
import { CategoryItemsList } from "@/features/Categories/presentation/components/CategoryItemsList/CategoryItemsList";
import { BaseContainer } from "@/core/presentation/components/templates/BaseContainer/BaseContainer";

interface CategoryScreenProps {
  category: CategoryKey;
}

export const CategoryScreen = ({ category }: CategoryScreenProps) => {
  const { t } = useAppTranslation();
  const { data, isError, isLoading } = useCategoryScreenViewModel(category);

  const categoryLabel = getCategoryLabel(category, t);

  if (isLoading)
    return (
      <LoadingView
        accessibilityLabel={t(($) => $.categories.loadingAccessibility, {
          category: categoryLabel,
        })}
      />
    );

  if (isError) return <ErrorView />;

  return (
    <>
      <Stack.Screen
        options={{
          title: categoryLabel,
          headerBackTitle: t(($) => $.navigation.categoriesBack),
        }}
      />
      <BasePage edges={[]}>
        <BaseContainer>
          <CategoryItemsList data={data ?? []} title={category} />
        </BaseContainer>
      </BasePage>
    </>
  );
};

function getCategoryLabel(
  category: CategoryKey,
  t: ReturnType<typeof useAppTranslation>["t"],
) {
  switch (category) {
    case "films":
      return t(($) => $.categories.labels.films);
    case "people":
      return t(($) => $.categories.labels.people);
    case "planets":
      return t(($) => $.categories.labels.planets);
    case "species":
      return t(($) => $.categories.labels.species);
    case "vehicles":
      return t(($) => $.categories.labels.vehicles);
    case "starships":
      return t(($) => $.categories.labels.starships);
  }
}

