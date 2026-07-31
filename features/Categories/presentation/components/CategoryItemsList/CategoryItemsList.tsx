import { FlatList } from "react-native";
import { BaseText } from "@/core/presentation/components/atoms/BaseText/BaseText";
import { makeStyle } from "@/core/presentation/style/makeStyle";
import { useAppTranslation } from "@/core/presentation/hooks/useAppTranslation";
import { CategoryKey, SwapiListItem } from "@/core/infrastructure/api/types";

import { TitleHeader } from "@/core/presentation/components/molecules/TitleHeader/TitleHeader";
import { getCategoryLabel } from "@/features/Categories/domain/resolveCategoryLabel";

interface CategoryItemsListProps {
  data: SwapiListItem[];
  title: CategoryKey;
}

export function CategoryItemsList({ data, title }: CategoryItemsListProps) {
  const styles = useStyles();
  const { t } = useAppTranslation();
  const translatedTitle = getCategoryLabel(title, t);

  return (
    <FlatList
      showsVerticalScrollIndicator={false}
      data={data}
      ListHeaderComponent={
        <TitleHeader
          title={translatedTitle}
          subline={t(($) => $.categories.totalResults, { count: data.length })}
        />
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
