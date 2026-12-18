import { type Friend, type FriendRequest, type LeaderboardEntry } from "@/data/mock/types";

/** Friends publish a line, a station, or nothing. Coordinates are not part of this record. */
export const friends: Friend[] = [
  {
    userId: "user-jamie",
    name: "Jamie Lee",
    initials: "JL",
    sharing: true,
    ride: {
      agencyId: "bart",
      lineId: "red",
      lineName: "Red Line",
      nextStopStationId: "MCAR",
    },
    recentStationIds: ["MCAR", "19TH", "EMBR"],
  },
  {
    userId: "user-maya",
    name: "Maya Chen",
    initials: "MC",
    sharing: true,
    ride: null,
    atStationId: "EMBR",
    recentStationIds: ["EMBR"],
  },
  {
    userId: "user-jordan",
    name: "Jordan Patel",
    initials: "JP",
    sharing: false,
    ride: null,
    recentStationIds: [],
  },
  {
    userId: "user-noor",
    name: "Noor Reyes",
    initials: "NR",
    sharing: false,
    ride: null,
    recentStationIds: [],
  },
];

export const friendRequests: FriendRequest[] = [
  {
    requestId: "request-avery",
    name: "Avery Kim",
    message: "Incoming friend request",
  },
];

export const leaderboard: LeaderboardEntry[] = [
  {
    agencyId: "bart",
    userId: "user-jamie",
    name: "Jamie Lee",
    initials: "JL",
    uniqueStations: 31,
  },
  {
    agencyId: "bart",
    userId: "user-sam",
    name: "Sam Ortiz",
    initials: "SO",
    uniqueStations: 18,
  },
];
