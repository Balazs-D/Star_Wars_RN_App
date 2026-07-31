import { useGetCategory } from "@/features/Categories/infrastructure/hooks/useGetCategory";
import { CategoryKey } from "@/core/infrastructure/api/types";

export const useCategoryScreenViewModel = (category: CategoryKey) => {
  return {
    ...useGetCategory(category),
  };
};
