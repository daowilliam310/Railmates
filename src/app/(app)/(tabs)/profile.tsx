import { useRouter } from "expo-router";

import { profileAgencyDetail, profileBadges, profileStats } from "@/data/mock/profile";
import { useAuth } from "@/features/auth/AuthProvider";
import { ProfileScreen } from "@/screens/ProfileScreen";

export default function ProfileRoute() {
  const router = useRouter();
  const { account, signOut } = useAuth();
  const name = account?.displayName ?? "Rider";
  const first = name.split(" ")[0]?.toLowerCase() ?? "rider";

  return (
    <ProfileScreen
      name={name}
      initials={account?.initials ?? "?"}
      handle={`@${first} · BART rider`}
      stats={[...profileStats]}
      badges={[...profileBadges]}
      agencyDetail={profileAgencyDetail}
      onRideSharing={() => {
        router.push("/ride-sharing");
      }}
      onAgencyPress={() => router.push("/transit-agencies")}
      onSignOut={signOut}
    />
  );
}
