import { SwapiRoot } from "./types";
import { apiConfig } from "@/core/infrastructure/config";

export async function swapiGet<T>(path: string): Promise<T> {
  const response = await fetch(`${apiConfig.SWAPI_BASE_URL}${path}`);

  if (!response.ok) {
    throw new Error(
      `SWAPI request failed: ${response.status} ${response.statusText}`,
    );
  }

  return (await response.json()) as Promise<T>;
}

export async function getSwapiCategories(): Promise<SwapiRoot> {
  const response = await fetch(apiConfig.SWAPI_BASE_URL);

  if (!response.ok) {
    throw new Error(
      `SWAPI categories request failed: ${response.status} ${response.statusText}`,
    );
  }

  return (await response.json()) as Promise<SwapiRoot>;
}
