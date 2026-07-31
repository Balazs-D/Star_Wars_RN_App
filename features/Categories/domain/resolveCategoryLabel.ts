import { CategoryKey } from "@/core/infrastructure/api/types";
import { useAppTranslation } from "@/core/presentation/hooks/useAppTranslation";

export const getCategoryLabel = (
  category: CategoryKey,
  t: ReturnType<typeof useAppTranslation>["t"],
) => {
  switch (category) {
    case "films":
      return t(($) => $.categories.labels.films);
    case "people":
      return t(($) => $.categories.labels.people);
    case "planets":
      return t(($) => $.categories.labels.planets);
    case "species":
      return t(($) => $.categories.labels.species);
    case "vehicles":
      return t(($) => $.categories.labels.vehicles);
    case "starships":
      return t(($) => $.categories.labels.starships);
  }
};
