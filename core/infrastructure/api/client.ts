import { SwapiRoot } from "./types";
import { apiConfig } from "@/core/infrastructure/config";

/**
 * API Client
 *
 * In a production application, this would be structured as:
 * - Custom error classes (HttpApiError, AuthenticationRequiredError) for typed error handling
 * - Auth mode configuration ('required' | 'optional' | 'none') to enforce auth contracts
 * - Token management layer with expiry checks and automatic refresh
 * - Centralized request/response interceptors for logging, retries, and error recovery
 * - Request options with auth headers and proper typing
 *
 * For this showcase project, we keep it minimal: direct fetch calls with basic error handling.
 * The patterns below demonstrate how this could scale to production needs.
 */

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
