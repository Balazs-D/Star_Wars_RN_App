import { useGetCategories } from "@/features/Categories/infrastructure/hooks/useGetCategories";
import { CategoryKey } from "@/core/infrastructure/api/types";
import { mapCategoriesToList } from "@/features/Categories/domain/mapCategoriesToList";

export type CategoryListItem = {
  name: CategoryKey;
  path: string;
};

export const useCategoriesScreenViewModel = () => {
  const { data, ...rest } = useGetCategories();

  return {
    ...rest,
    data: data ? mapCategoriesToList(data) : [],
  };
};
