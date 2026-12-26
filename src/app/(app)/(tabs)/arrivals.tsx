import { useLocalSearchParams, useRouter } from "expo-router";

import { agencies } from "@/data/mock/agencies";
import { arrivalsForStation, nearbyStations } from "@/data/mock/selectors";
import { useSharingSettingsNotice } from "@/features/ride/useSharingSettingsNotice";
import { formatBartEta } from "@/features/transit/bartDepartures";
import { useBartDepartures } from "@/features/transit/useBartDepartures";
import { useTransitPreview } from "@/features/transit/useTransitPreview";
import { ArrivalsScreen } from "@/screens/ArrivalsScreen";

export default function ArrivalsRoute() {
  const router = useRouter();
  const { preview } = useLocalSearchParams<{ preview?: string }>();
  const feed = useTransitPreview();
  const bart = useBartDepartures(!preview);
  const onSharingSettings = useSharingSettingsNotice();
  const emptyPreview = feed.status === "empty";
  const agencyName = agencies.find((agency) => agency.agencyId === "bart")?.name ?? "BART";
  const nearby = nearbyStations("bart");
  const snapshot = bart && "snapshot" in bart ? bart.snapshot : null;
  const stations = (feed.status === "underground" ? nearby.slice(0, 3) : nearby).map((station) => {
    const departures = snapshot?.byStation.get(station.stationId);
    return {
      stationId: station.stationId,
      name: station.name,
      distance: bart ? "" : station.distanceLabel,
      arrivals: bart
        ? (departures ?? []).slice(0, 3).map((departure) => ({
            line: departure.line,
            label: `${departure.destination} · ${formatBartEta(departure.minutes)}`,
          }))
        : arrivalsForStation(station).map((arrival) => ({
            line: arrival.lineId,
            label: `${arrival.destination} · ${arrival.minutes} min`,
          })),
      emptyMessage: bart
        ? departures
          ? "No upcoming departures"
          : "Estimates unavailable for this station"
        : undefined,
    };
  });

  return (
    <ArrivalsScreen
      key={emptyPreview ? "empty-search" : "station-search"}
      agencyName={agencyName}
      stations={stations}
      feed={
        bart ??
        (emptyPreview ? undefined : !preview || preview === "mock" ? { status: "mock" } : feed)
      }
      sectionTitle={bart ? "Oakland area stations" : undefined}
      initialQuery={emptyPreview ? "Mission Bay" : undefined}
      onSharingSettings={emptyPreview ? undefined : onSharingSettings}
      onAgencyPress={() => router.push("/transit-agencies")}
      onStationPress={(stationId) => {
        router.push({
          pathname: "/station/[stationId]",
          params: bart ? { stationId } : { stationId, preview: "mock" },
        });
      }}
    />
  );
}
