import { agencies } from "@/data/mock/agencies";
import { arrivalsForStation, nearbyStations } from "@/data/mock/selectors";
import { ArrivalsScreen } from "@/screens/ArrivalsScreen";

export default function ArrivalsRoute() {
  const agencyName = agencies.find((agency) => agency.agencyId === "bart")?.name ?? "BART";
  const stations = nearbyStations("bart").map((station) => ({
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
      onAgencyPress={() => {
        // TODO: Transit agencies. Only the BART fixture is enabled.
      }}
      onStationPress={() => {
        // TODO: Station detail. These estimates are fixtures, not a live BART feed.
      }}
    />
  );
}
