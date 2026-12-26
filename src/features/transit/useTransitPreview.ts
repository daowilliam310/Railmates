import { useFocusEffect, useLocalSearchParams, useRouter } from "expo-router";
import { useCallback } from "react";

export type TransitFeedState =
  | { status: "live" | "loading" }
  | { status: "empty" }
  | { status: "offline"; onRetry: () => void }
  | { status: "underground"; stationName: string; updatedMinutesAgo: number };

const mockLoadDuration = 1100;

/** URL-driven fixtures for reviewing states independently of the transit feed. */
export function useTransitPreview(): TransitFeedState {
  const router = useRouter();
  const { preview } = useLocalSearchParams<{ preview?: string }>();
  const isLoading = preview === "loading";

  useFocusEffect(
    useCallback(() => {
      if (!isLoading) return;

      const timer = setTimeout(() => router.setParams({ preview: "mock" }), mockLoadDuration);
      return () => clearTimeout(timer);
    }, [isLoading, router]),
  );

  if (preview === "offline") {
    return { status: "offline", onRetry: () => router.setParams({ preview: "loading" }) };
  }
  if (preview === "underground") {
    return { status: "underground", stationName: "MacArthur", updatedMinutesAgo: 2 };
  }
  if (preview === "empty") {
    return { status: "empty" };
  }
  return { status: isLoading ? "loading" : "live" };
}
