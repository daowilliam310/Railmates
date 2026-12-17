import { type Arrival, type Station, type Train, type TransitLine } from "@/data/mock/types";

/**
 * Public station coordinates, rounded for the mock map.
 * They are fixtures, not a live vehicle feed.
 * The MBTA row reuses stationId MCAR on purpose: ids collide across agencies.
 */
export const stations: Station[] = [
  {
    agencyId: "bart",
    stationId: "MCAR",
    name: "MacArthur",
    latitude: 37.829,
    longitude: -122.267,
    distanceLabel: "0.3 mi away",
  },
  {
    agencyId: "bart",
    stationId: "19TH",
    name: "19th St Oakland",
    latitude: 37.808,
    longitude: -122.269,
    distanceLabel: "1.1 mi away",
  },
  {
    agencyId: "bart",
    stationId: "12TH",
    name: "12th St / Oakland City Center",
    latitude: 37.804,
    longitude: -122.272,
    distanceLabel: "1.5 mi away",
  },
  {
    agencyId: "bart",
    stationId: "WOAK",
    name: "West Oakland",
    latitude: 37.805,
    longitude: -122.295,
    distanceLabel: "2.1 mi away",
  },
  {
    agencyId: "bart",
    stationId: "ASHB",
    name: "Ashby",
    latitude: 37.853,
    longitude: -122.27,
    distanceLabel: "1.4 mi away",
  },
  {
    agencyId: "bart",
    stationId: "DBRK",
    name: "Downtown Berkeley",
    latitude: 37.87,
    longitude: -122.268,
    distanceLabel: "2.1 mi away",
  },
  {
    agencyId: "bart",
    stationId: "RICH",
    name: "Richmond",
    latitude: 37.937,
    longitude: -122.353,
    distanceLabel: "8.2 mi away",
  },
  {
    agencyId: "bart",
    stationId: "BERW",
    name: "Berryessa",
    latitude: 37.368,
    longitude: -121.874,
    distanceLabel: "34 mi away",
  },
  {
    agencyId: "bart",
    stationId: "ANTC",
    name: "Antioch",
    latitude: 37.996,
    longitude: -121.783,
    distanceLabel: "32 mi away",
  },
  {
    agencyId: "mbta",
    stationId: "MCAR",
    name: "Fixture station",
    latitude: 42.366,
    longitude: -71.062,
    distanceLabel: "",
  },
];

export const transitLines: TransitLine[] = [
  { agencyId: "bart", lineId: "red", name: "Red", destination: "Richmond" },
  { agencyId: "bart", lineId: "orange", name: "Orange", destination: "Berryessa" },
  { agencyId: "bart", lineId: "yellow", name: "Yellow", destination: "Antioch" },
  { agencyId: "bart", lineId: "green", name: "Green", destination: "Daly City" },
  { agencyId: "bart", lineId: "blue", name: "Blue", destination: "Dublin/Pleasanton" },
];

export const arrivals: Arrival[] = [
  { agencyId: "bart", stationId: "MCAR", lineId: "red", destination: "Richmond", minutes: 4 },
  { agencyId: "bart", stationId: "MCAR", lineId: "orange", destination: "Berryessa", minutes: 7 },
  { agencyId: "bart", stationId: "MCAR", lineId: "yellow", destination: "Antioch", minutes: 9 },
  { agencyId: "bart", stationId: "19TH", lineId: "red", destination: "Richmond", minutes: 6 },
  { agencyId: "bart", stationId: "19TH", lineId: "orange", destination: "Berryessa", minutes: 9 },
  { agencyId: "bart", stationId: "19TH", lineId: "yellow", destination: "SFO", minutes: 12 },
  { agencyId: "bart", stationId: "12TH", lineId: "red", destination: "Richmond", minutes: 8 },
  { agencyId: "bart", stationId: "12TH", lineId: "orange", destination: "Berryessa", minutes: 11 },
  { agencyId: "bart", stationId: "12TH", lineId: "yellow", destination: "SFO", minutes: 14 },
  { agencyId: "bart", stationId: "WOAK", lineId: "red", destination: "Richmond", minutes: 11 },
  { agencyId: "bart", stationId: "WOAK", lineId: "orange", destination: "Berryessa", minutes: 14 },
  { agencyId: "bart", stationId: "WOAK", lineId: "yellow", destination: "SFO", minutes: 16 },
  { agencyId: "bart", stationId: "ASHB", lineId: "red", destination: "Richmond", minutes: 6 },
  { agencyId: "bart", stationId: "DBRK", lineId: "red", destination: "Richmond", minutes: 9 },
];

export const trains: Train[] = [
  {
    agencyId: "bart",
    trainId: "bart-red-richmond",
    lineId: "red",
    title: "Red Line to Richmond",
    riderUserId: "user-jamie",
    stops: [
      { stationId: "MCAR", minutes: 2 },
      { stationId: "ASHB", minutes: 6 },
      { stationId: "DBRK", minutes: 9 },
    ],
  },
];
