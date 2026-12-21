import { useRouter } from "expo-router";

import { friends, rideAudience } from "@/data/mock/social";
import { RideSharingScreen } from "@/screens/RideSharingScreen";

export default function RideSharingRoute() {
  const router = useRouter();

  return (
    <RideSharingScreen
      audience={friends.map((friend) => ({
        userId: friend.userId,
        name: friend.name,
        allowed: rideAudience[friend.userId] ?? false,
      }))}
      onBack={() => router.back()}
    />
  );
}
