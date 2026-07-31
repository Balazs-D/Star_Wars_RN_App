import { BasePage } from "@/core/presentation/components/templates/BasePage/BasePage";
import { BaseContainer } from "@/core/presentation/components/templates/BaseContainer/BaseContainer";
import { useAppTranslation } from "@/core/presentation/hooks/useAppTranslation";
import { Categories } from "@/features/Categories/presentation/components/Categories/Categories";
import { useCategoriesScreenViewModel } from "@/features/Categories/presentation/screens/Categories/useCategoriesScreenViewModel";
import { QueryStateBoundary } from "@/core/presentation/components/templates/QueryStateBoundary/QueryStateBoundary";
import { PageContentStatic } from "@/core/presentation/components/templates/PageContentStatic/PageContentStatic";
import { MainHeader } from "@/core/presentation/components/molecules/MainHeader/MainHeader";

export const CategoriesScreen = () => {
  const { t } = useAppTranslation();
  const { data, isLoading, isError } = useCategoriesScreenViewModel();

  return (
    <BasePage edges={["top"]}>
      <PageContentStatic>
        <MainHeader />
        <QueryStateBoundary
          data={data}
          isLoading={isLoading}
          isError={isError}
          isEmpty={() => false}
          loadingAccessibilityLabel={t(
            ($) => $.categories.listLoadingAccessibility,
          )}
        >
          <BaseContainer hasFlex>
            <Categories data={data ?? []} />
          </BaseContainer>
        </QueryStateBoundary>
      </PageContentStatic>
    </BasePage>
  );
};
