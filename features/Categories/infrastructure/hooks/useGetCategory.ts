import { useQuery } from "@/core/infrastructure/hooks/useQuery";
import {
  filmsApi,
  peopleApi,
  planetsApi,
  speciesApi,
  starshipsApi,
  vehiclesApi,
} from "@/core/infrastructure/api";
import { CategoryKey, SwapiListItem } from "@/core/infrastructure/api/types";

type CategoryApi = {
  getAll: () => Promise<SwapiListItem[]>;
};

const categoryApiMap: Record<CategoryKey, CategoryApi> = {
  films: filmsApi,
  people: peopleApi,
  planets: planetsApi,
  species: speciesApi,
  vehicles: vehiclesApi,
  starships: starshipsApi,
};

export const useGetCategory = (category: CategoryKey) =>
  useQuery({
    queryKey: ["category", category],
    queryFn: () => categoryApiMap[category].getAll(),
  });
