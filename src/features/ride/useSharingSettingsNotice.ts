import { useLocalSearchParams, useRouter } from "expo-router";

import { useRideSharing } from "@/features/ride/RideSharingProvider";

export function useSharingSettingsNotice() {
  const { shareStatus } = useRideSharing();
  const { preview } = useLocalSearchParams<{ preview?: string }>();
  const router = useRouter();

  if (shareStatus && preview !== "sharing-off") return undefined;
  return () => router.push("/ride-sharing");
}
