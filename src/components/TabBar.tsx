import { Pressable, Text, View } from "react-native";

import { applyFont } from "@/components/applyFont";
import { Card } from "@/components/Card";
import { AwardIcon, FriendsIcon, MapIcon, TrainIcon, UserIcon } from "@/components/icons";
import { borderWidth, primitives, radius, spacing } from "@/theme/theme";
import { useTheme } from "@/theme/useTheme";

export const tabIds = ["arrivals", "map", "friends", "leaderboard", "profile"] as const;
export type TabId = (typeof tabIds)[number];

export function isTabId(value: string): value is TabId {
  return (tabIds as readonly string[]).includes(value);
}

const tabItems: { id: TabId; label: string }[] = [
  { id: "arrivals", label: "Arrivals" },
  { id: "map", label: "Map" },
  { id: "friends", label: "Friends" },
  { id: "leaderboard", label: "Leaderboard" },
  { id: "profile", label: "Profile" },
];

type TabBarProps = {
  active: TabId;
  onChange: (tab: TabId) => void;
};

export function TabBar({ active, onChange }: TabBarProps) {
  const { theme, mode } = useTheme();

  return (
    <Card
      style={{ height: 69, flexDirection: "row", alignItems: "stretch", padding: spacing.space5 }}
    >
      {tabItems.map((tab) => {
        const selected = tab.id === active;
        return (
          <Pressable
            key={tab.id}
            accessibilityRole="tab"
            accessibilityState={{ selected }}
            onPress={() => onChange(tab.id)}
            style={{
              flex: 1,
              alignItems: "center",
              justifyContent: "center",
              gap: spacing.space2,
            }}
          >
            <View
              style={{
                width: 44,
                height: 29,
                borderRadius: radius.pill,
                alignItems: "center",
                justifyContent: "center",
                backgroundColor: selected ? theme.accent : "transparent",
                borderColor: selected ? theme.border : "transparent",
                borderWidth: selected ? borderWidth : 0,
              }}
            >
              <TabIcon id={tab.id} color={selected ? primitives.ink : theme.textMuted} />
            </View>
            <Text
              style={applyFont(
                theme.font.chip,
                !selected && mode === "dark" ? theme.textMuted : theme.text,
              )}
            >
              {tab.label}
            </Text>
          </Pressable>
        );
      })}
    </Card>
  );
}

function TabIcon({ id, color }: { id: TabId; color: string }) {
  if (id === "arrivals") return <TrainIcon color={color} />;
  if (id === "map") return <MapIcon color={color} />;
  if (id === "friends") return <FriendsIcon color={color} />;
  if (id === "leaderboard") return <AwardIcon color={color} />;
  return <UserIcon color={color} />;
}
