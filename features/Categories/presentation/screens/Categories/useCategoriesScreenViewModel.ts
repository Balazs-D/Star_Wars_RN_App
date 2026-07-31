import { useGetCategories } from "@/features/Categories/infrastructure/hooks/useGetCategories";
import { mapCategoriesToList } from "@/features/Categories/domain/mapCategoriesToList";

export type CategoryListItem = {
  name: string;
  path: string;
};

export const useCategoriesScreenViewModel = () => {
  const { data, ...rest } = useGetCategories();

  return {
    ...rest,
    data: data ? mapCategoriesToList(data) : [],
  };
};
