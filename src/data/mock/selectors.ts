import { arrivals, stations, trains, transitLines } from "@/data/mock/transit";
import { friends, leaderboardViews } from "@/data/mock/social";
import {
  type AgencyId,
  type Arrival,
  type DepartureDirection,
  type Friend,
  type LeaderboardMetric,
  type LeaderboardPeriod,
  type LeaderboardView,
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

/** Next three estimates for an Arrivals card. Station detail uses the full list. */
export function arrivalsForStation(station: StationRef): Arrival[] {
  return arrivals
    .filter((item) => item.agencyId === station.agencyId && item.stationId === station.stationId)
    .slice(0, 3);
}

export type DepartureGroup = {
  direction: DepartureDirection;
  platform: string;
  arrivals: Arrival[];
};

const directionOrder: DepartureDirection[] = ["northbound", "southbound"];

export function departuresForStation(station: StationRef): DepartureGroup[] {
  const rows = arrivals.filter(
    (item) => item.agencyId === station.agencyId && item.stationId === station.stationId,
  );
  return directionOrder.flatMap((direction) => {
    const inDirection = rows.filter((item) => item.direction === direction);
    const platform = inDirection[0]?.platform;
    if (!platform) {
      return [];
    }
    return [{ direction, platform, arrivals: inDirection }];
  });
}

export function friendStatus(friend: Friend): string {
  if (friend.sharing && friend.ride) {
    const nextStop = findStation({
      agencyId: friend.ride.agencyId,
      stationId: friend.ride.nextStopStationId,
    });
    if (nextStop) {
      return `${friend.ride.lineName} · next stop ${nextStop.name}`;
    }
  }
  if (friend.atStationId) {
    const station = findStation({ agencyId: "bart", stationId: friend.atStationId });
    if (station) {
      return `At ${station.name}`;
    }
  }
  return "Not riding";
}

export type FriendTrainDetail = {
  trainId: string;
  destination: string;
  stopName: string;
  eta: string;
};

export type FriendDetail = {
  userId: string;
  name: string;
  initials: string;
  headline: string;
  train: FriendTrainDetail | null;
  recentStations: string[];
};

/** Shared ride for one friend. Station names only; this is not a live location. */
export function friendDetail(userId: string): FriendDetail | undefined {
  const friend = friends.find((item) => item.userId === userId);
  if (!friend) {
    return undefined;
  }
  const train = friend.ride
    ? trains.find(
        (item) => item.riderUserId === friend.userId && item.lineId === friend.ride?.lineId,
      )
    : undefined;
  const line = friend.ride ? lineById(friend.ride.agencyId, friend.ride.lineId) : undefined;
  const nextStop = train?.stops[0];
  const nextStopName = nextStop ? stationName(train.agencyId, nextStop.stationId) : undefined;
  return {
    userId: friend.userId,
    name: friend.name,
    initials: friend.initials,
    headline: friend.ride
      ? `Riding now · ${friend.ride.lineName}`
      : friend.atStationId
        ? friendStatus(friend)
        : "Not riding",
    train:
      train && line && nextStop && nextStopName
        ? {
            trainId: train.trainId,
            destination: `Toward ${line.destination}`,
            stopName: nextStopName,
            eta: `${nextStop.minutes} min`,
          }
        : null,
    recentStations: friend.recentStationIds.flatMap((stationId) => {
      const name = stationName("bart", stationId);
      return name ? [name] : [];
    }),
  };
}

/** Rankings for one metric and period. These fixtures are not a live tally. */
export function leaderboardView(
  metric: LeaderboardMetric,
  period: LeaderboardPeriod,
): LeaderboardView {
  return leaderboardViews[metric][period];
}

export function stationName(agencyId: Train["agencyId"], stationId: string): string | undefined {
  return findStation({ agencyId, stationId })?.name;
}

export function lineById(agencyId: Train["agencyId"], lineId: Train["lineId"]) {
  return transitLines.find((line) => line.agencyId === agencyId && line.lineId === lineId);
}

export type TrainSheet = {
  trainId: string;
  title: string;
  riderStatus: string;
  hasRider: boolean;
  stops: { name: string; eta: string }[];
};

/** Next stops for the map train sheet. These are fixtures, not a live vehicle feed. */
export function trainSheet(trainId: string): TrainSheet | undefined {
  const train = trains.find((item) => item.trainId === trainId);
  if (!train) {
    return undefined;
  }
  const rider = train.riderUserId
    ? friends.find((friend) => friend.userId === train.riderUserId)
    : undefined;
  return {
    trainId: train.trainId,
    title: train.title,
    riderStatus: rider ? `${rider.name} is riding this train` : "No friends on this train",
    hasRider: Boolean(rider),
    stops: train.stops.flatMap((stop) => {
      const name = stationName(train.agencyId, stop.stationId);
      return name ? [{ name, eta: `${stop.minutes} min` }] : [];
    }),
  };
}
