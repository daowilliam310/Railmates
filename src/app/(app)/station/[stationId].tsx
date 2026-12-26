import { useLocalSearchParams, useRouter } from "expo-router";

import { agencies } from "@/data/mock/agencies";
import { departuresForStation, findStation } from "@/data/mock/selectors";
import { formatBartEta, type BartDeparture } from "@/features/transit/bartDepartures";
import { useBartDepartures } from "@/features/transit/useBartDepartures";
import { StationDetailScreen, type StationDirectionGroup } from "@/screens/StationDetailScreen";

function groupByPlatform(departures: readonly BartDeparture[]): StationDirectionGroup[] {
  const groups = new Map<string, StationDirectionGroup>();
  for (const departure of departures) {
    const key = `${departure.direction}:${departure.platform}`;
    let group = groups.get(key);
    if (!group) {
      group = {
        direction: departure.direction,
        platform: `Platform ${departure.platform}`,
        departures: [],
      };
      groups.set(key, group);
    }
    group.departures.push({
      line: departure.line,
      destination: departure.destination,
      eta: formatBartEta(departure.minutes),
    });
  }
  return [...groups.values()].sort(
    (a, b) => a.direction.localeCompare(b.direction) || a.platform.localeCompare(b.platform),
  );
}

export default function StationRoute() {
  const router = useRouter();
  const params = useLocalSearchParams<{ stationId: string; preview?: string }>();
  const stationId = Array.isArray(params.stationId) ? params.stationId[0] : params.stationId;
  const station = stationId ? findStation({ agencyId: "bart", stationId }) : undefined;
  const bart = useBartDepartures(!!station && !params.preview);
  const snapshot = bart && "snapshot" in bart ? bart.snapshot : null;
  const departures = station && snapshot?.byStation.get(station.stationId);
  const agencyName = agencies.find((agency) => agency.agencyId === "bart")?.name ?? "BART";
  const groups = bart
    ? groupByPlatform(departures ?? [])
    : station
      ? departuresForStation(station).map((group) => ({
          direction: group.direction,
          platform: group.platform,
          departures: group.arrivals.map((arrival) => ({
            line: arrival.lineId,
            destination: arrival.destination,
            eta: `${arrival.minutes} min`,
          })),
        }))
      : [];
  const distance = !station
    ? "This station isn’t available in Railmates."
    : bart
      ? (station.address ?? "BART station")
      : [station.distanceLabel, station.address].filter(Boolean).join(" · ");

  return (
    <StationDetailScreen
      areaLabel={station?.areaLabel ?? agencyName}
      name={station?.name ?? "Station"}
      distance={distance}
      alert={bart ? null : (station?.alert ?? null)}
      groups={groups}
      bartFeed={bart}
      mockEstimates={!!station && !bart}
      emptyMessage={
        snapshot && !groups.length
          ? departures
            ? "No upcoming departures"
            : "Estimates unavailable for this station"
          : undefined
      }
      onBack={() => router.back()}
      onMapPress={() => router.navigate("/(app)/(tabs)/map")}
    />
  );
}
