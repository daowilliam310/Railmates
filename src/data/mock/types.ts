import { type LineName } from "@/theme/theme";

/**
 * Fixture types. Station ids are only unique together with agencyId.
 * Live BART, MBTA, and MTA services are not connected.
 */

export type AgencyId = "bart" | "mbta" | "nyct";

export type StationRef = {
  agencyId: AgencyId;
  stationId: string;
};

export type Agency = {
  agencyId: AgencyId;
  name: string;
  enabled: boolean;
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

export type LeaderboardEntry = {
  agencyId: AgencyId;
  userId: string;
  name: string;
  initials: string;
  uniqueStations: number;
};

export type MockAccount = {
  userId: string;
  email: string;
  displayName: string;
  initials: string;
};
