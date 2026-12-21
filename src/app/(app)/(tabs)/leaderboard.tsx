import { useRouter } from "expo-router";

import { agencies } from "@/data/mock/agencies";
import { leaderboardView } from "@/data/mock/selectors";
import { LeaderboardScreen } from "@/screens/LeaderboardScreen";

export default function LeaderboardRoute() {
  const router = useRouter();
  const agencyName = agencies.find((agency) => agency.agencyId === "bart")?.name ?? "BART";

  return (
    <LeaderboardScreen
      agencyName={agencyName}
      viewFor={leaderboardView}
      onAgencyPress={() => router.push("/transit-agencies")}
    />
  );
}
