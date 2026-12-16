import { findStation } from "@/data/mock/selectors";
import { RouteShell } from "@/screens/RouteShell";

export default function ArrivalsRoute() {
  const station = findStation({ agencyId: "bart", stationId: "MCAR" });
  return <RouteShell title="Arrivals" detail={station?.name ?? "No stations"} />;
}
