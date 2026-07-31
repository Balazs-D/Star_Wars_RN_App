import { SwapiRoot } from "./types";

const BASE_URL = "https://swapi.dev/api";
const SWAPI_INFO_ROOT = "https://swapi.info/api/";

export async function swapiGet<T>(path: string): Promise<T> {
  const response = await fetch(`${BASE_URL}${path}`);

  if (!response.ok) {
    throw new Error(
      `SWAPI request failed: ${response.status} ${response.statusText}`,
    );
  }

  return (await response.json()) as Promise<T>;
}

export async function getSwapiCategories(): Promise<SwapiRoot> {
  const response = await fetch(SWAPI_INFO_ROOT);

  if (!response.ok) {
    throw new Error(
      `SWAPI categories request failed: ${response.status} ${response.statusText}`,
    );
  }

  return (await response.json()) as Promise<SwapiRoot>;
}
