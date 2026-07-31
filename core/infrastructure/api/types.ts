export type SwapiRoot = {
  films: string;
  people: string;
  planets: string;
  species: string;
  vehicles: string;
  starships: string;
};

// Shared minimal shape for list views: use this instead of the full SWAPI
// response/entity types since we only need a display label and a stable key.
export type SwapiListItem = {
  name?: string;
  title?: string;
  url?: string;
};

export type CategoryKey = keyof SwapiRoot;
