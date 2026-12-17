import { useLocalSearchParams, useRouter } from "expo-router";

import { agencies } from "@/data/mock/agencies";
import { departuresForStation, findStation } from "@/data/mock/selectors";
import { StationDetailScreen } from "@/screens/StationDetailScreen";

export default function StationRoute() {
  const router = useRouter();
  const params = useLocalSearchParams<{ stationId: string }>();
  const stationId = Array.isArray(params.stationId) ? params.stationId[0] : params.stationId;
  const station = stationId ? findStation({ agencyId: "bart", stationId }) : undefined;
  const agencyName = agencies.find((agency) => agency.agencyId === "bart")?.name ?? "BART";
  const groups = station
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
  const distance = station
    ? station.address
      ? `${station.distanceLabel} · ${station.address}`
      : station.distanceLabel
    : "This station is not in the BART fixtures.";

  return (
    <StationDetailScreen
      areaLabel={station?.areaLabel ?? agencyName}
      name={station?.name ?? "Station"}
      distance={distance}
      alert={station?.alert ?? null}
      groups={groups}
      onBack={() => router.back()}
      onMapPress={() => router.navigate("/(app)/(tabs)/map")}
    />
  );
}
