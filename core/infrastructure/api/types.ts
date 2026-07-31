export type SwapiRoot = {
  films: string;
  people: string;
  planets: string;
  species: string;
  vehicles: string;
  starships: string;
};

// Minimal shared shape for list views. We use this instead of full SWAPI
// entity types because the UI only needs a display label and a stable key.
// In a production project, each resource would ideally have its own detailed
// response type, e.g. Film, Person, Planet, Species, Vehicle, and Starship.
export type SwapiListItem = {
  name?: string;
  title?: string;
  url?: string;
};

export type CategoryKey = keyof SwapiRoot;
