import { type Agency } from "@/data/mock/types";

export const bartAgency = {
  agencyId: "bart",
  name: "BART",
  region: "San Francisco Bay Area",
  enabled: true,
  stationCount: 50,
} as const satisfies Agency;

export const agencies: Agency[] = [
  bartAgency,
  { agencyId: "mbta", name: "MBTA", region: "Boston", enabled: false },
  { agencyId: "nyct", name: "NYC MTA", region: "New York City", enabled: false },
  { agencyId: "seattle", name: "Seattle", region: "Puget Sound", enabled: false },
  { agencyId: "tokyo", name: "Tokyo", region: "Greater Tokyo", enabled: false },
];
