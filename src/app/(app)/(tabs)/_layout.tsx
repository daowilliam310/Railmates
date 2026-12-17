import { Tabs } from "expo-router";
import { View } from "react-native";

import { isTabId, TabBar, type TabId } from "@/components/TabBar";
import { useTheme } from "@/theme/useTheme";

export default function TabsLayout() {
  const { theme } = useTheme();

  return (
    <Tabs
      screenOptions={{ headerShown: false, sceneStyle: { backgroundColor: theme.bg } }}
      tabBar={({ state, navigateToTab, insets }) => {
        const routeName = state.routes[state.index]?.name ?? "arrivals";
        const active: TabId = isTabId(routeName) ? routeName : "arrivals";
        return (
          <View style={{ backgroundColor: theme.card, paddingBottom: insets.bottom }}>
            <TabBar
              active={active}
              onChange={(tab) => {
                const target = state.routes.find((item) => item.name === tab);
                if (target) {
                  navigateToTab(target.key);
                }
              }}
            />
          </View>
        );
      }}
    >
      <Tabs.Screen name="arrivals" options={{ title: "Arrivals" }} />
      <Tabs.Screen name="map" options={{ title: "Map" }} />
      <Tabs.Screen name="friends" options={{ title: "Friends" }} />
      <Tabs.Screen name="leaderboard" options={{ title: "Leaderboard" }} />
      <Tabs.Screen name="profile" options={{ title: "Profile" }} />
    </Tabs>
  );
}
