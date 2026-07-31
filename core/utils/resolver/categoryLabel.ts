import { SwapiListItem } from "@/core/infrastructure/api";

export function resolveLabel<T extends SwapiListItem>(
  item: T,
  getLabel?: (item: T) => string,
) {
  return getLabel?.(item) ?? item.name ?? item.title ?? "";
}
