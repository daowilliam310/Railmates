import { type LineName } from "@/theme/theme";

/**
 * Fixture types. Station ids are only unique together with agencyId.
 * Live transit services are not connected.
 */

export type AgencyId = "bart" | "mbta" | "nyct" | "seattle" | "tokyo";

export type StationRef = {
  agencyId: AgencyId;
  stationId: string;
};

export type Agency = {
  agencyId: AgencyId;
  name: string;
  region: string;
  enabled: boolean;
  stationCount?: number;
};

export type ServiceAlert = {
  title: string;
  message: string;
};

export type Station = StationRef & {
  name: string;
  latitude: number;
  longitude: number;
  distanceLabel: string;
  /** Eyebrow such as "BART in Oakland". Falls back to the agency name. */
  areaLabel?: string;
  address?: string;
  alert?: ServiceAlert;
};

export type DepartureDirection = "northbound" | "southbound";

export type TransitLine = {
  agencyId: AgencyId;
  lineId: LineName;
  name: string;
  destination: string;
};

export type Arrival = StationRef & {
  lineId: LineName;
  destination: string;
  minutes: number;
  direction: DepartureDirection;
  platform: string;
};

export type TrainStop = {
  stationId: string;
  minutes: number;
};

export type Train = {
  agencyId: AgencyId;
  trainId: string;
  lineId: LineName;
  title: string;
  riderUserId: string | null;
  stops: TrainStop[];
};

/** Shared ride status. This never includes coordinates. */
export type FriendRide = {
  agencyId: AgencyId;
  lineId: LineName;
  lineName: string;
  nextStopStationId: string;
};

export type Friend = {
  userId: string;
  name: string;
  initials: string;
  sharing: boolean;
  ride: FriendRide | null;
  /** Station they are waiting at, when they are not on a train. */
  atStationId?: string;
  /** Station names already shared. No route or coordinates. */
  recentStationIds: string[];
};

export type FriendRequest = {
  requestId: string;
  name: string;
  message: string;
};

export type LeaderboardMetric = "stations" | "distance" | "rideTime";
export type LeaderboardPeriod = "weekly" | "allTime";

export type LeaderboardRow = {
  userId: string;
  name: string;
  initials: string;
  value: string;
  you?: boolean;
};

export type LeaderboardProgress = {
  eyebrow: string;
  value: string;
  caption: string;
  /** Station collection only. Miles and ride time have no bar. */
  completed?: number;
  total?: number;
};

export type LeaderboardView = {
  description: string;
  progress: LeaderboardProgress;
  rows: LeaderboardRow[];
};

export type MockAccount = {
  userId: string;
  email: string;
  displayName: string;
  initials: string;
};
