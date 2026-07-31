import { FlatList } from "react-native";
import { BaseText } from "@/core/presentation/components/atoms/BaseText/BaseText";
import { makeStyle } from "@/core/presentation/style/makeStyle";
import { CategoryKey, SwapiListItem } from "@/core/infrastructure/api/types";

import { TitleHeader } from "@/core/presentation/components/molecules/TitleHeader/TitleHeader";

interface CategoryItemsListProps<T extends SwapiListItem> {
  data: T[];
  title: CategoryKey;
}

export function CategoryItemsList<T extends SwapiListItem>({
  data,
  title,
}: CategoryItemsListProps<T>) {
  const styles = useStyles();

  return (
    <FlatList
      showsVerticalScrollIndicator={false}
      data={data}
      ListHeaderComponent={
        <TitleHeader title={title} subline={`Total Results: ${data.length}`} />
      }
      keyExtractor={(item, index) => item.url ?? `${getLabel(item)}-${index}`}
      renderItem={({ item }) => <BaseText>{getLabel(item)}</BaseText>}
      contentContainerStyle={styles.list}
    />
  );
}

function getLabel<T extends SwapiListItem>(item: T) {
  return item.name ?? item.title ?? "";
}

const useStyles = makeStyle((theme) => ({
  list: {
    gap: theme.spacing.m,
    paddingBottom: theme.spacing.xl,
  },
  header: {
    marginVertical: theme.spacing.xl,
    gap: theme.spacing.s,
  },
}));
