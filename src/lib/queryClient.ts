import { QueryClient } from "@tanstack/react-query";

/**
 * Creates a new QueryClient instance with default options
 * 
 * Configuration includes:
 * - Retry logic for failed queries
 * - Stale time settings for caching
 * - Error handling defaults
 */
export function makeQueryClient() {
  return new QueryClient({
    defaultOptions: {
      queries: {
        // Data is considered fresh for 1 minute
        staleTime: 60 * 1000,
        // Retry failed queries up to 3 times
        retry: 3,
        // Refetch on window focus for fresh data
        refetchOnWindowFocus: true,
      },
      mutations: {
        // Don't retry mutations by default
        retry: false,
      },
    },
  });
}

// Browser-side query client singleton
let browserQueryClient: QueryClient | undefined = undefined;

/**
 * Returns the QueryClient instance
 * - On server: creates new instance each time
 * - On browser: returns singleton instance
 */
export function getQueryClient() {
  if (typeof window === "undefined") {
    // Server: always create a new query client
    return makeQueryClient();
  } else {
    // Browser: use singleton pattern
    if (!browserQueryClient) {
      browserQueryClient = makeQueryClient();
    }
    return browserQueryClient;
  }
}
