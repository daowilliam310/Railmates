import { leaderboardFor } from "@/data/mock/selectors";
import { RouteShell } from "@/screens/RouteShell";

export default function LeaderboardRoute() {
  const [leader] = leaderboardFor("bart");
  const detail = leader ? `${leader.name} · ${leader.uniqueStations} stops` : "No riders";
  return <RouteShell title="Leaderboard" detail={detail} />;
}
