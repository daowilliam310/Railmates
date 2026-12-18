import { useLocalSearchParams, useRouter } from "expo-router";

import { friendDetail } from "@/data/mock/selectors";
import { FriendDetailScreen } from "@/screens/FriendDetailScreen";

export default function FriendRoute() {
  const router = useRouter();
  const params = useLocalSearchParams<{ userId: string }>();
  const userId = Array.isArray(params.userId) ? params.userId[0] : params.userId;
  const friend = userId ? friendDetail(userId) : undefined;

  return (
    <FriendDetailScreen
      name={friend?.name ?? "Friend"}
      initials={friend?.initials ?? "?"}
      headline={friend?.headline ?? "This friend is not in the fixtures."}
      train={friend?.train ?? null}
      recentStations={friend?.recentStations ?? []}
      onBack={() => router.back()}
      onViewTrain={
        friend?.train
          ? () => {
              router.navigate({
                pathname: "/(app)/(tabs)/map",
                params: { trainId: friend.train?.trainId, focus: String(Date.now()) },
              });
            }
          : undefined
      }
    />
  );
}
