import { QueryClient, QueryCache, MutationCache } from "@tanstack/react-query";

/**
 * React Query Client Configuration
 *
 * Production patterns (as shown in real-world implementations):
 * - QueryCache/MutationCache with centralized error logging
 * - Error categorization and retry logic based on error types
 * - Suppression flags for per-mutation error handling control
 *
 * For this project: minimal setup with sensible defaults.
 * Can be extended with error handlers and logging as needed.
 */

export const queryClient = new QueryClient({
  queryCache: new QueryCache({
    onError: (_error, _query) => {
      // TODO: Add centralized query error logging here
      // logAppError(error, { source: 'react-query', type: 'query', ... });
    },
  }),
  mutationCache: new MutationCache({
    onError: (_error, _variables, _context, _mutation) => {
      // TODO: Add centralized mutation error logging here
      // Check mutation.options.meta?.suppressGlobalErrorLog to conditionally log
      // logAppError(error, { source: 'react-query', type: 'mutation', ... });
    },
  }),
  defaultOptions: {
    queries: {
      staleTime: 60 * 1000, // 1 minute
      gcTime: 10 * 60 * 1000, // 10 minutes (formerly cacheTime)
      retry: (failureCount) => failureCount < 2, // Retry up to 2 times
    },
    mutations: {
      retry: 0, // Don't retry mutations by default
    },
  },
});
