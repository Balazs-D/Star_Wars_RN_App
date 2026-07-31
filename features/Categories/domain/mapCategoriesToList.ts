import { SwapiRoot } from "@/core/infrastructure/api/types";
import { CategoryListItem } from "@/features/Categories/presentation/screens/useCategoriesScrenViewModel";

export const mapCategoriesToList = (root: SwapiRoot): CategoryListItem[] =>
  (Object.entries(root) as [keyof SwapiRoot, string][]).map(([name, path]) => ({
    name,
    path,
  }));
