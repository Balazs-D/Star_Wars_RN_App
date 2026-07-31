import { BasePage } from "@/core/presentation/components/templates/BasePage/BasePage";
import { BaseContainer } from "@/core/presentation/components/templates/BaseContainer/BaseContainer";
import { ErrorView } from "@/core/presentation/components/atoms/ErrorView/ErrorView";
import { LoadingView } from "@/core/presentation/components/atoms/LoadingView/LoadingView";
import { useAppTranslation } from "@/core/presentation/hooks/useAppTranslation";
import { Categories } from "@/features/Categories/presentation/components/Categories/Categories";
import { useCategoriesScreenViewModel } from "@/features/Categories/presentation/screens/Categories/useCategoriesScreenViewModel";

export const CategoriesScreen = () => {
  const { t } = useAppTranslation();
  const { data, isLoading, isError } = useCategoriesScreenViewModel();

  if (isLoading) {
    return (
      <LoadingView
        accessibilityLabel={t(($) => $.categories.listLoadingAccessibility)}
      />
    );
  }

  if (isError) return <ErrorView />;

  return (
    <BasePage edges={["top"]}>
      <BaseContainer>
        <Categories data={data} />
      </BaseContainer>
    </BasePage>
  );
};
