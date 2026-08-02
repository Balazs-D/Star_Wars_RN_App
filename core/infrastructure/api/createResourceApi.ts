import { swapiGet } from "./client";

/**
 * Resource API Factory
 *
 * Production Pattern:
 * Runtime response validation using a schema library (Zod, Valibot, etc.)
 * provides type safety guardrails: catches API/schema mismatches at runtime,
 * ensures data integrity, and prevents silent type errors in the UI layer.
 *
 * Pragmatic Approach (this project):
 * TypeScript types provide static safety; runtime validation is omitted
 * for brevity since the SWAPI contract is stable and well-documented.
 * In production, validation schemas should be the single source of truth.
 */

export function createResourceApi<T>(resourcePath: string) {
  return {
    getAll: (): Promise<T[]> => swapiGet<T[]>(`/${resourcePath}/`),
  };
}
