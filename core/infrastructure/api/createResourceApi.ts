import { swapiGet } from "./client";

export function createResourceApi<T>(resourcePath: string) {
  return {
    getAll: (): Promise<T[]> => swapiGet<T[]>(`/${resourcePath}/`),

    getById: (id: number): Promise<T> => swapiGet<T>(`/${resourcePath}/${id}/`),
  };
}
