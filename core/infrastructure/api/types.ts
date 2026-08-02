export type SwapiRoot = {
  films: string;
  people: string;
  planets: string;
  species: string;
  vehicles: string;
  starships: string;
};

/**
 * Shared List Item Shape
 *
 * Minimal interface for list views across all resource types.
 * We use this instead of full SWAPI entity types because the UI only needs
 * a display label (`name` or `title`) and a stable reference (`url`).
 *
 * In production, each resource type would have its own detailed response shape:
 * - Film, Person, Planet, Species, Vehicle, Starship — with full domain fields.
 * This polymorphic approach keeps list rendering logic DRY while maintaining
 * type safety for resource-specific detail screens.
 */
export type SwapiListItem = {
  name?: string;
  title?: string;
  url?: string;
};

export type CategoryKey = keyof SwapiRoot;
