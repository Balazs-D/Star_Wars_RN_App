import { useQuery } from "@/core/infrastructure/hooks/useQuery";
import { getSwapiCategories } from "@/core/infrastructure/api/client";

export const CATEGORIES_QUERY_KEY = ["categories"] as const;

export const useGetCategories = () =>
  useQuery({
    queryKey: CATEGORIES_QUERY_KEY,
    queryFn: getSwapiCategories,
  });
