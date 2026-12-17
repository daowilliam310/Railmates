import { arrivals, stations, transitLines } from "@/data/mock/transit";
import { leaderboard } from "@/data/mock/social";
import {
  type AgencyId,
  type Arrival,
  type Friend,
  type LeaderboardEntry,
  type Station,
  type StationRef,
  type Train,
} from "@/data/mock/types";

/** Arrivals screen order. Live BART is not connected. */
const bartNearbyIds = ["MCAR", "19TH", "12TH", "WOAK"] as const;

export function stationKey(station: StationRef): string {
  return `${station.agencyId}:${station.stationId}`;
}

export function findStation(station: StationRef): Station | undefined {
  return stations.find(
    (item) => item.agencyId === station.agencyId && item.stationId === station.stationId,
  );
}

export function nearbyStations(agencyId: AgencyId): Station[] {
  if (agencyId !== "bart") {
    return [];
  }
  return bartNearbyIds.flatMap((stationId) => {
    const station = findStation({ agencyId, stationId });
    return station ? [station] : [];
  });
}

export function arrivalsForStation(station: StationRef): Arrival[] {
  return arrivals.filter(
    (item) => item.agencyId === station.agencyId && item.stationId === station.stationId,
  );
}

export function friendStatus(friend: Friend): string {
  if (!friend.sharing || !friend.ride) {
    return "Not sharing";
  }
  const nextStop = findStation({
    agencyId: friend.ride.agencyId,
    stationId: friend.ride.nextStopStationId,
  });
  if (!nextStop) {
    return "Not sharing";
  }
  return `${friend.ride.lineName} · next stop ${nextStop.name}`;
}

export function leaderboardFor(agencyId: LeaderboardEntry["agencyId"]): LeaderboardEntry[] {
  return leaderboard
    .filter((entry) => entry.agencyId === agencyId)
    .slice()
    .sort((a, b) => b.uniqueStations - a.uniqueStations);
}

export function stationName(agencyId: Train["agencyId"], stationId: string): string | undefined {
  return findStation({ agencyId, stationId })?.name;
}

export function lineById(agencyId: Train["agencyId"], lineId: Train["lineId"]) {
  return transitLines.find((line) => line.agencyId === agencyId && line.lineId === lineId);
}
