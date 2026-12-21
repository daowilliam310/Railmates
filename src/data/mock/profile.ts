/** Profile totals and badges. These are fixtures, not a live rider history. */
export const profileStats = [
  { value: "23", label: "Stations" },
  { value: "46", label: "Rides" },
  { value: "3", label: "Badges" },
] as const;

export const profileBadges = [
  { title: "First Ride", detail: "Completed your first BART ride" },
  { title: "Bay Explorer", detail: "Visited 20 unique BART stations" },
  { title: "Weekend Rider", detail: "Rode BART on a weekend" },
] as const;

export const profileAgencyDetail = "BART · San Francisco Bay Area";
