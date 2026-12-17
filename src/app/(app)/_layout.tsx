import { Redirect, Stack } from "expo-router";

import { useAuth } from "@/features/auth/AuthProvider";
import { useTheme } from "@/theme/useTheme";

export default function AppLayout() {
  const { status } = useAuth();
  const { theme } = useTheme();

  if (status === "loading") {
    return null;
  }
  if (status === "signed-out") {
    return <Redirect href="/(auth)/sign-in" />;
  }

  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: theme.bg },
      }}
    />
  );
}
