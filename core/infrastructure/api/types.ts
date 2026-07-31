export type SwapiRoot = {
  films: string;
  people: string;
  planets: string;
  species: string;
  vehicles: string;
  starships: string;
};

export type SwapiListResponse<T> = {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
};
