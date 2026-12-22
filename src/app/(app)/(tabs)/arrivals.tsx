import { useRouter } from "expo-router";

import { agencies } from "@/data/mock/agencies";
import { arrivalsForStation, nearbyStations } from "@/data/mock/selectors";
import { useTransitPreview } from "@/features/transit/useTransitPreview";
import { ArrivalsScreen } from "@/screens/ArrivalsScreen";

export default function ArrivalsRoute() {
  const router = useRouter();
  const feed = useTransitPreview();
  const agencyName = agencies.find((agency) => agency.agencyId === "bart")?.name ?? "BART";
  const nearby = nearbyStations("bart");
  // The Underground preview shows the first three cards as a cached snapshot.
  const stations = (feed.status === "underground" ? nearby.slice(0, 3) : nearby).map((station) => ({
    stationId: station.stationId,
    name: station.name,
    distance: station.distanceLabel,
    arrivals: arrivalsForStation(station).map((arrival) => ({
      line: arrival.lineId,
      label: `${arrival.destination} · ${arrival.minutes} min`,
    })),
  }));

  return (
    <ArrivalsScreen
      agencyName={agencyName}
      stations={stations}
      feed={feed}
      onAgencyPress={() => router.push("/transit-agencies")}
      onStationPress={(stationId) => {
        // Estimates are fixtures, not a live BART feed.
        router.push({ pathname: "/station/[stationId]", params: { stationId } });
      }}
    />
  );
}
