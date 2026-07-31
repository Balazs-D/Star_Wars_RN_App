import { BasePage } from "@/core/presentation/components/templates/BasePage/BasePage";
import { useCategoryScreenViewModel } from "@/features/Categories/presentation/screens/Category/useCategoryScreenViewModel";
import { CategoryKey } from "@/core/infrastructure/api/types";
import { LoadingView } from "@/core/presentation/components/atoms/LoadingView/LoadingView";
import { ErrorView } from "@/core/presentation/components/atoms/ErrorView/ErrorView";
import { Stack } from "expo-router";
import { capitaliseFirstLetter } from "@/core/utils/string";
import { CategoryItemsList } from "@/features/Categories/presentation/components/CategoryItemsList/CategoryItemsList";
import { BaseContainer } from "@/core/presentation/components/templates/BaseContainer/BaseContainer";

interface CategoryScreenProps {
  category: CategoryKey;
}

export const CategoryScreen = ({ category }: CategoryScreenProps) => {
  const { data, isError, isLoading } = useCategoryScreenViewModel(category);

  if (isLoading)
    return (
      <LoadingView accessibilityLabel={`${category} Ansicht wird geladen`} />
    );

  if (isError) return <ErrorView />;

  return (
    <>
      <Stack.Screen
        options={{
          title: capitaliseFirstLetter(category),
          headerBackTitle: "Categories",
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
