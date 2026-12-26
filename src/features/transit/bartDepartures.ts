import { type DepartureDirection } from "@/data/mock/types";
import { type LineName } from "@/theme/theme";

const bartEndpoint = "https://api.bart.gov/api/etd.aspx";
const refreshTimeoutMs = 10_000;

const bartColors: ReadonlyMap<string, LineName> = new Map([
  ["RED", "red"],
  ["ORANGE", "orange"],
  ["YELLOW", "yellow"],
  ["GREEN", "green"],
  ["BLUE", "blue"],
]);

export type BartDeparture = {
  line: LineName;
  destination: string;
  minutes: number | "Leaving";
  direction: DepartureDirection;
  platform: string;
};

export type BartSnapshot = {
  updatedAt: number;
  byStation: ReadonlyMap<string, readonly BartDeparture[]>;
};

export function bartSnapshotAge(updatedAt: number, now = Date.now()) {
  const age = now - updatedAt;
  if (age < -60_000 || age > 5 * 60_000) return "expired";
  return age > 90_000 ? "stale" : "fresh";
}

function record(value: unknown): Record<string, unknown> | undefined {
  return value !== null && typeof value === "object" && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : undefined;
}

function text(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

function sourceTime(date: string, time: string) {
  const day = /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec(date);
  const clock = /^(\d{1,2}):([0-5]\d):([0-5]\d) (AM|PM) (PST|PDT)$/.exec(time);
  if (!day || !clock || +clock[1] < 1 || +clock[1] > 12) return NaN;
  const hour = (+clock[1] % 12) + (clock[4] === "PM" ? 12 : 0);
  const offset = clock[5] === "PDT" ? "-07:00" : "-08:00";
  const pad = (part: string | number) => String(part).padStart(2, "0");
  return Date.parse(
    `${day[3]}-${pad(day[1])}-${pad(day[2])}T${pad(hour)}:${clock[2]}:${clock[3]}${offset}`,
  );
}

export function formatBartEta(minutes: BartDeparture["minutes"]) {
  return minutes === "Leaving" ? minutes : `${minutes} min`;
}

export function parseBartDepartures(payload: unknown): BartSnapshot {
  const root = record(record(payload)?.root);
  const updatedAt = sourceTime(text(root?.date), text(root?.time));
  if (!Number.isFinite(updatedAt) || !Array.isArray(root?.station)) {
    throw new Error("BART returned an invalid departure snapshot");
  }

  const byStation = new Map<string, BartDeparture[]>();
  for (const rawStation of root.station as unknown[]) {
    const station = record(rawStation);
    const stationId = text(station?.abbr).toUpperCase();
    if (!stationId) continue;

    // XML-to-JSON responses can omit an element with no departures, or leave it empty.
    const groups = station?.etd;
    if (groups != null && groups !== "" && !Array.isArray(groups)) continue;
    const departures: BartDeparture[] = [];
    for (const rawGroup of Array.isArray(groups) ? (groups as unknown[]) : []) {
      const group = record(rawGroup);
      const destination = text(group?.destination);
      if (!destination || !Array.isArray(group?.estimate)) continue;

      for (const rawEstimate of group.estimate as unknown[]) {
        const estimate = record(rawEstimate);
        if (!estimate || String(estimate.cancelflag) === "1") continue;
        const line = bartColors.get(text(estimate.color).toUpperCase());
        const rawMinutes = text(estimate.minutes);
        const minutes = /^leaving$/i.test(rawMinutes)
          ? "Leaving"
          : /^\d+$/.test(rawMinutes)
            ? Number(rawMinutes)
            : NaN;
        const direction = text(estimate.direction).toLowerCase();
        const platform = text(estimate.platform);
        if (
          !line ||
          (minutes !== "Leaving" && !Number.isSafeInteger(minutes)) ||
          (direction !== "north" && direction !== "south") ||
          !platform
        ) {
          continue;
        }
        departures.push({
          line,
          destination,
          minutes,
          direction: direction === "north" ? "northbound" : "southbound",
          platform,
        });
      }
    }

    const order = ({ minutes }: BartDeparture) => (minutes === "Leaving" ? -1 : minutes);
    byStation.set(
      stationId,
      departures.sort((a, b) => order(a) - order(b)),
    );
  }

  if (byStation.size === 0) throw new Error("BART returned no station data");
  return { updatedAt, byStation };
}

export async function fetchBartDepartures(key: string): Promise<BartSnapshot> {
  const params = new URLSearchParams({ cmd: "etd", orig: "ALL", json: "y", key });
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), refreshTimeoutMs);
  try {
    const response = await fetch(`${bartEndpoint}?${params}`, {
      signal: controller.signal,
      cache: "no-store",
    });
    if (!response.ok) throw new Error(`BART departure request failed (${response.status})`);
    return parseBartDepartures(await response.json());
  } finally {
    clearTimeout(timeout);
  }
}
