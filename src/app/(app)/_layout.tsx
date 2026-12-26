import { Redirect, Stack } from "expo-router";

import { useAuth } from "@/features/auth/AuthProvider";
import { RideSharingProvider } from "@/features/ride/RideSharingProvider";
import { useTheme } from "@/theme/useTheme";

export default function AppLayout() {
  const { status, account } = useAuth();
  const { theme } = useTheme();

  if (status === "loading") {
    return null;
  }
  if (status === "signed-out") {
    return <Redirect href="/(auth)/sign-in" />;
  }

  return (
    <RideSharingProvider key={account?.userId}>
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: theme.bg },
        }}
      />
    </RideSharingProvider>
  );
}
