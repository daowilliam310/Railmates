import { act, fireEvent, render } from "@testing-library/react-native";
import { Text } from "react-native";

import { fetchBartDepartures } from "@/features/transit/bartDepartures";
import { useBartDepartures } from "@/features/transit/useBartDepartures";

jest.mock("expo-router", () => {
  const { useEffect } = jest.requireActual<typeof import("react")>("react");
  return {
    useFocusEffect(effect: () => void | (() => void)) {
      useEffect(effect, [effect]);
    },
  };
});

jest.mock("@/features/transit/bartDepartures", () => ({
  ...jest.requireActual("@/features/transit/bartDepartures"),
  fetchBartDepartures: jest.fn(),
}));

function FeedProbe() {
  const feed = useBartDepartures(true);
  return <Text onPress={feed && "onRetry" in feed ? feed.onRetry : undefined}>{feed?.status}</Text>;
}

test("shares departures between screens and preserves the refresh deadline on navigation", async () => {
  jest.useFakeTimers({ now: Date.UTC(2026, 11, 26, 20) });
  const fetch = jest.mocked(fetchBartDepartures);
  const snapshot = () => ({ updatedAt: Date.now(), byStation: new Map([["MCAR", []]]) });
  fetch
    .mockResolvedValueOnce(snapshot())
    .mockRejectedValueOnce(new Error("network unavailable"))
    .mockImplementationOnce(async () => snapshot());

  const advance = (ms: number) => act(async () => jest.advanceTimersByTimeAsync(ms));
  try {
    const arrivals = await render(<FeedProbe />);
    expect(arrivals.getByText("loading")).toBeTruthy();
    await advance(0);
    expect(arrivals.getByText("live")).toBeTruthy();
    await advance(20_000);
    await arrivals.unmount();

    const station = await render(<FeedProbe />);
    expect(station.getByText("live")).toBeTruthy();
    await advance(9_999);
    expect(fetch).toHaveBeenCalledTimes(1);
    await advance(1);
    expect(fetch).toHaveBeenCalledTimes(2);
    expect(station.getByText("cached")).toBeTruthy();

    await fireEvent.press(station.getByText("cached"));
    expect(fetch).toHaveBeenCalledTimes(3);
    expect(station.getByText("live")).toBeTruthy();
    await station.unmount();
  } finally {
    jest.useRealTimers();
  }
});
