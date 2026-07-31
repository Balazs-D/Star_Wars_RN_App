import { swapiGet } from "./client";

export function createResourceApi<T>(resourcePath: string) {
  // In a production project, runtime response validation with a schema library
  // such as Zod or Valibot could add a safety layer for detecting API/type mismatches.
  return {
    getAll: (): Promise<T[]> => swapiGet<T[]>(`/${resourcePath}/`),
  };
}
