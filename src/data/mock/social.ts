import {
  type Friend,
  type FriendRequest,
  type LeaderboardMetric,
  type LeaderboardPeriod,
  type LeaderboardView,
} from "@/data/mock/types";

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

/** Friends allowed to see the signed-in rider. This is not their own ride status. */
export const rideAudience: Record<string, boolean> = {
  "user-jamie": true,
  "user-maya": true,
  "user-jordan": false,
  "user-noor": false,
};

export const friendRequests: FriendRequest[] = [
  {
    requestId: "request-avery",
    name: "Avery Kim",
    message: "Incoming friend request",
  },
];

const stationProgress = {
  eyebrow: "Your BART progress",
  value: "23 of 50 stations",
  caption: "Your all-time station collection.",
  completed: 23,
  total: 50,
};

const stationDescription = "Friends ranked by unique BART stations visited.";
const distanceDescription = "Friends ranked by miles traveled on BART.";
const rideDescription = "Friends ranked by time spent aboard BART trains.";

/** Fixture rankings. These are not a live count of stations, miles, or time. */
export const leaderboardViews: Record<
  LeaderboardMetric,
  Record<LeaderboardPeriod, LeaderboardView>
> = {
  stations: {
    weekly: {
      description: stationDescription,
      progress: stationProgress,
      rows: [
        { userId: "user-jamie", name: "Jamie Lee", initials: "JL", value: "31 stations" },
        { userId: "user-maya", name: "Maya Chen", initials: "MC", value: "27 stations" },
        {
          userId: "user-alex",
          name: "Alex Morgan (you)",
          initials: "AM",
          value: "23 stations",
          you: true,
        },
        { userId: "user-jordan", name: "Jordan Patel", initials: "JP", value: "18 stations" },
      ],
    },
    allTime: {
      description: stationDescription,
      progress: stationProgress,
      rows: [
        { userId: "user-jamie", name: "Jamie Lee", initials: "JL", value: "42 stations" },
        { userId: "user-maya", name: "Maya Chen", initials: "MC", value: "38 stations" },
        {
          userId: "user-alex",
          name: "Alex Morgan (you)",
          initials: "AM",
          value: "23 stations",
          you: true,
        },
        { userId: "user-jordan", name: "Jordan Patel", initials: "JP", value: "21 stations" },
      ],
    },
  },
  distance: {
    weekly: {
      description: distanceDescription,
      progress: {
        eyebrow: "Your BART distance",
        value: "116 mi",
        caption: "Your total this week.",
      },
      rows: [
        { userId: "user-maya", name: "Maya Chen", initials: "MC", value: "212 mi" },
        { userId: "user-jamie", name: "Jamie Lee", initials: "JL", value: "178 mi" },
        { userId: "user-jordan", name: "Jordan Patel", initials: "JP", value: "134 mi" },
        {
          userId: "user-alex",
          name: "Alex Morgan (you)",
          initials: "AM",
          value: "116 mi",
          you: true,
        },
      ],
    },
    allTime: {
      description: distanceDescription,
      progress: {
        eyebrow: "Your BART distance",
        value: "860 mi",
        caption: "Your total across all rides.",
      },
      rows: [
        { userId: "user-maya", name: "Maya Chen", initials: "MC", value: "1,540 mi" },
        { userId: "user-jamie", name: "Jamie Lee", initials: "JL", value: "1,296 mi" },
        {
          userId: "user-alex",
          name: "Alex Morgan (you)",
          initials: "AM",
          value: "860 mi",
          you: true,
        },
        { userId: "user-jordan", name: "Jordan Patel", initials: "JP", value: "712 mi" },
      ],
    },
  },
  rideTime: {
    weekly: {
      description: rideDescription,
      progress: {
        eyebrow: "Your BART ride time",
        value: "5h 22m",
        caption: "Your total this week.",
      },
      rows: [
        { userId: "user-jamie", name: "Jamie Lee", initials: "JL", value: "8h 30m" },
        { userId: "user-jordan", name: "Jordan Patel", initials: "JP", value: "7h 22m" },
        { userId: "user-maya", name: "Maya Chen", initials: "MC", value: "6h 45m" },
        {
          userId: "user-alex",
          name: "Alex Morgan (you)",
          initials: "AM",
          value: "5h 22m",
          you: true,
        },
      ],
    },
    allTime: {
      description: rideDescription,
      progress: {
        eyebrow: "Your BART ride time",
        value: "45h 40m",
        caption: "Your total across all rides.",
      },
      rows: [
        { userId: "user-jamie", name: "Jamie Lee", initials: "JL", value: "71h 20m" },
        { userId: "user-maya", name: "Maya Chen", initials: "MC", value: "64h 25m" },
        { userId: "user-jordan", name: "Jordan Patel", initials: "JP", value: "53h 30m" },
        {
          userId: "user-alex",
          name: "Alex Morgan (you)",
          initials: "AM",
          value: "45h 40m",
          you: true,
        },
      ],
    },
  },
};
