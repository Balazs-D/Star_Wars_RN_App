import { useLocalSearchParams } from "expo-router";
import { CategoryScreen } from "@/features/Categories/presentation/screens/Category/CategoryScreen";
import { CategoryKey } from "@/core/infrastructure/api/types";

type CategoryPageRouteParams = {
  category: CategoryKey;
};

export default function CategoryPage() {
  const { category } = useLocalSearchParams<CategoryPageRouteParams>();

  return <CategoryScreen category={category} />;
}
