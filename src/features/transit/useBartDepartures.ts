import { useFocusEffect } from "expo-router";
import { useCallback, useSyncExternalStore } from "react";
import { AppState } from "react-native";

import {
  bartSnapshotAge,
  fetchBartDepartures,
  type BartSnapshot,
} from "@/features/transit/bartDepartures";

// BART publishes this shared key in its docs. Use it only in development.
const demoKey = "MW9S-E7SL-26DU-VV8V";
const apiKey = process.env.EXPO_PUBLIC_BART_API_KEY?.trim() || (__DEV__ ? demoKey : "");
const refreshIntervalMs = 30_000;

export type BartDepartureProblem =
  | { status: "cached"; updatedAt: number; onRetry: () => void }
  | { status: "unavailable"; onRetry: () => void };

export type BartDeparturesFeed =
  | { status: "loading" }
  | { status: "live"; snapshot: BartSnapshot }
  | (Extract<BartDepartureProblem, { status: "cached" }> & { snapshot: BartSnapshot })
  | Extract<BartDepartureProblem, { status: "unavailable" }>;

const initialState = { status: "loading" } as const;
let feed: BartDeparturesFeed = initialState;
let latest: BartSnapshot | null = null;
let nextRefreshAt = 0;
let inFlight = false;
const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function publish(next: BartDeparturesFeed) {
  feed = next;
  for (const listener of listeners) listener();
}

function showLastKnown() {
  if (latest && bartSnapshotAge(latest.updatedAt) !== "expired") {
    publish({ status: "cached", snapshot: latest, updatedAt: latest.updatedAt, onRetry: retry });
  } else {
    publish({ status: "unavailable", onRetry: retry });
  }
}

async function refresh(force = false) {
  if (!apiKey || inFlight || (!force && Date.now() < nextRefreshAt)) return;
  inFlight = true;
  nextRefreshAt = Date.now() + refreshIntervalMs;
  if (latest && bartSnapshotAge(latest.updatedAt) !== "fresh") showLastKnown();
  try {
    const snapshot = await fetchBartDepartures(apiKey);
    const age = bartSnapshotAge(snapshot.updatedAt);
    if (age === "expired" || (latest && snapshot.updatedAt < latest.updatedAt)) {
      showLastKnown();
      return;
    }

    latest = snapshot;
    if (age === "fresh") publish({ status: "live", snapshot });
    else showLastKnown();
  } catch {
    showLastKnown();
  } finally {
    inFlight = false;
  }
}

function retry() {
  void refresh(true);
}

/** Shares one network-wide request/cache between Arrivals and station detail. */
export function useBartDepartures(enabled: boolean): BartDeparturesFeed | null {
  const active = enabled && !!apiKey;
  const state = useSyncExternalStore(
    subscribe,
    () => (active ? feed : initialState),
    () => initialState,
  );
  useFocusEffect(
    useCallback(() => {
      if (!active) return;

      let focused = true;
      let timeout: ReturnType<typeof setTimeout>;
      function scheduleRefresh() {
        clearTimeout(timeout);
        if (
          !focused ||
          AppState.currentState === "background" ||
          AppState.currentState === "inactive"
        ) {
          return;
        }
        // Opening a station must not reset the shared polling deadline.
        timeout = setTimeout(
          () => {
            void refresh().finally(scheduleRefresh);
          },
          Math.max(0, nextRefreshAt - Date.now()),
        );
      }

      scheduleRefresh();
      const subscription = AppState.addEventListener("change", scheduleRefresh);
      return () => {
        focused = false;
        clearTimeout(timeout);
        subscription.remove();
      };
    }, [active]),
  );
  return active ? state : null;
}
