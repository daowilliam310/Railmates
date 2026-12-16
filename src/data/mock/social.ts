import { type Friend, type LeaderboardEntry } from "@/data/mock/types";

/** Friends publish a line and next stop. Coordinates are not part of this record. */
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
  },
  {
    userId: "user-sam",
    name: "Sam Ortiz",
    initials: "SO",
    sharing: false,
    ride: null,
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
