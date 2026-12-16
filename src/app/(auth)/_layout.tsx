import { Redirect, Stack } from "expo-router";

import { useAuth } from "@/features/auth/AuthProvider";

export default function AuthLayout() {
  const { status } = useAuth();

  if (status === "loading") {
    return null;
  }
  if (status === "signed-in") {
    return <Redirect href="/(app)/arrivals" />;
  }
  return <Stack screenOptions={{ headerShown: false }} />;
}
