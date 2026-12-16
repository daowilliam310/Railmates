import { Redirect } from "expo-router";

import { useAuth } from "@/features/auth/AuthProvider";

export default function IndexRoute() {
  const { status } = useAuth();

  if (status === "loading") {
    return null;
  }
  if (status === "signed-in") {
    return <Redirect href="/(app)/arrivals" />;
  }
  return <Redirect href="/(auth)/sign-in" />;
}
