import { BasePage } from "@/core/presentation/components/templates/BasePage/BasePage";
import { BaseText } from "@/core/presentation/components/atoms/BaseText/BaseText";
import { BaseContainer } from "@/core/presentation/components/templates/BaseContainer/BaseContainer";
import { CategoryList } from "@/features/Categories/presentation/components/CategoryList/CategoryList";
import { useCategoriesScreenViewModel } from "@/features/Categories/presentation/screens/Categories/useCategoriesScreenViewModel";

export const CategoriesScreen = () => {
  const { data, isLoading, isError } = useCategoriesScreenViewModel();

  if (isLoading) return <BaseText>Loading...</BaseText>;
  if (isError) return <BaseText>Something went wrong</BaseText>;

  return (
    <BasePage edges={["top"]}>
      <BaseContainer>
        <CategoryList data={data} />
      </BaseContainer>
    </BasePage>
  );
};
