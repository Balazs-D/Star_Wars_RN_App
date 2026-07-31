import { FlatList } from "react-native";
import { CategoryItem } from "@/features/Categories/presentation/components/CategoryItem/CategoryItem";
import { makeStyle } from "@/core/presentation/style/makeStyle";
import { CategoryListItem } from "@/features/Categories/presentation/screens/Categories/useCategoriesScreenViewModel";

interface CategoryListProps {
  data: CategoryListItem[];
}

export const CategoryList = ({ data }: CategoryListProps) => {
  const styles = useStyle();
  return (
    <FlatList
      data={data}
      keyExtractor={(item) => item.name}
      renderItem={({ item }) => <CategoryItem name={item.name} />}
      contentContainerStyle={styles.list}
    />
  );
};

const useStyle = makeStyle((theme) => ({
  list: {
    gap: theme.spacing.m,
  },
}));
