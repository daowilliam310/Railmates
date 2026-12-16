import { Text, View } from "react-native";

import { applyFont } from "@/components/applyFont";
import { Card } from "@/components/Card";
import { borderWidth, radius, spacing } from "@/theme/theme";
import { useTheme } from "@/theme/useTheme";

type LeaderboardRowProps = {
  rank: string;
  initials: string;
  name: string;
  value: string;
};

export function LeaderboardRow({ rank, initials, name, value }: LeaderboardRowProps) {
  const { theme } = useTheme();

  return (
    <Card
      style={{
        height: 56,
        flexDirection: "row",
        alignItems: "center",
        gap: spacing.space10,
        paddingHorizontal: spacing.space12,
        paddingVertical: spacing.space8,
      }}
    >
      <Text style={applyFont(theme.font.label, theme.text)}>{rank}</Text>
      <View
        style={{
          width: 36,
          height: 36,
          borderRadius: radius.avatar,
          borderWidth,
          borderColor: theme.border,
          backgroundColor: theme.tint,
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Text style={applyFont(theme.font.label, theme.accentText)}>{initials}</Text>
      </View>
      <Text style={[applyFont(theme.font.button, theme.text), { flex: 1 }]}>{name}</Text>
      <Text style={applyFont(theme.font.bodyBold, theme.accentText)}>{value}</Text>
    </Card>
  );
}
