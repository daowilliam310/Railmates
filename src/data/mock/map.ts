/**
 * Positions on the illustrated map frame, 390 by 608.
 * These are fixture placements, not a live vehicle or tile feed.
 */

export const mapFrame = {
  width: 390,
  height: 608,
} as const;

export const mapPlaces = [
  { name: "Berkeley", x: 267, y: 117 },
  { name: "Oakland", x: 284, y: 285 },
  { name: "San Francisco", x: 17, y: 499 },
  { name: "San Francisco Bay", x: 26, y: 264 },
] as const;

export const mapStations = [
  { stationId: "RICH", x: 217, y: 81, labelX: 156, labelY: 76 },
  { stationId: "DBRK", x: 248, y: 198, labelX: 140, labelY: 194 },
  { stationId: "MCAR", x: 259, y: 250, labelX: 276, labelY: 247 },
  { stationId: "19TH", x: 232, y: 290, labelX: 247, labelY: 302 },
  { stationId: "WOAK", x: 174, y: 338, labelX: 190, labelY: 352 },
  { stationId: "EMBR", x: 112, y: 381, labelX: 128, labelY: 392 },
  { stationId: "DALY", x: 54, y: 457, labelX: 71, labelY: 463 },
] as const;

/** Top-left of the mock last-known position badge near MacArthur. */
export const mapLastKnownPosition = { x: 149, y: 212 } as const;

/** The prototype advances once from the Map frame to its trains-in-motion frame. */
export const mapTrainMotion = { delay: 2200, duration: 650 } as const;

export const mapTrains = [
  { trainId: "bart-red-richmond", x: 207, y: 271, motionTarget: { x: 212, y: 261 } },
  { trainId: "bart-blue-dublin", x: 325, y: 353, motionTarget: { x: 312, y: 344 } },
  { trainId: "bart-yellow-antioch", x: 68, y: 403, motionTarget: { x: 76, y: 393 } },
] as const;
